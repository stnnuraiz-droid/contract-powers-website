import { z } from "zod";

function parseSecureFlag(value: string | undefined): boolean {
  const normalized = (value ?? "true").trim().toLowerCase();
  return normalized === "true" || normalized === "1" || normalized === "yes";
}

const smtpConfigSchema = z.object({
  host: z.string().trim().min(1, "SMTP_HOST is required"),
  port: z.coerce.number().int().positive("SMTP_PORT must be a positive number"),
  secure: z.boolean(),
  user: z.string().trim().email("SMTP_USER must be a valid email address"),
  password: z.string().min(1, "SMTP_PASSWORD is required"),
  recipient: z.string().trim().email("CONTACT_EMAIL_RECIPIENT must be a valid email address"),
  fromName: z.string().trim().min(1).optional(),
});

export type SmtpConfig = z.infer<typeof smtpConfigSchema>;

/** Missing/invalid SMTP env. Field names only — values are never logged. */
export class SmtpConfigError extends Error {
  readonly fieldErrors: Record<string, string[]>;

  constructor(message: string, fieldErrors: Record<string, string[]>) {
    super(message);
    this.name = "SmtpConfigError";
    this.fieldErrors = fieldErrors;
  }
}

export function getSmtpConfig(): SmtpConfig {
  const parsed = smtpConfigSchema.safeParse({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: parseSecureFlag(process.env.SMTP_SECURE),
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
    recipient: process.env.CONTACT_EMAIL_RECIPIENT,
    fromName: process.env.CONTACT_EMAIL_FROM_NAME?.trim() || undefined,
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors as Record<string, string[]>;
    const details = Object.entries(fieldErrors)
      .flatMap(([field, messages]) => messages?.map((message) => `${field}: ${message}`) ?? [])
      .join("; ");
    throw new SmtpConfigError(details || "Email is not configured.", fieldErrors);
  }

  return parsed.data;
}
