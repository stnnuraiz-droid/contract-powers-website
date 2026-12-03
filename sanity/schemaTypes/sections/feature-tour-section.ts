import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/** The illustrative product previews available in code, one per chapter. */
export const FEATURE_PREVIEWS = [
  { title: "ClauseSense extraction", value: "clauseSense" },
  { title: "Tracker", value: "tracker" },
  { title: "File manager", value: "fileManager" },
  { title: "Diligence module", value: "diligence" },
  { title: "PowerReg", value: "powerReg" },
  { title: "Pre-made agents", value: "agents" },
  { title: "Executive dashboard", value: "executive" },
];

/**
 * Platform features: a short overview card for every module, then each module
 * explained in turn (a chapter with points, tags and an illustrative preview
 * rendered in code). The overview cards come from the chapters, plus optional
 * extra cards (a new module covered elsewhere, or one on the roadmap).
 */
export const featureTourSection = defineType({
  name: "featureTourSection",
  title: "Platform features (tour)",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({
      name: "previewBadge",
      title: "Preview badge",
      type: "string",
      description: "Shown on every product preview, e.g. Illustrative data.",
    }),
    defineField({
      name: "moreLabel",
      title: "Overview card link label",
      type: "string",
      description: "Shown on each overview card, e.g. How it works.",
    }),
    defineField({
      name: "features",
      title: "Features (chapters)",
      type: "array",
      validation: (rule) => rule.max(8),
      of: [
        defineArrayMember({
          type: "object",
          name: "featureTourItem",
          fields: [
            defineField({
              name: "navLabel",
              title: "Short name",
              type: "string",
              description: "Used in the chapter bar and the overview card, e.g. Tracker.",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "category", title: "Category", type: "string", description: "e.g. Obligation tracking." }),
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "summary", title: "Overview summary", type: "text", rows: 2, description: "One or two lines for the overview card." }),
            defineField({ name: "body", title: "Body", type: "text", rows: 4 }),
            defineField({
              name: "points",
              title: "Points",
              type: "array",
              validation: (rule) => rule.max(5),
              of: [
                defineArrayMember({
                  type: "object",
                  name: "featureTourPoint",
                  fields: [
                    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
                    defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
                  ],
                  preview: { select: { title: "title", subtitle: "text" } },
                }),
              ],
            }),
            defineField({
              name: "tags",
              title: "Tags",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
              validation: (rule) => rule.max(4),
            }),
            defineField({
              name: "preview",
              title: "Preview",
              type: "string",
              options: { list: FEATURE_PREVIEWS },
              description: "Which illustrative product view to show beside the text.",
            }),
            ctaField("link", "Link"),
          ],
          preview: { select: { title: "title", subtitle: "category" } },
        }),
      ],
    }),
    defineField({
      name: "extras",
      title: "Extra overview cards",
      type: "array",
      description: "Cards in the overview without a chapter: a new module shown elsewhere, or one on the roadmap.",
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "featureTourExtra",
          fields: [
            defineField({
              name: "tone",
              title: "Kind",
              type: "string",
              options: { list: [{ title: "New", value: "new" }, { title: "On the roadmap", value: "roadmap" }], layout: "radio" },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: { list: [{ title: "Risk matrix", value: "riskMatrix" }, { title: "Amendments", value: "amendments" }] },
            }),
            defineField({ name: "badge", title: "Badge", type: "string", description: "e.g. New, On the roadmap." }),
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "summary", title: "Summary", type: "text", rows: 2 }),
            defineField({
              name: "tags",
              title: "Tags",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
              validation: (rule) => rule.max(4),
            }),
            ctaField("link", "Link"),
          ],
          preview: { select: { title: "title", subtitle: "badge" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "Platform features", subtitle: "Platform features (tour)" }),
  },
});
