import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/**
 * 06 / Audience workflow cards (Figma 82:537): display heading, a role
 * selector with carousel arrows, and one photo card per audience
 * (CP02 / Audience Tile).
 */
export const audienceSection = defineType({
  name: "audienceSection",
  title: "Audience cards",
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
    defineField({
      name: "selectorLabel",
      title: "Selector label",
      type: "string",
      description: "Small label above the role list (e.g. BUILT FOR YOUR ROLE).",
    }),
    defineField({
      name: "cards",
      title: "Audience cards",
      type: "array",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "audienceCard",
          fields: [
            defineField({
              name: "role",
              title: "Role (selector list)",
              type: "string",
              description: "Shown in the selector, e.g. Asset Management.",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "title",
              title: "Card title",
              type: "text",
              rows: 2,
              description: "Displayed uppercase; line breaks kept (e.g. ASSET\\nMANAGEMENT).",
            }),
            defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
            defineField({
              name: "detail",
              title: "Description (new site)",
              type: "text",
              rows: 3,
              description: "The new site shows this instead of the Description: a real example of the role's work.",
            }),
            ctaField("link", "Link"),
            defineField({
              name: "image",
              title: "Photograph",
              type: "image",
              options: { hotspot: true },
              fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
            }),
          ],
          preview: { select: { title: "role", subtitle: "description", media: "image" } },
        }),
      ],
    }),
    defineField({
      name: "moreRolesHeading",
      title: "More roles heading",
      type: "string",
      description: "Current site only. The redesign shows the extra roles as full cards after the main three, without a heading.",
    }),
    defineField({
      name: "moreRoles",
      title: "More roles (cards 04 onward)",
      type: "array",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "audienceRole",
          fields: [
            defineField({ name: "role", title: "Role", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "title", title: "Card title", type: "string", description: "Optional; the role is used when empty." }),
            defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
            ctaField("link", "Link (optional; the main cards' link is used when empty)"),
          ],
          preview: { select: { title: "role", subtitle: "description" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Audience cards", subtitle: title ?? "" };
    },
  },
});
