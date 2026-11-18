import { defineField } from "sanity";

/**
 * The slug field every routed document type uses. A leading slash is silently
 * destructive (the lookup compares against the bare slug), so two guards:
 * `slugify` normalises the Generate button, `validation` catches typing and
 * pasting.
 */
export function normalizeSlugInput(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-");
}

interface SlugFieldOptions {
  /** e.g. "" (site root) — used in the description so the editor knows what is prefixed. */
  basePath: string;
  /** e.g. "home" */
  example: string;
}

export function slugField({ basePath, example }: SlugFieldOptions) {
  return defineField({
    name: "slug",
    title: "Slug",
    type: "slug",
    description: `URL path: ${basePath}/${example} — enter only the last part, with no slashes.`,
    options: {
      source: "title",
      maxLength: 96,
      slugify: (input: string) => normalizeSlugInput(input).slice(0, 96),
    },
    validation: (rule) =>
      rule.required().custom((value) => {
        const current = (value as { current?: string } | undefined)?.current;
        if (!current) return true;

        if (current.startsWith("/") || current.endsWith("/")) {
          return `Remove the slash — write "${normalizeSlugInput(current)}", not "${current}". The ${basePath}/ prefix is added for you, and a slash here makes the page 404.`;
        }

        if (current !== normalizeSlugInput(current)) {
          return `Use lowercase letters, numbers and hyphens only — try "${normalizeSlugInput(current)}".`;
        }

        return true;
      }),
  });
}
