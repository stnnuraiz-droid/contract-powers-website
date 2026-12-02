import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/**
 * Due Diligence Risk Matrix: red / yellow / green ratings, the reasons it
 * works and a four-step "how it works". The risk register beside it is
 * illustrative product UI rendered in code.
 */
export const diligenceSection = defineType({
  name: "diligenceSection",
  title: "Due diligence (risk matrix)",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "badge", title: "Badge", type: "string", description: "Short tag beside the label, e.g. New." }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({
      name: "ratings",
      title: "Ratings",
      type: "array",
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "riskRating",
          fields: [
            defineField({
              name: "tone",
              title: "Tone",
              type: "string",
              options: { list: ["red", "yellow", "green"], layout: "radio" },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Description", type: "string" }),
          ],
          preview: { select: { title: "label", subtitle: "description" } },
        }),
      ],
    }),
    defineField({
      name: "points",
      title: "Points",
      type: "array",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "diligencePoint",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
    }),
    defineField({ name: "stepsHeading", title: "Steps heading", type: "string" }),
    defineField({
      name: "steps",
      title: "Steps",
      type: "array",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "diligenceStep",
          fields: [defineField({ name: "text", title: "Text", type: "string", validation: (rule) => rule.required() })],
          preview: { select: { title: "text" } },
        }),
      ],
    }),
    ctaField("cta", "CTA"),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Due diligence", subtitle: title ?? "" };
    },
  },
});
