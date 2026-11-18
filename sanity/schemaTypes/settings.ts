import { defineField, defineType } from "sanity";

import { safeLink } from "./shared/link-validation";

/** Singleton: site-wide settings (fixed document id `settings`, created by the seed). */
export const settings = defineType({
  name: "settings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Site title",
      type: "string",
      description: "Used as the metadata fallback (e.g. Contract Power).",
    }),
    defineField({
      name: "description",
      title: "Site description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "siteUrl",
      title: "Site URL",
      type: "url",
      description: "Canonical origin, no trailing slash. Overrides NEXT_PUBLIC_SITE_URL.",
    }),
    defineField({
      name: "contactEmail",
      title: "Contact email",
      type: "string",
    }),
    defineField({
      name: "headerCtaLabel",
      title: "Header CTA label",
      type: "string",
    }),
    defineField({
      name: "headerCtaUrl",
      title: "Header CTA URL",
      type: "string",
      validation: (rule) => safeLink(rule),
    }),
    defineField({
      name: "loginUrl",
      title: "Log in URL",
      type: "string",
      description: "Where the LOG IN nav item points (the app's sign-in page).",
      validation: (rule) => safeLink(rule),
    }),
    defineField({
      name: "googleTagManagerId",
      title: "Google Tag Manager ID",
      type: "string",
    }),
    defineField({
      name: "navigation",
      title: "Navigation",
      type: "reference",
      to: [{ type: "navigation" }],
    }),
    defineField({
      name: "footer",
      title: "Footer",
      type: "reference",
      to: [{ type: "footer" }],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
