import { defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/** Opening band for pages other than home: label, heading, intro, up to two actions, photo. */
export const pageHeroSection = defineType({
  name: "pageHeroSection",
  title: "Page hero",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    ctaField("primaryCta", "Primary action"),
    ctaField("secondaryCta", "Secondary action"),
    defineField({ name: "meta", title: "Small print", type: "string", description: "e.g. Last updated 22 April 2026." }),
    defineField({
      name: "image",
      title: "Photograph",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
  ],
  preview: {
    select: { title: "heading", media: "image" },
    prepare({ title, media }) {
      return { title: "Page hero", subtitle: title ?? "", media };
    },
  },
});
