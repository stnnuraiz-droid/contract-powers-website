import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/**
 * 09 / Annual plan pricing (Figma 82:890): heading, intro, three
 * CP02 / Pricing Cards (one highlighted) and a footnote.
 */
export const pricingSection = defineType({
  name: "pricingSection",
  title: "Pricing",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 2,
      description: "Displayed uppercase. Line breaks are kept as written.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Intro", type: "string" }),
    defineField({
      name: "plans",
      title: "Plans",
      type: "array",
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "pricingPlan",
          fields: [
            defineField({ name: "name", title: "Plan name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "price", title: "Price", type: "string", description: "As displayed, e.g. $2,200" }),
            defineField({ name: "period", title: "Billing note", type: "string", description: "e.g. per month · billed annually" }),
            defineField({
              name: "limits",
              title: "Limits",
              type: "array",
              description: "First list under the line (contracts, users).",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "features",
              title: "Features",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            ctaField("cta", "Button"),
            defineField({
              name: "highlighted",
              title: "Highlight this plan",
              type: "boolean",
              initialValue: false,
              description: "Teal border, lighter card and an outlined button (Figma: Base).",
            }),
          ],
          preview: {
            select: { title: "name", subtitle: "price", highlighted: "highlighted" },
            prepare({ title, subtitle, highlighted }) {
              return { title: `${title ?? ""}${highlighted ? " ★" : ""}`, subtitle };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "footnote",
      title: "Footnote",
      type: "string",
      description: "Small line under the cards (trial terms).",
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Pricing", subtitle: title ?? "" };
    },
  },
});
