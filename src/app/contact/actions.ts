"use server";

import { createHash } from "node:crypto";
import { join } from "node:path";
import { validateEnquiry } from "./enquiry";
import { neonStore } from "./neon-storage";
import { fileStore } from "./storage";

// Single-server throttling. Do not trust proxy headers or store client IPs.
const limits = new Map<string, { count: number; until: number }>();
function allowed(key: string, max: number, windowMs: number) {
  const now = Date.now();
  for (const [id, value] of limits) if (value.until <= now) limits.delete(id);
  const id = createHash("sha256").update(key).digest("hex");
  const bucket = limits.get(id) ?? { count: 0, until: now + windowMs };
  if (bucket.count >= max) return false;
  limits.set(id, { ...bucket, count: bucket.count + 1 });
  return true;
}

export async function submitEnquiry(form: FormData) {
  if (!(form instanceof FormData) || form.getAll("website").some(value => value !== ""))
    return { error: "We couldn’t validate this request. Please reload the form and try again." } as const;

  if (!allowed("total", 120, 60_000))
    return { error: "The enquiry service is busy. Please try again in a minute." } as const;

  const { errors, enquiry } = validateEnquiry(form);
  if (Object.keys(errors).length) return { errors } as const;
  const mode = process.env.INTELLION_ENQUIRY_MODE ?? "local";
  const connectionString = process.env.DATABASE_URL;
  if ((mode !== "local" && mode !== "synthetic" && mode !== "neon") ||
      (mode === "neon" && !connectionString))
    return { error: "Enquiry storage is not configured correctly. Please try again later." } as const;

  const synthetic = mode === "synthetic";
  if (synthetic && !enquiry.email.endsWith(".test"))
    return { error: "Test mode is active. Only synthetic details with a .test email are accepted." } as const;
  if (!allowed("mail:" + enquiry.email, 5, 900_000) ||
      !allowed("tel:" + enquiry.phone.replace(/^\+/, ""), 5, 900_000))
    return { error: "Too many requests for these contact details. Please try again in 15 minutes." } as const;

  const directory = join(process.cwd(), ".enquiries", synthetic ? "synthetic" : "");
  try {
    const store = mode === "neon" && connectionString ? neonStore(connectionString) : fileStore(directory);
    const status = await store.save(enquiry, new Date().toISOString());
    if (status === "duplicate")
      return { error: "This enquiry has already been recorded today. No additional request was created." } as const;
    return { stored: true, synthetic } as const;
  } catch {
    return { error: "We couldn’t save your enquiry. Your entries are still here. Please try again later." } as const;
  }
}
