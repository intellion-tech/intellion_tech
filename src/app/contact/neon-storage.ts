import "server-only";
import { createHash } from "node:crypto";
import { neon, NeonDbError } from "@neondatabase/serverless";
import type { EnquiryStore } from "./storage";

export function neonStore(connectionString: string): EnquiryStore {
  return {
    async save(enquiry) {
      const sql = neon(connectionString, {
        fullResults: true,
        fetchOptions: { signal: AbortSignal.timeout(10_000), cache: "no-store" },
      });
      const payload = JSON.stringify(enquiry);
      const fingerprint = createHash("sha256").update(payload).digest("hex");
      try {
        // The command tag confirms storage without granting SELECT on the inbox.
        const result = await sql`
          INSERT INTO public.intellion_school_enquiries
            (received_at, received_day, fingerprint, details)
          VALUES (
            statement_timestamp(), (statement_timestamp() AT TIME ZONE 'UTC')::date,
            ${fingerprint}, ${payload}::jsonb
          )
          ON CONFLICT DO NOTHING
        `;
        if (result.command !== "INSERT" || ![0, 1].includes(result.rowCount))
          throw new Error("Unexpected storage response");
        return result.rowCount === 1 ? "stored" : "duplicate";
      } catch (error) {
        if (error instanceof NeonDbError) {
          if (error.code === "P1801") return "busy";
          if (error.code === "P1802") return "limited";
        }
        throw error;
      }
    },
  };
}
