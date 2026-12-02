import { defineArrayMember, defineField, defineType } from "sanity";

const VALUE_OPTIONS = {
  list: [
    { title: "Yes", value: "yes" },
    { title: "No", value: "no" },
    { title: "Partial", value: "partial" },
    { title: "Manual", value: "manual" },
  ],
  layout: "radio" as const,
  direction: "horizontal" as const,
};

/** "Why ContractPower": capabilities compared with generic legal AI and manual review. */
export const comparisonSection = defineType({
  name: "comparisonSection",
  title: "Comparison (why us)",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 2 }),
    defineField({ name: "oursLabel", title: "Our column label", type: "string", initialValue: "ContractPower" }),
    defineField({ name: "genericLabel", title: "Second column label", type: "string", initialValue: "Generic legal AI" }),
    defineField({ name: "manualLabel", title: "Third column label", type: "string", initialValue: "Manual review" }),
    defineField({
      name: "rows",
      title: "Rows",
      type: "array",
      validation: (rule) => rule.max(10),
      of: [
        defineArrayMember({
          type: "object",
          name: "comparisonRow",
          fields: [
            defineField({ name: "capability", title: "Capability", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "ours", title: "ContractPower", type: "string", options: VALUE_OPTIONS }),
            defineField({ name: "generic", title: "Second column", type: "string", options: VALUE_OPTIONS }),
            defineField({ name: "manual", title: "Third column", type: "string", options: VALUE_OPTIONS }),
          ],
          preview: { select: { title: "capability" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Comparison", subtitle: title ?? "" };
    },
  },
});
