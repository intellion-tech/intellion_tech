import "server-only";
import { createHash } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import type { EnquiryStore } from "./storage";

export function neonStore(connectionString: string): EnquiryStore {
  const sql = neon(connectionString);
  return {
    async save(enquiry, receivedAt) {
      const payload = JSON.stringify(enquiry);
      const fingerprint = createHash("sha256").update(payload).digest("hex");
      const rows = await sql`
        INSERT INTO public.intellion_school_enquiries
          (received_at, received_day, fingerprint, details)
        VALUES
          (${receivedAt}::timestamptz, ${receivedAt.slice(0, 10)}::date, ${fingerprint}, ${payload}::jsonb)
        ON CONFLICT (received_day, fingerprint) DO NOTHING
        RETURNING fingerprint
      `;
      return rows.length === 1 ? "stored" : "duplicate";
    },
  };
}
