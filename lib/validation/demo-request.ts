import { z } from "zod";

/**
 * Demo request payload — shared by the form (client-side checks) and
 * /api/demo-request (authoritative checks). `website` is a honeypot: real
 * visitors never see or fill it.
 */
export const demoRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid work email.").max(200, "Email is too long."),
  company: z.string().trim().min(2, "Please enter your company.").max(150, "Company name is too long."),
  // What the visitor asked for: a demo (default) or the free obligation audit.
  interest: z.enum(["demo", "audit"]).optional(),
  // Any value is accepted here so the route can answer bots with a silent success.
  website: z.string().max(500).optional(),
});

export type DemoRequestPayload = z.infer<typeof demoRequestSchema>;
export type DemoRequestField = "name" | "email" | "company";
export type DemoInterest = NonNullable<DemoRequestPayload["interest"]>;
