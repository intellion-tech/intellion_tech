import { strict as assert } from "node:assert";
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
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

// Each action test runs in its own temporary directory, never in the project's inbox.
const root = process.cwd();
const originalMode = process.env.INTELLION_ENQUIRY_MODE;
let testDirectory: string | undefined;
test.beforeEach(async () => {
  testDirectory = await mkdtemp(join(tmpdir(), "intellion-test-"));
  process.chdir(testDirectory);
  process.env.INTELLION_ENQUIRY_MODE = "synthetic";
});
test.afterEach(async () => {
  process.chdir(root);
  if (originalMode === undefined) delete process.env.INTELLION_ENQUIRY_MODE;
  else process.env.INTELLION_ENQUIRY_MODE = originalMode;
  if (testDirectory) await rm(testDirectory, { recursive: true, force: true });
  testDirectory = undefined;
});
