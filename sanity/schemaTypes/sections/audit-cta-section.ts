import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/**
 * Free obligation audit offer: a call-to-action band with two buttons and a
 * row of assurances, beside an illustrative sample result rendered in code.
 */
export const auditCtaSection = defineType({
  name: "auditCtaSection",
  title: "Free audit offer (band)",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string", description: "e.g. No commitment required." }),
    defineField({ name: "heading", title: "Heading", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "body", title: "Body", type: "text", rows: 3 }),
    ctaField("primaryCta", "Primary button"),
    ctaField("secondaryCta", "Secondary button"),
    defineField({
      name: "assurances",
      title: "Assurances",
      type: "array",
      description: "Short ticks under the buttons, e.g. SOC 2 Type II.",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.max(5),
    }),
    defineField({
      name: "sampleBadge",
      title: "Sample badge",
      type: "string",
      description: "Label on the illustrative sample result, e.g. Sample, illustrative.",
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title ?? "Free audit offer", subtitle: "Free audit offer (band)" }),
  },
});
