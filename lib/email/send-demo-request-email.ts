import type { DemoRequestPayload } from "@/lib/validation/demo-request";

import { escapeHtml } from "./escape-html";
import { sendMail } from "./send-mail";

const KIND = "Free obligation audit request";

/** The audit request as an email: subject, plain text and HTML (every visitor value escaped). */
export function composeDemoRequestEmail(payload: DemoRequestPayload, submittedAt: string) {
  // Subject is a single header line: collapse any whitespace the visitor typed.
  const sender = `${payload.name} (${payload.company})`.replace(/\s+/g, " ");
  const notes = payload.notes?.trim() || "None";
  // One-line answers stay on one line, so a typed line break can't fake extra lines in the email.
  const rows = (
    [
      ["Name", payload.name],
      ["Work email", payload.email],
      ["Company", payload.company],
      ["Project name", payload.projectName],
      ["Contract types", payload.contractTypes.join(", ")],
      ["Tracks obligations with", payload.trackingMethod],
    ] as const
  ).map(([label, value]) => [label, value.replace(/\s+/g, " ")] as const);

  const text = [
    `New ${KIND.toLowerCase()}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Anything we should know:",
    // Quoted, so a typed line such as "Work email: x" can't pass for one of the fields above.
    notes.replace(/^/gm, "> "),
    "",
    `Submitted: ${submittedAt} (UTC)`,
  ].join("\n");

  const html = `
    <h2>New ${escapeHtml(KIND.toLowerCase())}</h2>
    ${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("\n    ")}
    <p><strong>Anything we should know:</strong><br />${escapeHtml(notes).replace(/\r?\n/g, "<br />")}</p>
    <hr />
    <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)} (UTC)</p>
  `.trim();

  return { subject: `${KIND} · ${sender}`, text, html };
}

/** Emails a free obligation audit request to the team inbox; Reply-To is the requester. */
export async function sendDemoRequestEmail(payload: DemoRequestPayload): Promise<void> {
  const submittedAt = new Date().toLocaleString("en-US", { timeZone: "UTC", hour12: false });
  const { subject, text, html } = composeDemoRequestEmail(payload, submittedAt);
  await sendMail({ replyTo: payload.email, subject, text, html });
}
