import "server-only";
import { siteConfig } from "../../config/site";

export async function notifyNewEnquiry() {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_ALERT_FROM;
  if (!key || !from) {
    if (key || from) console.error("Enquiry alerts require RESEND_API_KEY and ENQUIRY_ALERT_FROM.");
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [siteConfig.contactEmail],
        subject: "New Intellion Tech enquiry",
        text: "A new enquiry was saved. Sign in to your Neon project to review it and follow up.",
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) console.error("Enquiry alert delivery request failed.", response.status);
  } catch {
    console.error("Could not reach the enquiry alert provider.");
  }
}
