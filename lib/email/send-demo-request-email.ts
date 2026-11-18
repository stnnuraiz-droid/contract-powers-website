import type { DemoRequestPayload } from "@/lib/validation/demo-request";

import { escapeHtml } from "./escape-html";
import { sendMail } from "./send-mail";

/** Emails a demo request to the team inbox; Reply-To is the requester. */
export async function sendDemoRequestEmail(payload: DemoRequestPayload): Promise<void> {
  const submittedAt = new Date().toLocaleString("en-US", { timeZone: "UTC", hour12: false });
  // Subject is a single header line: collapse any whitespace the visitor typed.
  const sender = `${payload.name} (${payload.company})`.replace(/\s+/g, " ");

  const text = [
    "New demo request",
    "",
    `Name: ${payload.name}`,
    `Work email: ${payload.email}`,
    `Company: ${payload.company}`,
    "",
    `Submitted: ${submittedAt} (UTC)`,
  ].join("\n");

  const html = `
    <h2>New demo request</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Work email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(payload.company)}</p>
    <hr />
    <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)} (UTC)</p>
  `.trim();

  await sendMail({ replyTo: payload.email, subject: `Demo request — ${sender}`, text, html });
}
