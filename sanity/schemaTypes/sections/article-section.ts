import { defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";
import { textBlock } from "../shared/text-block";

/**
 * An article page's text (/resources/isotrol, /resources/metadata; new site, 2026-12-11): the old
 * site's articles, moved here so the resource cards stop sending readers to the old site.
 */
export const articleSection = defineType({
  name: "articleSection",
  title: "Article",
  type: "object",
  fields: [
    defineField({ name: "category", title: "Category", type: "string", description: "e.g. Partner announcement" }),
    defineField({ name: "date", title: "Date", type: "string", description: "As displayed, e.g. Sep 2025" }),
    defineField({ name: "heading", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "body", title: "Text", type: "array", of: [textBlock({ quote: true })] }),
    {
      ...ctaField("backLink", "Back link"),
      description: "Under the article, e.g. All articles → /resources.",
    },
  ],
  preview: {
    select: { title: "heading", subtitle: "category" },
    prepare: ({ title, subtitle }: { title?: string; subtitle?: string }) => ({ title: title ?? "Article", subtitle }),
  },
});
