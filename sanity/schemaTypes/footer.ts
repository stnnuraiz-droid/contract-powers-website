import { defineArrayMember, defineField, defineType } from "sanity";

import { safeLink } from "./shared/link-validation";

const footerLink = defineArrayMember({
  type: "object",
  name: "footerLink",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "string",
      validation: (rule) => safeLink(rule.required()),
    }),
    defineField({
      name: "openInNewTab",
      title: "Open in new tab",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "url" },
  },
});

const footerColumn = defineArrayMember({
  type: "object",
  name: "footerColumn",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "links",
      title: "Links",
      type: "array",
      of: [footerLink],
    }),
  ],
  preview: {
    select: { title: "heading" },
  },
});

/**
 * Singleton: the dark footer (Figma 82:921; fixed document id `footer`).
 * "New site footer" (2026-12-09, the old site's footer) is read only by the
 * redesign; the live site's query reads the other fields.
 */
export const footer = defineType({
  name: "footer",
  title: "Footer",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      initialValue: "Footer",
    }),
    defineField({
      name: "brandDescription",
      title: "Brand description",
      type: "text",
      rows: 2,
      description: "Short line under the logo (e.g. Contract intelligence for the people behind clean energy.).",
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA label",
      type: "string",
    }),
    defineField({
      name: "ctaUrl",
      title: "CTA URL",
      type: "string",
      validation: (rule) => safeLink(rule),
    }),
    defineField({
      name: "columns",
      title: "Link columns",
      type: "array",
      of: [footerColumn],
    }),
    defineField({
      name: "bottomText",
      title: "Bottom text",
      type: "string",
      description: "Copyright line (e.g. © 2026 ContractPower. All rights reserved.).",
    }),
    defineField({
      name: "legalLinks",
      title: "Legal links",
      type: "array",
      of: [footerLink],
    }),
    defineField({
      name: "newSite",
      title: "New site footer",
      type: "object",
      description: "When set, the new site shows this footer (no button; legal links sit in a column). The live site still shows the fields above.",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: "description", title: "Brand description", type: "text", rows: 3 }),
        defineField({ name: "email", title: "Email", type: "string", description: "Shown under the description as a mail link." }),
        defineField({ name: "columns", title: "Link columns", type: "array", of: [footerColumn] }),
        defineField({ name: "bottomText", title: "Bottom text", type: "string" }),
        defineField({
          name: "compare",
          title: "Compare page footer",
          type: "object",
          description: "The Compare page shows this short footer instead (the old site's comparison footer).",
          options: { collapsible: true, collapsed: true },
          fields: [
            defineField({ name: "info", title: "Company line", type: "text", rows: 2, description: "Parts separated by \" · \"." }),
            defineField({ name: "legalLinks", title: "Legal links", type: "array", of: [footerLink] }),
            defineField({ name: "note", title: "Disclaimer", type: "text", rows: 4 }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Footer" };
    },
  },
});
