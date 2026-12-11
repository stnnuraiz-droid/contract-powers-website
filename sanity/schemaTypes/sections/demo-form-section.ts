import { defineField, defineType } from "sanity";

/**
 * 11 / Demo invitation + Form (Figma 82:910): photograph beside the
 * enquiry: eyebrow, heading, intro and the form, which posts to
 * /api/demo-request (emailed to CONTACT_EMAIL_RECIPIENT). The live site shows
 * the three-field demo form ("Form labels"); the new site shows the free audit
 * form with the old /free-audit questions ("Audit form (new site)").
 */
export const demoFormSection = defineType({
  name: "demoFormSection",
  title: "Demo request form",
  type: "object",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "form", title: "Form labels" },
    { name: "audit", title: "Audit form (new site)" },
  ],
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string", group: "content" }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 3,
      group: "content",
      description: "Displayed uppercase. Line breaks are kept as written.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 2, group: "content" }),
    defineField({
      name: "image",
      title: "Photograph",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({ name: "nameLabel", title: "Name label", type: "string", group: "form", initialValue: "Your name" }),
    defineField({ name: "namePlaceholder", title: "Name placeholder", type: "string", group: "form", initialValue: "Full name" }),
    defineField({ name: "emailLabel", title: "Email label", type: "string", group: "form", initialValue: "Work email" }),
    defineField({ name: "emailPlaceholder", title: "Email placeholder", type: "string", group: "form", initialValue: "you@company.com" }),
    defineField({ name: "companyLabel", title: "Company label", type: "string", group: "form", initialValue: "Company" }),
    defineField({ name: "companyPlaceholder", title: "Company placeholder", type: "string", group: "form", initialValue: "Company name" }),
    defineField({ name: "submitLabel", title: "Button label", type: "string", group: "form", initialValue: "Request a demo" }),
    defineField({ name: "projectLabel", title: "Project label", type: "string", group: "audit", initialValue: "Project name" }),
    defineField({ name: "projectPlaceholder", title: "Project placeholder", type: "string", group: "audit", initialValue: "e.g. Cedar Ridge Wind" }),
    defineField({ name: "contractTypesLabel", title: "Contract types label", type: "string", group: "audit", initialValue: "Contract types you'll send", description: "The six choices are fixed in code (lib/validation/demo-request.ts) because the server checks them" }),
    defineField({ name: "trackingLabel", title: "Tracking question", type: "string", group: "audit", initialValue: "How do you track obligations today?", description: "The four answers are fixed in code (lib/validation/demo-request.ts) because the server checks them" }),
    defineField({ name: "trackingPlaceholder", title: "Tracking placeholder", type: "string", group: "audit", initialValue: "Choose one" }),
    defineField({ name: "notesLabel", title: "Notes label", type: "string", group: "audit", initialValue: "Anything we should know" }),
    defineField({ name: "notesPlaceholder", title: "Notes placeholder", type: "string", group: "audit", initialValue: "Optional" }),
    defineField({ name: "auditSubmitLabel", title: "Button label", type: "string", group: "audit", initialValue: "Claim your free audit" }),
    defineField({
      name: "auditSuccessMessage",
      title: "Success message",
      type: "text",
      rows: 2,
      group: "audit",
      initialValue: "Thanks. We'll email you an NDA and an upload link within one business day.",
    }),
    defineField({ name: "demoLinkLabel", title: "Demo link label", type: "string", group: "audit", initialValue: "Prefer a live demo first? Book a demo", description: "Link under the form to the demo booking calendar" }),
    // Retired 2026-12-07 with the demo / audit choice (the old site's form is audit only); values stay in the dataset.
    defineField({ name: "defaultInterest", title: "Preselected request (retired)", type: "string", group: "form", hidden: true, readOnly: true }),
    defineField({ name: "interestLabel", title: "Request type label (retired)", type: "string", group: "form", hidden: true, readOnly: true }),
    defineField({ name: "demoOption", title: "Demo option label (retired)", type: "string", group: "form", hidden: true, readOnly: true }),
    defineField({ name: "auditOption", title: "Audit option label (retired)", type: "string", group: "form", hidden: true, readOnly: true }),
    defineField({ name: "auditNote", title: "Audit note (retired)", type: "text", group: "form", hidden: true, readOnly: true }),
    defineField({
      name: "successMessage",
      title: "Success message",
      type: "text",
      rows: 2,
      group: "form",
      initialValue: "Thanks — we have your request and will be in touch shortly.",
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Demo request form", subtitle: title ?? "" };
    },
  },
});
