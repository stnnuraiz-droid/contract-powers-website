import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * A titled table: column headers, optional row groups, one value per column.
 * "yes" / "no" render as marks; anything else as text. One column can be
 * highlighted (e.g. ContractPower). Used for vendor and cost comparisons.
 */
export const tableSection = defineType({
  name: "tableSection",
  title: "Table",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({
      name: "columns",
      title: "Column headers",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "First header labels the row names (e.g. Capability).",
      validation: (rule) => rule.min(2).max(6),
    }),
    defineField({
      name: "highlightColumn",
      title: "Highlighted column",
      type: "number",
      description: "Position of the highlighted column, counting the row-name column as 0. Leave empty for none.",
      validation: (rule) => rule.integer().min(1).max(5),
    }),
    defineField({
      name: "groups",
      title: "Row groups",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "tableGroup",
          fields: [
            defineField({ name: "title", title: "Group title (optional)", type: "string" }),
            defineField({
              name: "rows",
              title: "Rows",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "tableRow",
                  fields: [
                    defineField({ name: "label", title: "Row name", type: "string", validation: (rule) => rule.required() }),
                    defineField({ name: "values", title: "Values", type: "array", of: [defineArrayMember({ type: "string" })] }),
                    defineField({ name: "emphasis", title: "Emphasise (totals)", type: "boolean" }),
                  ],
                  preview: { select: { title: "label" } },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
    defineField({ name: "note", title: "Note under the table", type: "text", rows: 3 }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Table", subtitle: title ?? "" };
    },
  },
});
