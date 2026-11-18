import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * 05 / Video overview (Figma 105:261): dimmed poster photograph with a
 * display heading and a play control, over a solid strip of three
 * workflow steps. The play control opens the video in a dialog; without
 * a video URL it is shown as a static visual.
 */
export const videoOverviewSection = defineType({
  name: "videoOverviewSection",
  title: "Video overview",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "text",
      rows: 3,
      description: "Displayed uppercase. Line breaks are kept as written.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "videoUrl",
      title: "Video URL",
      type: "url",
      description: "YouTube, Vimeo or a direct .mp4 link. Leave empty until the video is ready.",
    }),
    defineField({ name: "playLabel", title: "Play label", type: "string" }),
    defineField({ name: "playCaption", title: "Play caption", type: "string" }),
    defineField({
      name: "posterImage",
      title: "Poster photograph",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "steps",
      title: "Workflow steps",
      type: "array",
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: "object",
          name: "workflowStep",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", description: "e.g. 01 / UPLOAD" }),
            defineField({ name: "description", title: "Description", type: "string" }),
          ],
          preview: { select: { title: "label", subtitle: "description" } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }) {
      return { title: "Video overview", subtitle: title ?? "" };
    },
  },
});
