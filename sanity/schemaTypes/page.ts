import { defineField, defineType } from "sanity";

import { pageBuilderSectionTypes } from "./shared/section-members";
import { slugField } from "./shared/slug-field";

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    slugField({ basePath: "", example: "home" }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({
          name: "metaTitle",
          title: "Meta title",
          type: "string",
          description: "Shown in the browser tab and search results. Falls back to the page title.",
        }),
        defineField({
          name: "metaDescription",
          title: "Meta description",
          type: "text",
          rows: 3,
        }),
        defineField({
          name: "ogImage",
          title: "Social share image",
          type: "image",
          description: "1200×630 recommended.",
          fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
        }),
        defineField({
          name: "allowSearchEngineIndexing",
          title: "Allow search engine indexing",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "includeInSitemap",
          title: "Include in sitemap",
          type: "boolean",
          initialValue: true,
        }),
      ],
    }),
    defineField({
      name: "sections",
      title: "Sections",
      type: "array",
      of: pageBuilderSectionTypes,
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
    }),
  ],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare({ title, slug }) {
      return { title: title ?? "Untitled page", subtitle: slug ? `/${slug}` : "" };
    },
  },
});
