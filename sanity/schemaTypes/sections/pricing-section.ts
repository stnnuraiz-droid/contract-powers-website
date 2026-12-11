import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/**
 * 09 / Annual plan pricing (Figma 82:890): heading, intro, three
 * CP02 / Pricing Cards (one highlighted) and a footnote.
 * Fields marked "(new site)" are read only by the redesign (2026-12-09): the
 * old site's Monthly / Annual switch and its button wording; and (2026-12-10) its pricing line,
 * who each plan is for, the Enterprise extras and the optional add-ons. The live site's query
 * does not read them.
 */
export const pricingSection = defineType({
  name: "pricingSection",
  title: "Pricing",
  type: "object",
  fieldsets: [
    {
      name: "billing",
      title: "Monthly / Annual switch (new site)",
      description: "Shown above the plans when a plan has a monthly price. Annual is selected first.",
      options: { collapsible: true, collapsed: false },
    },
    {
      name: "addOns",
      title: "Optional add-ons (new site)",
      description: "A row under the plans.",
      options: { collapsible: true, collapsed: false },
    },
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 2,
      description: "Displayed uppercase. Line breaks are kept as written.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Intro", type: "string" }),
    defineField({
      name: "lede",
      title: "Intro (new site)",
      type: "text",
      rows: 2,
      description: "The new site shows this instead of the Intro, e.g. No seat fees for view-only users.",
    }),
    defineField({
      name: "plans",
      title: "Plans",
      type: "array",
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "pricingPlan",
          fields: [
            defineField({ name: "name", title: "Plan name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "price", title: "Price", type: "string", description: "As displayed, e.g. $2,200" }),
            defineField({ name: "period", title: "Billing note", type: "string", description: "e.g. per month · billed annually" }),
            defineField({
              name: "limits",
              title: "Limits",
              type: "array",
              description: "First list under the line (contracts, users).",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "features",
              title: "Features",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "audience",
              title: "Who it's for (new site)",
              type: "string",
              description: "One line under the price, e.g. For growing teams managing multi-asset portfolios.",
            }),
            defineField({
              name: "featuresNew",
              title: "Features (new site)",
              type: "array",
              description: "The new site shows these instead of the Features, e.g. SSO / SAML + advanced access controls.",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "moreFeatures",
              title: "More features (new site)",
              type: "array",
              description: "Shown after the Features, on the new site only.",
              of: [defineArrayMember({ type: "string" })],
            }),
            ctaField("cta", "Button"),
            defineField({
              name: "highlighted",
              title: "Highlight this plan",
              type: "boolean",
              initialValue: false,
              description: "Teal border, lighter card and an outlined button (Figma: Base).",
            }),
            defineField({
              name: "monthlyPrice",
              title: "Monthly price (new site)",
              type: "string",
              description: "Shown when the switch is on Monthly, e.g. $625. Leave empty to show the price above in both positions.",
            }),
            defineField({
              name: "monthlyPeriod",
              title: "Monthly billing note (new site)",
              type: "string",
              description: "e.g. per month · cancel anytime",
            }),
            defineField({
              name: "buttonLabel",
              title: "Button label (new site)",
              type: "string",
              description: "The new site shows this instead of the Button label, e.g. Get started. The link stays the Button URL.",
            }),
          ],
          preview: {
            select: { title: "name", subtitle: "price", highlighted: "highlighted" },
            prepare({ title, subtitle, highlighted }) {
              return { title: `${title ?? ""}${highlighted ? " ★" : ""}`, subtitle };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "footnote",
      title: "Footnote",
      type: "string",
      description: "Small line under the cards (trial terms).",
    }),
    defineField({
      name: "addOnsLabel",
      title: "Add-ons label",
      type: "string",
      fieldset: "addOns",
      initialValue: "Optional add-ons",
    }),
    defineField({
      name: "addOns",
      title: "Add-ons",
      type: "array",
      fieldset: "addOns",
      validation: (rule) => rule.max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "pricingAddOn",
          fields: [
            defineField({ name: "title", title: "Name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Description", type: "string" }),
            defineField({ name: "price", title: "Price", type: "string", description: "As displayed, e.g. $49" }),
            defineField({ name: "unit", title: "Unit", type: "string", description: "e.g. per month" }),
          ],
          preview: { select: { title: "title", subtitle: "price" } },
        }),
      ],
    }),
    defineField({ name: "monthlyLabel", title: "Monthly label", type: "string", fieldset: "billing", initialValue: "Monthly" }),
    defineField({ name: "annualLabel", title: "Annual label", type: "string", fieldset: "billing", initialValue: "Annual" }),
    defineField({ name: "saveLabel", title: "Saving badge", type: "string", fieldset: "billing", initialValue: "Save 20%" }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Pricing", subtitle: title ?? "" };
    },
  },
});
