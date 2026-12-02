import { defineField, defineType } from "sanity";

/**
 * 11 / Demo invitation + Form (Figma 82:910): photograph beside the
 * enquiry — eyebrow, heading, intro and the three-field demo form, which
 * posts to /api/demo-request (emailed to CONTACT_EMAIL_RECIPIENT).
 */
export const demoFormSection = defineType({
  name: "demoFormSection",
  title: "Demo request form",
  type: "object",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "form", title: "Form labels" },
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
    defineField({
      name: "defaultInterest",
      title: "Preselected request",
      type: "string",
      group: "form",
      options: { list: [{ title: "Demo", value: "demo" }, { title: "Free obligation audit", value: "audit" }], layout: "radio" },
    }),
    defineField({ name: "interestLabel", title: "Request type label", type: "string", group: "form", initialValue: "I'd like" }),
    defineField({ name: "demoOption", title: "Demo option label", type: "string", group: "form", initialValue: "A demo" }),
    defineField({ name: "auditOption", title: "Audit option label", type: "string", group: "form", initialValue: "A free obligation audit" }),
    defineField({
      name: "auditNote",
      title: "Audit note",
      type: "text",
      rows: 3,
      group: "form",
      description: "Shown when the visitor picks the free audit.",
    }),
    defineField({ name: "auditSubmitLabel", title: "Audit button label", type: "string", group: "form", initialValue: "Request my free audit" }),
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
