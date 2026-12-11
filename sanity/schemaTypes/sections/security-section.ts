import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/** Icon keys for the assurance cards; the SVGs live in the codebase (assets/icons). */
export const ASSURANCE_ICONS = [
  { title: "Shield check (certification)", value: "soc2" },
  { title: "Lock (no data training)", value: "noTraining" },
  { title: "People (role-based access)", value: "roles" },
  { title: "Key (SSO / SAML)", value: "sso" },
];

/**
 * 08 / Security + Integrations (Figma 82:781): message column with an
 * outline CTA beside four assurance cards, then a hairline, a label and
 * a row of integration tiles.
 */
export const securitySection = defineType({
  name: "securitySection",
  title: "Security + Integrations",
  type: "object",
  groups: [
    { name: "security", title: "Security", default: true },
    { name: "integrations", title: "Integrations" },
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 2,
      group: "security",
      description: "Displayed uppercase. Line breaks are kept as written.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "body", title: "Body", type: "text", rows: 3, group: "security" }),
    { ...ctaField("cta", "CTA"), group: "security" },
    defineField({
      name: "assurances",
      title: "Assurance cards",
      type: "array",
      group: "security",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "assurance",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Description", type: "string" }),
            defineField({
              name: "detail",
              title: "Description (new site)",
              type: "string",
              description: "The new site shows this instead of the Description.",
            }),
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: { list: ASSURANCE_ICONS, layout: "dropdown" },
            }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
    }),
    defineField({
      name: "facts",
      title: "Security facts",
      type: "array",
      group: "security",
      description: "Short facts shown in a row under the cards, e.g. Encryption / AES-256.",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "securityFact",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "value", title: "Value", type: "string", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
    defineField({
      name: "integrationsLabel",
      title: "Integrations label",
      type: "string",
      group: "integrations",
      description: "Teal label above the tiles (e.g. FITS THE WAY YOUR TEAM WORKS.).",
    }),
    defineField({
      name: "integrations",
      title: "Integrations",
      type: "array",
      group: "integrations",
      validation: (rule) => rule.max(12),
      of: [
        defineArrayMember({
          type: "object",
          name: "integration",
          fields: [
            defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "logo",
              title: "Logo",
              type: "image",
              description: "Square-ish SVG or transparent PNG, shown at up to 36px.",
            }),
          ],
          preview: { select: { title: "name", media: "logo" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Security + Integrations", subtitle: title ?? "" };
    },
  },
});
