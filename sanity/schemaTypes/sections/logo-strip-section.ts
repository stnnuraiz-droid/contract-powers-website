import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * 03 / Trusted energy companies (Figma 82:237): hairline divider, centred
 * teal caption and a row of customer logos. Logos are uploaded in their
 * original colours; the site greys them with a luminosity blend, as Figma does.
 */
export const logoStripSection = defineType({
  name: "logoStripSection",
  title: "Logo strip",
  type: "object",
  fields: [
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Centred teal label above the logos.",
    }),
    defineField({
      name: "logos",
      title: "Logos",
      type: "array",
      validation: (rule) => rule.max(8),
      of: [
        defineArrayMember({
          type: "object",
          name: "customerLogo",
          fields: [
            defineField({
              name: "name",
              title: "Company name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "logo",
              title: "Logo",
              type: "image",
              description: "SVG or transparent PNG, original colours.",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "Website (optional)",
              type: "url",
            }),
          ],
          preview: {
            select: { title: "name", media: "logo" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "caption" },
    prepare({ title }) {
      return { title: "Logo strip", subtitle: title ?? "" };
    },
  },
});
