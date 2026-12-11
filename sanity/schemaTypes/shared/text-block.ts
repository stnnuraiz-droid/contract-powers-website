import { defineArrayMember, defineField } from "sanity";

import { safeLink } from "./link-validation";

/**
 * The rich text block of the document-like sections (legal text, articles): paragraphs, headings,
 * lists, bold / italic / underline and safe links. Articles add a pull quote.
 */
export function textBlock({ quote = false }: { quote?: boolean } = {}) {
  return defineArrayMember({
    type: "block",
    styles: [
      { title: "Paragraph", value: "normal" },
      { title: "Heading", value: "h2" },
      { title: "Subheading", value: "h3" },
      ...(quote ? [{ title: "Quote", value: "blockquote" }] : []),
    ],
    lists: [
      { title: "Bullets", value: "bullet" },
      { title: "Numbers", value: "number" },
    ],
    marks: {
      decorators: [
        { title: "Bold", value: "strong" },
        { title: "Italic", value: "em" },
        { title: "Underline", value: "underline" },
      ],
      annotations: [
        defineArrayMember({
          name: "link",
          title: "Link",
          type: "object",
          fields: [
            defineField({
              name: "href",
              title: "URL",
              type: "string",
              description: "A page (/terms-of-use), a heading on this page (#our-services), https://, mailto: or tel:.",
              validation: (rule) => safeLink(rule),
            }),
          ],
        }),
      ],
    },
  });
}
