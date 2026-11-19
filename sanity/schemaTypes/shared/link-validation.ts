import type { StringRule } from "sanity";

/**
 * Link fields stored as plain strings accept only safe destinations: a site
 * path (`/privacy`, not protocol-relative `//host`), an on-page `#anchor`,
 * an http(s) URL, `mailto:` or `tel:`. Blocks `javascript:`/`data:` links and
 * typos such as `www.example.com` (which would resolve as a relative path).
 */
const SAFE_LINK = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i;

export const SAFE_LINK_MESSAGE = "Use a path (/privacy), an #anchor, a full https:// link, mailto: or tel:";

export function isSafeLink(value: string | undefined): boolean {
  return !value || SAFE_LINK.test(value.trim());
}

/** Apply to a string link field: `validation: (rule) => safeLink(rule)`. */
export function safeLink(rule: StringRule): StringRule {
  return rule.custom((value) => (isSafeLink(value) ? true : SAFE_LINK_MESSAGE));
}
