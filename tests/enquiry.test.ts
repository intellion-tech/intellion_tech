import { strict as assert } from "node:assert";
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { neonConfig } from "@neondatabase/serverless";
import { submitEnquiry } from "../src/app/contact/actions";
import { programs, validateEnquiry } from "../src/app/contact/enquiry";

function form(overrides: Record<string, string> = {}) {
  const data = new FormData();
  const fields = {
    website: "", institutionName: "Example School", institutionType: "School",
    city: "Test City", institutionLocation: "Test Campus", studentCount: "350",
    name: "Synthetic Contact", designation: "Principal", email: "demo@example.test",
    phone: "+1 (202) 555-0142", program: programs[0], consent: "yes", ...overrides,
  };
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

test("all program options accept aggregate counts and optional preferences", () => {
  for (const program of programs) {
    const { errors, enquiry } = validateEnquiry(form({ program }));
    assert.deepEqual(errors, {});
    assert.equal(enquiry.studentCount, 350);
    assert.equal(enquiry.meetingDate, "");
    assert.equal(enquiry.message, "");
  }
});

test("the server rejects invalid values, repeated fields and automated enquiries", async () => {
  const invalid = {
    institutionName: " ", institutionType: "Unknown", studentCount: "3.5", city: "",
    institutionLocation: "", name: "", designation: "", email: "x@-bad.test", phone: "12",
    program: "Unknown", meetingDate: "2099-02-30", message: "a".repeat(2001), consent: "no",
  };
  const result = await submitEnquiry(form(invalid));
  assert.deepEqual(Object.keys(result.errors ?? {}).sort(), Object.keys(invalid).sort());
  const repeated = form({ meetingDate: "2000-01-01" });
  repeated.append("email", "another@example.test");
  const rejected = await submitEnquiry(repeated);
  assert.ok(rejected.errors?.email && rejected.errors.meetingDate);
  assert.match((await submitEnquiry(form({ website: "spam" }))).error ?? "", /validate/);
});

test("invalid configuration and storage failure never acknowledge success", async () => {
  process.env.INTELLION_ENQUIRY_MODE = "unknown";
  assert.match((await submitEnquiry(form())).error ?? "", /configured/);
  delete process.env.INTELLION_ENQUIRY_MODE;
  await writeFile(".enquiries", "Simulate a path that is not a directory", { flag: "wx" });
  assert.match((await submitEnquiry(form({ phone: "2025550143", email: "failure@example.test" }))).error ?? "", /save/);
});

test("malformed contact details, control characters and missing spam checks fail closed", async () => {
  for (const phone of ["+0123456789", "(12345678", "0000000", "1234abc5678"]) {
    assert.ok((await submitEnquiry(form({ phone }))).errors?.phone);
  }
  for (const email of ["a..b@example.test", "bad@domain", "a\u0000b@example.test"]) {
    assert.ok((await submitEnquiry(form({ email }))).errors?.email);
  }
  assert.ok((await submitEnquiry(form({ message: "test\u0000data" }))).errors?.message);
  const missing = form();
  missing.delete("website");
  assert.match((await submitEnquiry(missing)).error ?? "", /validate/);
});

test("local mode saves a private file with consent and ignores unsolicited fields", async () => {
  delete process.env.INTELLION_ENQUIRY_MODE;
  const result = await submitEnquiry(form({ phone: "2025550144", email: "local@example.test", other: "ignore" }));
  assert.deepEqual(result, { stored: true, synthetic: false });
  const [name] = await readdir(".enquiries");
  const path = join(".enquiries", name);
  assert.equal((await stat(path)).mode & 0o777, 0o600);
  const record = JSON.parse(await readFile(path, "utf8"));
  assert.equal(record.consent, true);
  assert.ok(record.receivedAt);
  assert.equal("other" in record, false);
});

test("synthetic storage isolates records, handles concurrent retries and throttles contacts", async () => {
  process.env.INTELLION_ENQUIRY_MODE = "synthetic";
  assert.match((await submitEnquiry(form({ email: "demo@example.invalid" }))).error ?? "", /test email/);
  const responses = await Promise.all([
    submitEnquiry(form()), submitEnquiry(form({ email: "Demo@Example.test" })),
    submitEnquiry(form({ phone: "+12025550142" })),
  ]);
  assert.equal(responses.filter(r => r.stored && r.synthetic).length, 1);
  assert.equal(responses.filter(r => r.error?.includes("already")).length, 2);
  assert.deepEqual(await readdir(".enquiries"), ["synthetic"]);
  assert.equal((await readdir(".enquiries/synthetic")).length, 1);
  for (let i = 0; i < 2; i++) assert.ok((await submitEnquiry(form({ message: "Test " + i }))).stored);
  assert.match((await submitEnquiry(form({ phone: "2025550145" }))).error ?? "", /15 minutes/);
  assert.match((await submitEnquiry(form({ email: "second@example.test" }))).error ?? "", /15 minutes/);
});

test("production requires explicit storage and a serverless host cannot use the private file inbox", async () => {
  process.env = { ...process.env, NODE_ENV: "production" };
  delete process.env.INTELLION_ENQUIRY_MODE;
  assert.match((await submitEnquiry(form())).error ?? "", /configured/);
  process.env.INTELLION_ENQUIRY_MODE = "neon";
  assert.match((await submitEnquiry(form())).error ?? "", /configured/);
  process.env.VERCEL = "1";
  process.env.INTELLION_ENQUIRY_MODE = "local";
  assert.match((await submitEnquiry(form())).error ?? "", /configured/);
  assert.deepEqual(await readdir("."), []);
});

test("Neon binds both parameters, requires confirmation and sanitizes errors", async () => {
  process.env.INTELLION_ENQUIRY_MODE = "neon";
  process.env.DATABASE_URL = "postgresql://example:synthetic@ep-local.example.test/postgres";
  const previous = neonConfig.fetchFunction;
  const submit = () => submitEnquiry(form({ email: "transport@example.test", phone: "2025550191" }));
  // Stub only the driver's transport. This test never opens a database connection.
  const replies = [
    { command: "INSERT", rowCount: 1 },
    { command: "INSERT", rowCount: 0 },
    { command: "INSERT", rowCount: 2 },
    { code: "P1802", message: "private diagnostic" },
    { code: "P1801", message: "private diagnostic" },
  ];
  try {
    neonConfig.fetchFunction = async (_url: string, init: RequestInit) => {
      const { query, params } = JSON.parse(String(init.body));
      assert.ok(init.signal && init.cache === "no-store");
      assert.match(query, /\$1, \$2::jsonb/);
      assert.doesNotMatch(query, /@example|RETURNING/i);
      assert.match(params[0], /^[a-f0-9]{64}$/);
      assert.equal(JSON.parse(params[1]).email, "transport@example.test");
      const reply = replies.shift()!;
      return reply.code ? Response.json(reply, { status: 400 }) :
        Response.json({ ...reply, fields: [], rows: [], rowAsArray: true });
    };
    assert.deepEqual(await submit(), { stored: true, synthetic: false });
    assert.match((await submit()).error ?? "", /already/);
    assert.match((await submit()).error ?? "", /confirm the save/);
    assert.match((await submit()).error ?? "", /15 minutes/);
    assert.match((await submit()).error ?? "", /busy/);
    assert.equal(replies.length, 0);
    neonConfig.fetchFunction = async () => { throw new Error("private diagnostic"); };
    const failure = await submitEnquiry(form({ email: "offline@example.test", phone: "2025550192" }));
    assert.match(failure.error ?? "", /confirm the save/);
    assert.doesNotMatch(JSON.stringify(failure), /private|offline|postgres/);
    assert.equal(failure.stored, undefined);
  } finally {
    neonConfig.fetchFunction = previous;
  }
});

// Each action test runs in its own temporary directory, never in the project's inbox.
const root = process.cwd();
const originalEnvironment = process.env;
let testDirectory: string | undefined;
test.beforeEach(async () => {
  testDirectory = await mkdtemp(join(tmpdir(), "intellion-test-"));
  process.chdir(testDirectory);
  process.env = { ...originalEnvironment, NODE_ENV: "test", INTELLION_ENQUIRY_MODE: "synthetic" };
  delete process.env.DATABASE_URL;
  delete process.env.VERCEL;
});
test.afterEach(async () => {
  process.chdir(root);
  process.env = originalEnvironment;
  if (testDirectory) await rm(testDirectory, { recursive: true, force: true });
  testDirectory = undefined;
});
