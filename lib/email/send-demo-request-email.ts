import type { DemoRequestPayload } from "@/lib/validation/demo-request";

import { escapeHtml } from "./escape-html";
import { sendMail } from "./send-mail";

/** Emails a demo or free-audit request to the team inbox; Reply-To is the requester. */
export async function sendDemoRequestEmail(payload: DemoRequestPayload): Promise<void> {
  const submittedAt = new Date().toLocaleString("en-US", { timeZone: "UTC", hour12: false });
  // Subject is a single header line: collapse any whitespace the visitor typed.
  const sender = `${payload.name} (${payload.company})`.replace(/\s+/g, " ");
  // `interest` is a validated enum, never free text.
  const kind = payload.interest === "audit" ? "Free obligation audit request" : "Demo request";

  const text = [
    `New ${kind.toLowerCase()}`,
    "",
    `Name: ${payload.name}`,
    `Work email: ${payload.email}`,
    `Company: ${payload.company}`,
    `Request: ${kind}`,
    "",
    `Submitted: ${submittedAt} (UTC)`,
  ].join("\n");

  const html = `
    <h2>New ${escapeHtml(kind.toLowerCase())}</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Work email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(payload.company)}</p>
    <p><strong>Request:</strong> ${escapeHtml(kind)}</p>
    <hr />
    <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)} (UTC)</p>
  `.trim();

  await sendMail({ replyTo: payload.email, subject: `${kind} · ${sender}`, text, html });
}
