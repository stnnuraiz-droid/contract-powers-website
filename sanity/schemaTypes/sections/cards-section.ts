import { defineArrayMember, defineField, defineType } from "sanity";

/** Profile cards: a badge, title, key facts, a paragraph and labelled notes (e.g. vendor profiles). */
export const cardsSection = defineType({
  name: "cardsSection",
  title: "Profile cards",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({
      name: "cards",
      title: "Cards",
      type: "array",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "profileCard",
          fields: [
            defineField({ name: "badge", title: "Badge", type: "string" }),
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "highlight", title: "Highlight this card", type: "boolean" }),
            defineField({
              name: "facts",
              title: "Key facts",
              type: "array",
              validation: (rule) => rule.max(6),
              of: [
                defineArrayMember({
                  type: "object",
                  name: "profileFact",
                  fields: [
                    defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
                    defineField({ name: "value", title: "Value", type: "string", validation: (rule) => rule.required() }),
                  ],
                  preview: { select: { title: "value", subtitle: "label" } },
                }),
              ],
            }),
            defineField({ name: "body", title: "Paragraph", type: "text", rows: 4 }),
            defineField({
              name: "notes",
              title: "Labelled notes",
              type: "array",
              validation: (rule) => rule.max(4),
              of: [
                defineArrayMember({
                  type: "object",
                  name: "profileNote",
                  fields: [
                    defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
                    defineField({ name: "text", title: "Text", type: "text", rows: 2, validation: (rule) => rule.required() }),
                  ],
                  preview: { select: { title: "label", subtitle: "text" } },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title", subtitle: "badge" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Profile cards", subtitle: title ?? "" };
    },
  },
});
