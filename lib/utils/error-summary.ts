/**
 * An error for the server log by name and code only (e.g. "Error (EAUTH)"). Messages are left out:
 * mail and database errors can quote the visitor's details, and logs must not hold personal data.
 */
export function errorSummary(error: unknown): string {
  if (!(error instanceof Error)) return "unknown error";
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" || typeof code === "number" ? `${error.name} (${code})` : error.name;
}
