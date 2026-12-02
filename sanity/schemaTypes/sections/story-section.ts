import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/** Founder story: narrative, founder card, a short timeline and proof stats. */
export const storySection = defineType({
  name: "storySection",
  title: "Our story",
  type: "object",
  groups: [
    { name: "story", title: "Story", default: true },
    { name: "founder", title: "Founder" },
    { name: "timeline", title: "Timeline & stats" },
  ],
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string", group: "story" }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, group: "story", validation: (rule) => rule.required() }),
    defineField({
      name: "paragraphs",
      title: "Paragraphs",
      type: "array",
      group: "story",
      of: [defineArrayMember({ type: "text", rows: 3 })],
      validation: (rule) => rule.max(4),
    }),
    defineField({ name: "quote", title: "Pull quote", type: "string", group: "story" }),
    defineField({ name: "founderName", title: "Name", type: "string", group: "founder" }),
    defineField({ name: "founderRole", title: "Role", type: "string", group: "founder" }),
    defineField({ name: "founderFormerly", title: "Background line", type: "string", group: "founder" }),
    defineField({ name: "founderInitials", title: "Initials", type: "string", group: "founder", validation: (rule) => rule.max(3) }),
    { ...ctaField("founderLink", "Profile link"), group: "founder" },
    defineField({
      name: "timeline",
      title: "Timeline",
      type: "array",
      group: "timeline",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "storyMilestone",
          fields: [
            defineField({ name: "period", title: "Period", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "period" } },
        }),
      ],
    }),
    defineField({
      name: "stats",
      title: "Stats",
      type: "array",
      group: "timeline",
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "storyStat",
          fields: [
            defineField({ name: "value", title: "Value", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Our story", subtitle: title ?? "" };
    },
  },
});
