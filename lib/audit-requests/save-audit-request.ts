import { z } from "zod";

import type { DemoRequestPayload } from "@/lib/validation/demo-request";

/**
 * The free audit request as a row in the client's `audit_requests` table: what the old
 * contractpower.ai /free-audit page does (`supabase.from("audit_requests").insert(...)` from the
 * browser, Lovable Cloud = a Supabase project). Ours does the same insert from the server, after
 * the form's checks, so the table gets the same columns and values (labels, as the old page stored
 * them). Server-only: AUDIT_DB_KEY is read here and never logged or sent to the browser.
 * Research: .claude/knowledgebase/research/redesign/forms-old-vs-new.md.
 */

const TIMEOUT_MS = 10_000;

// https only; plain http is allowed for a local mock server (tests never touch the client's table).
const LOCAL_HTTP = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/;

const configSchema = z.object({
  url: z
    .string()
    .trim()
    .url("AUDIT_DB_URL must be a URL")
    .refine((url) => url.startsWith("https://") || LOCAL_HTTP.test(url), "AUDIT_DB_URL must use https"),
  key: z.string().trim().min(1, "AUDIT_DB_KEY is required"),
});

export type AuditDbConfig = z.infer<typeof configSchema>;

/** Missing/invalid config or a failed insert. Messages carry field names and status codes only. */
export class AuditDbError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuditDbError";
  }
}

/** The client's database, or null when neither variable is set (the form then stays email-only). */
export function getAuditDbConfig(): AuditDbConfig | null {
  const url = process.env.AUDIT_DB_URL?.trim();
  const key = process.env.AUDIT_DB_KEY?.trim();
  if (!url && !key) return null;
  const parsed = configSchema.safeParse({ url, key });
  if (!parsed.success) {
    throw new AuditDbError(parsed.error.issues.map((issue) => issue.message).join("; "));
  }
  return parsed.data;
}

/** Inserts one row, exactly the old page's columns. Throws AuditDbError when it is not saved. */
export async function saveAuditRequest(payload: DemoRequestPayload, config: AuditDbConfig): Promise<void> {
  let response: Response;
  try {
    response = await fetch(new URL("/rest/v1/audit_requests", config.url), {
      method: "POST",
      // The headers supabase-js sends for an insert with the project's public key.
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        company: payload.company,
        project_name: payload.projectName,
        contract_types: payload.contractTypes,
        tracking_method: payload.trackingMethod,
        notes: payload.notes || null,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      // Never follow a redirect: the apikey header would go along to the other host.
      redirect: "error",
      cache: "no-store",
    });
  } catch (error) {
    const reason = error instanceof Error ? error.name : "unknown error";
    throw new AuditDbError(`audit_requests insert did not complete (${reason})`);
  }
  // The response body is not read or logged: a database error can quote the visitor's values.
  if (!response.ok) throw new AuditDbError(`audit_requests insert failed with status ${response.status}`);
}
