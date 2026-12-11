import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/** 01 / Image hero (Figma 82:135): eyebrow, display heading, subheading, CTA, three stats over a full-bleed photograph. */
export const heroSection = defineType({
  name: "heroSection",
  title: "Hero",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      description: "Small teal label above the heading (e.g. AI CONTRACT INTELLIGENCE).",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 3,
      description: "Displayed uppercase. Line breaks are kept as written.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "lede",
      title: "Subheading (new site)",
      type: "text",
      rows: 2,
      description: "The new site shows this instead of the Subheading (the live site keeps the Subheading).",
    }),
    ctaField("primaryCta", "Primary CTA"),
    {
      ...ctaField("secondaryLink", "Secondary text link"),
      description: "Quiet link under the buttons, e.g. the free obligation audit (#audit).",
    },
    defineField({
      name: "stats",
      title: "Stats",
      type: "array",
      description: "The three assurances under the hero (e.g. SOC 2 / Type II certified).",
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [
            defineField({ name: "value", title: "Value", type: "string" }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ],
          preview: {
            select: { title: "value", subtitle: "label" },
          },
        }),
      ],
    }),
    defineField({
      name: "backgroundImage",
      title: "Background photograph",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Hero", subtitle: title ?? "" };
    },
  },
});
