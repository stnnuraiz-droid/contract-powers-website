import { defineArrayMember, defineField, defineType } from "sanity";

import { safeLink } from "./shared/link-validation";

/** Singleton: the header navigation (fixed document id `navigation`). */
export const navigation = defineType({
  name: "navigation",
  title: "Navigation",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      initialValue: "Main navigation",
    }),
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "navItem",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "string",
              description: "#anchor for on-page sections (e.g. #pricing), path or full URL otherwise.",
              validation: (rule) => safeLink(rule.required()),
            }),
            defineField({
              name: "openInNewTab",
              title: "Open in new tab",
              type: "boolean",
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "url" },
          },
        }),
      ],
    }),
    defineField({
      name: "pageLinks",
      title: "Page links",
      type: "array",
      description: "Links to pages (About, Compare…), shown after the items above.",
      of: [
        defineArrayMember({
          type: "object",
          name: "navPageLink",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "url", title: "URL", type: "string", validation: (rule) => safeLink(rule.required()) }),
            defineField({ name: "openInNewTab", title: "Open in new tab", type: "boolean", initialValue: false }),
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Navigation" };
    },
  },
});
