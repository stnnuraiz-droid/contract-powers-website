import { NextResponse } from "next/server";

import { emailSendErrorResponse } from "@/lib/email/email-send-error-response";
import { sendDemoRequestEmail } from "@/lib/email/send-demo-request-email";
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

/** POST /api/demo-request: validates the free audit form and emails the team. */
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

  try {
    await sendDemoRequestEmail(parsed.data);
  } catch (error) {
    return emailSendErrorResponse(error, "Failed to send demo request email");
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
