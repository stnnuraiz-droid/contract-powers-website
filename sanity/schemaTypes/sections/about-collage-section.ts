import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/**
 * 02 / About + Image collage (Figma 82:223): eyebrow, display heading, copy
 * paragraphs and an outline CTA beside a three-image collage with a teal
 * caption underneath.
 */
export const aboutCollageSection = defineType({
  name: "aboutCollageSection",
  title: "About + Image collage",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      description: "Small teal label above the heading (e.g. PURPOSE-BUILT FOR ENERGY).",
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
      name: "paragraphs",
      title: "Paragraphs",
      type: "array",
      description: "Body copy, one entry per paragraph.",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    ctaField("cta", "CTA"),
    defineField({
      name: "featureImage",
      title: "Feature image (wide, top of the collage)",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "supportingImages",
      title: "Supporting images (pair under the feature image)",
      type: "array",
      validation: (rule) => rule.max(2),
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
        }),
      ],
    }),
    defineField({
      name: "collageCaption",
      title: "Collage caption",
      type: "string",
      description: "Teal caption under the collage (e.g. ONE WORKSPACE. EVERY ENERGY AGREEMENT.).",
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "About + Image collage", subtitle: title ?? "" };
    },
  },
});
