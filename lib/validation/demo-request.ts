import { z } from "zod";

/** Contract types a visitor can send for the audit (the old site's list, same order). */
export const CONTRACT_TYPES = ["PPA", "Interconnection agreement", "O&M", "Lease", "EPC", "Other"] as const;

/** How the visitor tracks obligations today (the old site's list, same order). */
export const TRACKING_METHODS = ["Spreadsheet", "Compliance software", "Calendar reminders", "We don't yet"] as const;

/**
 * Free obligation audit request, matching the old contractpower.ai /free-audit
 * form field for field. Shared by the form (client-side checks) and
 * /api/demo-request (authoritative checks). `website` is a honeypot: real
 * visitors never see or fill it.
 */
export const demoRequestSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid work email.").max(255, "Email is too long."),
  company: z.string().trim().min(1, "Please enter your company.").max(150, "Company name is too long."),
  projectName: z.string().trim().min(1, "Please enter a project name.").max(150, "Project name is too long."),
  contractTypes: z
    .array(z.enum(CONTRACT_TYPES), { required_error: "Pick at least one contract type." })
    .min(1, "Pick at least one contract type.")
    .max(CONTRACT_TYPES.length)
    .refine((types) => new Set(types).size === types.length, "Pick each contract type once."),
  trackingMethod: z.enum(TRACKING_METHODS, { errorMap: () => ({ message: "Please choose one." }) }),
  notes: z.string().trim().max(2000, "Please keep this under 2,000 characters.").optional(),
  // Any value is accepted here so the route can answer bots with a silent success.
  website: z.string().max(500).optional(),
});

export type DemoRequestPayload = z.infer<typeof demoRequestSchema>;
export type DemoRequestField = Exclude<keyof DemoRequestPayload, "website">;

/** Field order on the page; the first invalid one gets focus. */
export const DEMO_REQUEST_FIELDS: DemoRequestField[] = [
  "name",
  "email",
  "company",
  "projectName",
  "contractTypes",
  "trackingMethod",
  "notes",
];
