import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";
import { safeLink } from "../shared/link-validation";

/** Articles and the company's LinkedIn. Article links may point to an external site. */
export const resourcesSection = defineType({
  name: "resourcesSection",
  title: "Resources",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 2 }),
    ctaField("allLink", "All articles link"),
    defineField({
      name: "articles",
      title: "Articles",
      type: "array",
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "resourceArticle",
          fields: [
            defineField({ name: "category", title: "Category", type: "string" }),
            defineField({ name: "date", title: "Date label", type: "string", description: "e.g. Sep 2025" }),
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "summary", title: "Summary", type: "text", rows: 2 }),
            defineField({ name: "url", title: "URL", type: "string", validation: (rule) => safeLink(rule).required() }),
          ],
          preview: { select: { title: "title", subtitle: "date" } },
        }),
      ],
    }),
    defineField({ name: "socialTitle", title: "Social card title", type: "string" }),
    defineField({ name: "socialText", title: "Social card text", type: "text", rows: 2 }),
    ctaField("socialLink", "Social card link"),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Resources", subtitle: title ?? "" };
    },
  },
});
