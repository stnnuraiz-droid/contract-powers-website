/** JSON for a <script type="application/ld+json">, with `<` escaped so CMS text can't close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
