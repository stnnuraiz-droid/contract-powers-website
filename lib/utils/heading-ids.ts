import { toPlainText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";

/** A heading's anchor: its words in kebab case, without its number ("1. Our Services" → "our-services"). */
export function slugify(text: string): string {
  return text
    .replace(/^\s*\d+(\.\d+)*\.?\s+/, "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

interface BodyItem {
  _type: string;
  _key?: string;
}

const isHeading = (item: BodyItem): item is PortableTextBlock =>
  item._type === "block" && ((item as PortableTextBlock).style === "h2" || (item as PortableTextBlock).style === "h3");

/**
 * Anchors for the headings of a legal text, by block `_key`, de-duplicated in order ("-2", "-3").
 * The legal pages' in-text links (#what-information-do-we-collect) were written with this same rule
 * when the old pages were copied (scripts/content/page-legal.ts), so keep it stable.
 */
export function headingIds(body: readonly BodyItem[]): Map<string, string> {
  const ids = new Map<string, string>();
  const seen = new Map<string, number>();
  for (const item of body) {
    if (!item._key || !isHeading(item)) continue;
    const base = slugify(toPlainText(item)) || "section";
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    ids.set(item._key, count === 1 ? base : `${base}-${count}`);
  }
  return ids;
}
