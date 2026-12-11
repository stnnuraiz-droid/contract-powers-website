import { NextResponse } from "next/server";

import { errorSummary } from "@/lib/utils/error-summary";

import { SmtpConfigError } from "./get-smtp-config";

/** Logs the real cause server-side; the client only gets detail in development. */
export function emailSendErrorResponse(error: unknown, logLabel: string): NextResponse {
  const isDev = process.env.NODE_ENV === "development";

  if (error instanceof SmtpConfigError) {
    console.error(`${logLabel} configuration error:`, error.message);
    return NextResponse.json(
      { error: isDev ? `Email is not configured: ${error.message}` : "Unable to send request" },
      { status: 500 },
    );
  }

  // Name and code only: a mail error message can quote the visitor's address (Reply-To).
  console.error(`${logLabel}: ${errorSummary(error)}`);
  return NextResponse.json(
    {
      error: isDev && error instanceof Error ? `Unable to send request: ${error.message}` : "Unable to send request",
    },
    { status: 500 },
  );
}
