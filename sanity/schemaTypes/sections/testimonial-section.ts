import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * 07 / Full-width customer testimonial (Figma 101:261): display heading
 * above an editorial card with the quote, attribution and company logo.
 */
export const testimonialSection = defineType({
  name: "testimonialSection",
  title: "Customer testimonial",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 3,
      description: "Displayed uppercase. Line breaks are kept as written.",
    }),
    defineField({
      name: "label",
      title: "Card label",
      type: "string",
      description: "Small teal label in the card (e.g. CUSTOMER PERSPECTIVE).",
    }),
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 3,
      description: "Without quotation marks — they are added on the site.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "fullQuote",
      title: "Full quote (new site)",
      type: "text",
      rows: 4,
      description: "The new site shows this instead of the Quote. Without quotation marks.",
    }),
    defineField({ name: "authorName", title: "Author name", type: "string" }),
    defineField({
      name: "authorRole",
      title: "Author role and company",
      type: "text",
      rows: 2,
      description: "Line breaks are kept as written.",
    }),
    defineField({
      name: "authorInitials",
      title: "Initials (monogram)",
      type: "string",
      description: "Optional — derived from the name when empty.",
      validation: (rule) => rule.max(3),
    }),
    defineField({
      name: "companyLogo",
      title: "Company logo",
      type: "image",
      description: "SVG or transparent PNG; shown in grey.",
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "results",
      title: "Results (new site)",
      type: "array",
      description: "Up to three figures under the quote, each with its source, e.g. 78% / Faster contract review.",
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "testimonialResult",
          fields: [
            defineField({ name: "value", title: "Figure", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "note", title: "Source note", type: "string", description: "e.g. vs. manual, per customer feedback" }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "authorName", subtitle: "quote" },
    prepare({ title, subtitle }) {
      return { title: `Testimonial — ${title ?? ""}`, subtitle: subtitle ?? "" };
    },
  },
});
