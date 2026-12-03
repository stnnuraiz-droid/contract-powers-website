import { defineArrayMember, defineField, defineType } from "sanity";

import { ctaField } from "../shared/cta-field";

/** Icon keys for the tool cards; the SVGs live in the codebase (assets/icons). */
export const PLATFORM_TOOL_ICONS = [
  { title: "File Manager (folder)", value: "fileManager" },
  { title: "Due Diligence (document search)", value: "dueDiligence" },
  { title: "PowerReg (trend line)", value: "powerReg" },
  { title: "Pre-Made Agents (bot)", value: "agents" },
  { title: "Risk Matrix (shield)", value: "riskMatrix" },
];

/**
 * 04 / Focused dashboard crop (Figma 128:261): message column (eyebrow,
 * heading, body, bullets, text link) beside a framed product screenshot,
 * then a row of supporting tool cards.
 */
export const platformSection = defineType({
  name: "platformSection",
  title: "Platform + dashboard",
  type: "object",
  groups: [
    { name: "message", title: "Message", default: true },
    { name: "preview", title: "Dashboard preview" },
    { name: "tools", title: "Tool cards (current site)" },
  ],
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string", group: "message" }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 2,
      group: "message",
      description: "Displayed uppercase. Line breaks are kept as written.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "body", title: "Body", type: "text", rows: 3, group: "message" }),
    defineField({
      name: "bullets",
      title: "Bullet points",
      type: "array",
      group: "message",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.max(4),
    }),
    { ...ctaField("link", "Text link"), group: "message" },
    defineField({
      name: "previewLabel",
      title: "Frame label",
      type: "string",
      group: "preview",
      description: "Top-left of the frame (e.g. CONTRACT POWER / EXECUTIVE COMPLIANCE).",
    }),
    defineField({
      name: "previewBadge",
      title: "Frame badge",
      type: "string",
      group: "preview",
      description: "Top-right of the frame (e.g. REAL DASHBOARD).",
    }),
    defineField({
      name: "dashboardImage",
      title: "Dashboard screenshot",
      type: "image",
      group: "preview",
      description: "Wide product screenshot; the frame shows its left part.",
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "toolsHeading",
      title: "Tools heading",
      type: "string",
      group: "tools",
      description: "Current site only. The redesign lists the modules in the Platform features section.",
    }),
    defineField({
      name: "tools",
      title: "Tool cards",
      type: "array",
      group: "tools",
      validation: (rule) => rule.max(5),
      of: [
        defineArrayMember({
          type: "object",
          name: "platformTool",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Description", type: "string" }),
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: { list: PLATFORM_TOOL_ICONS, layout: "dropdown" },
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
      return { title: "Platform + dashboard", subtitle: title ?? "" };
    },
  },
});
