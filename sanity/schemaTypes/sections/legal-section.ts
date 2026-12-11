import { defineArrayMember, defineField, defineType } from "sanity";

import { textBlock } from "../shared/text-block";

/**
 * A legal page's text (Privacy Policy, Terms of Use; new site, 2026-12-09). Headings get anchors from
 * their words ("1. Our Services" → #our-services), so in-text links can jump to them.
 */
export const legalSection = defineType({
  name: "legalSection",
  title: "Legal text",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Page title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "updated",
      title: "Last updated line",
      type: "string",
      description: 'Shown under the title, e.g. "Last updated November 7, 2024".',
    }),
    defineField({
      name: "body",
      title: "Text",
      type: "array",
      of: [
        textBlock(),
        defineArrayMember({
          name: "legalTable",
          title: "Table",
          type: "object",
          fields: [
            defineField({ name: "head", title: "Column headings", type: "array", of: [{ type: "string" }] }),
            defineField({
              name: "rows",
              title: "Rows",
              type: "array",
              of: [
                defineArrayMember({
                  name: "legalTableRow",
                  title: "Row",
                  type: "object",
                  fields: [defineField({ name: "cells", title: "Cells", type: "array", of: [{ type: "string" }] })],
                  preview: {
                    select: { cells: "cells" },
                    prepare: ({ cells }: { cells?: string[] }) => ({ title: cells?.[0] ?? "Row", subtitle: cells?.slice(1).join(" · ") }),
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { head: "head" },
            prepare: ({ head }: { head?: string[] }) => ({ title: "Table", subtitle: head?.join(" · ") }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading", subtitle: "updated" },
    prepare: ({ title, subtitle }: { title?: string; subtitle?: string }) => ({ title: title ?? "Legal text", subtitle }),
  },
});
