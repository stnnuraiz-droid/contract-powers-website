import { defineField } from "sanity";

import { safeLink } from "./link-validation";

/** A call-to-action object (label + destination), reused across sections. */
export function ctaField(name: string, title: string) {
  return defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "label", title: "Label", type: "string" }),
      defineField({
        name: "url",
        title: "URL",
        type: "string",
        description:
          "Relative path or #anchor for on-page links (e.g. #pricing), full URL for external.",
        validation: (rule) => safeLink(rule),
      }),
    ],
  });
}
