import { defineArrayMember, defineField, defineType } from "sanity";

/** Company principles. Placed right after "Our story", it joins the story's panel. */
export const valuesSection = defineType({
  name: "valuesSection",
  title: "Values",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({
      name: "values",
      title: "Values",
      type: "array",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "valueItem",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              description: "Shown in place of the card number. Leave empty to number the cards (steps).",
              options: {
                list: [
                  { title: "Target (industry depth)", value: "target" },
                  { title: "Lock (data privacy)", value: "lock" },
                  { title: "Lightning bolt (speed)", value: "bolt" },
                  { title: "Handshake (support the team)", value: "handshake" },
                ],
              },
            }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Values", subtitle: title ?? "" };
    },
  },
});
