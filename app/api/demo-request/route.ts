import { NextResponse } from "next/server";

import { AuditDbError, type AuditDbConfig, getAuditDbConfig, saveAuditRequest } from "@/lib/audit-requests/save-audit-request";
import { emailSendErrorResponse } from "@/lib/email/email-send-error-response";
import { SmtpConfigError } from "@/lib/email/get-smtp-config";
import { sendDemoRequestEmail } from "@/lib/email/send-demo-request-email";
import { errorSummary } from "@/lib/utils/error-summary";
import type { DemoRequestPayload } from "@/lib/validation/demo-request";
import { demoRequestSchema } from "@/lib/validation/demo-request";

// The largest valid request (2,000 characters of notes plus the other fields, even if
// every character needs a six-byte JSON escape) stays well under this.
const MAX_BODY_BYTES = 20_000;

/**
 * Reads the body as text, refusing more than `maxBytes` bytes: a declared
 * Content-Length over the cap is rejected before reading, and a chunked body
 * (no length) is read only until it passes the cap. Returns null when too large.
 */
async function readBodyCapped(request: Request, maxBytes: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

/** Logs the cause by name and message only (no key, no visitor data); the visitor gets a generic error. */
function deliveryFailed(error: unknown, label: string): NextResponse {
  // Our AuditDbError messages are safe to log (names, codes); anything else by name and code only.
  const detail = error instanceof AuditDbError ? `${error.name}: ${error.message}` : errorSummary(error);
  console.error(`${label}: ${detail}`);
  const isDev = process.env.NODE_ENV === "development";
  return NextResponse.json({ error: isDev ? `Unable to send request: ${detail}` : "Unable to send request" }, { status: 500 });
}

/**
 * Like the old site: the request becomes a row in the client's audit_requests table, and the
 * visitor sees success only when the row is saved. The email to the team is a copy: sent when SMTP
 * is set up, and its failure is logged without failing the request.
 */
async function saveAndNotify(payload: DemoRequestPayload, db: AuditDbConfig): Promise<NextResponse> {
  const [saved, emailed] = await Promise.allSettled([saveAuditRequest(payload, db), sendDemoRequestEmail(payload)]);
  if (emailed.status === "rejected") {
    const reason = emailed.reason;
    if (reason instanceof SmtpConfigError) console.warn("Audit request email copy skipped: email is not configured.");
    else console.error(`Audit request email copy failed: ${errorSummary(reason)}`);
  }
  if (saved.status === "rejected") return deliveryFailed(saved.reason, "Failed to save audit request");
  return NextResponse.json({ ok: true }, { status: 200 });
}

/**
 * POST /api/demo-request: validates the free audit form, then saves it to the client's table
 * (AUDIT_DB_URL / AUDIT_DB_KEY set) or, until those are set, emails the team as before.
 */
export async function POST(request: Request) {
  const raw = await readBodyCapped(request, MAX_BODY_BYTES);
  if (raw === null) {
    return NextResponse.json({ error: "Request too large" }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = demoRequestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Honeypot filled: a bot. Answer like a success so it learns nothing.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  let db: AuditDbConfig | null;
  try {
    db = getAuditDbConfig();
  } catch (error) {
    return deliveryFailed(error, "Audit database configuration error");
  }
  if (db) return saveAndNotify(parsed.data, db);

  try {
    await sendDemoRequestEmail(parsed.data);
  } catch (error) {
    return emailSendErrorResponse(error, "Failed to send demo request email");
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
