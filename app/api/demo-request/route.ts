import { NextResponse } from "next/server";

import { emailSendErrorResponse } from "@/lib/email/email-send-error-response";
import { sendDemoRequestEmail } from "@/lib/email/send-demo-request-email";
import { demoRequestSchema } from "@/lib/validation/demo-request";

const MAX_BODY_BYTES = 4_000;

/** POST /api/demo-request — validates the demo form and emails the team. */
export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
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
