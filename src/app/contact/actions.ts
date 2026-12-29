"use server";

import { createHash } from "node:crypto";
import { join } from "node:path";
import { validateEnquiry, type Errors } from "./enquiry";
import { neonStore } from "./neon-storage";
import { fileStore } from "./storage";
import { notifyNewEnquiry } from "./notification";

// Cheap process-local attempt limits ahead of the shared database write limits.
const limits = new Map<string, { count: number; until: number }>();
let nextCleanup = 0;
function allowed(key: string, max: number, windowMs: number) {
  const now = Date.now();
  if (now >= nextCleanup) {
    for (const [id, value] of limits) if (value.until <= now) limits.delete(id);
    nextCleanup = now + 60_000;
  }
  const id = createHash("sha256").update(key).digest("hex");
  const existing = limits.get(id);
  const bucket = existing && existing.until > now ? existing : { count: 0, until: now + windowMs };
  if (bucket.count >= max) return false;
  limits.set(id, { ...bucket, count: bucket.count + 1 });
  return true;
}

const busy = { error: "The enquiry service is busy. Please try again in a minute." } as const;
const limited = { error: "Too many requests for these contact details. Please try again in 15 minutes." } as const;

type SubmissionResult =
  | { stored: true; synthetic: boolean; error?: never; errors?: never }
  | { error: string; errors?: never; stored?: never; synthetic?: never }
  | { errors: Errors; error?: never; stored?: never; synthetic?: never };

export async function submitEnquiry(form: FormData): Promise<SubmissionResult> {
  if (!allowed("total", 120, 60_000)) return busy;
  if (!(form instanceof FormData) || form.getAll("website").length !== 1 || form.get("website") !== "")
    return { error: "We couldn’t validate this request. Please reload the form and try again." } as const;

  const { errors, enquiry } = validateEnquiry(form);
  if (Object.keys(errors).length) return { errors } as const;
  const mode = process.env.INTELLION_ENQUIRY_MODE ??
    (process.env.NODE_ENV === "production" ? undefined : "local");
  const connectionString = process.env.DATABASE_URL;
  if ((mode !== "local" && mode !== "synthetic" && mode !== "neon") ||
      (mode === "neon" && !connectionString) || (process.env.VERCEL && mode === "local"))
    return { error: "Enquiry storage is not configured correctly. Please try again later." } as const;

  const synthetic = mode === "synthetic";
  if (synthetic && !enquiry.email.endsWith(".test"))
    return { error: "Test mode is active. Only synthetic details with a .test email are accepted." } as const;
  if (!allowed("mail:" + enquiry.email, 5, 900_000) ||
      !allowed("tel:" + enquiry.phone.replace(/^\+/, ""), 5, 900_000))
    return limited;

  const directory = join(process.cwd(), ".enquiries", synthetic ? "synthetic" : "");
  try {
    const store = mode === "neon" && connectionString ? neonStore(connectionString) : fileStore(directory);
    const status = await store.save(enquiry, new Date().toISOString());
    if (status === "limited") return limited;
    if (status === "busy") return busy;
    if (status === "duplicate")
      return { error: "This enquiry has already been recorded today. No additional request was created." } as const;
    if (status !== "stored") throw new Error("Unconfirmed enquiry");
    if (mode === "neon" && process.env.VERCEL_ENV === "production") await notifyNewEnquiry();
    return { stored: true, synthetic } as const;
  } catch {
    return { error: "We couldn’t confirm the save. Your entries are still here. Please try again later." } as const;
  }
}
