import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Feature-by-plan table, shown as a disclosure directly under the pricing
 * plans. A cell value of "yes" or "no" renders as a mark; anything else
 * (e.g. 210, Unlimited) renders as text.
 */
export const planComparisonSection = defineType({
  name: "planComparisonSection",
  title: "Plan comparison table",
  type: "object",
  fields: [
    defineField({ name: "heading", title: "Toggle label", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "plans",
      title: "Plan columns",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: "groups",
      title: "Groups",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "planComparisonGroup",
          fields: [
            defineField({ name: "title", title: "Group title", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "rows",
              title: "Rows",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "planComparisonRow",
                  fields: [
                    defineField({ name: "feature", title: "Feature", type: "string", validation: (rule) => rule.required() }),
                    defineField({
                      name: "values",
                      title: "Values (one per plan column)",
                      type: "array",
                      of: [defineArrayMember({ type: "string" })],
                      description: 'Use "yes" or "no" for a mark, or short text such as 210 or Unlimited.',
                    }),
                  ],
                  preview: { select: { title: "feature" } },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Plan comparison", subtitle: title ?? "" };
    },
  },
});
