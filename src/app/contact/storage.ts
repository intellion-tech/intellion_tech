import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { link, mkdir, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Enquiry } from "./enquiry";

export type EnquiryStore = {
  save(enquiry: Enquiry, receivedAt: string): Promise<"stored" | "duplicate" | "busy" | "limited">;
};

// Keep the existing private JSON format. Publish only a fully written record.
// A unique file per normalized enquiry and UTC day also handles concurrent
// submissions and retries after a lost response, across server restarts.
export function fileStore(directory: string): EnquiryStore {
  return {
    async save(enquiry, receivedAt) {
      const key = createHash("sha256").update(JSON.stringify(enquiry)).digest("hex");
      const target = join(directory, receivedAt.slice(0, 10) + "-" + key + ".json");
      const temporary = join(directory, "." + randomUUID() + ".tmp");
      await mkdir(directory, { recursive: true, mode: 0o700 });
      try {
        await writeFile(temporary, JSON.stringify({ ...enquiry, receivedAt }), {
          mode: 0o600, flag: "wx", flush: true,
        });
        try {
          await link(temporary, target);
          return "stored";
        } catch (err) {
          if ((err as NodeJS.ErrnoException).code === "EEXIST") return "duplicate";
          throw err;
        }
      } finally {
        await unlink(temporary).catch(() => {});
      }
    },
  };
}
