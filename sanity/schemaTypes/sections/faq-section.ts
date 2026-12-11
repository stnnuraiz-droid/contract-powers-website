import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * 10 / Frequently asked questions (Figma 82:898): intro column beside an
 * accordion of CP02 / FAQ Rows (the first one open). Also emitted as
 * FAQPage structured data for search engines.
 * "Questions (new site)" (2026-12-09, the old site's FAQ) replaces Questions on
 * the redesign; the live site's query reads only Questions.
 */
const faqItem = defineArrayMember({
  type: "object",
  name: "faqItem",
  fields: [
    defineField({ name: "question", title: "Question", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "answer", title: "Answer", type: "text", rows: 3, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: "question", subtitle: "answer" } },
});

export const faqSection = defineType({
  name: "faqSection",
  title: "FAQ",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 2,
      description: "Displayed uppercase. Line breaks are kept as written.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 2 }),
    defineField({
      name: "items",
      title: "Questions",
      type: "array",
      validation: (rule) => rule.max(12),
      of: [faqItem],
    }),
    defineField({
      name: "questions",
      title: "Questions (new site)",
      type: "array",
      description: "The new site shows these instead of Questions when set. The live site still shows Questions.",
      validation: (rule) => rule.max(12),
      of: [faqItem],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "FAQ", subtitle: title ?? "" };
    },
  },
});
