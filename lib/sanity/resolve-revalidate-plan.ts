import { HOME_PAGE_SLUG } from "@/constants/home-page";

import { LAYOUT_REVALIDATION_TYPES, SANITY_CACHE_TAGS, type SanityCacheTag } from "./cache-tags";

/** Body projected by the Sanity webhook: `{ _type, "slug": slug.current }`. */
export interface SanityRevalidatePayload {
  _type: string;
  slug?: string;
}

export interface RevalidationPlan {
  tags: SanityCacheTag[];
  paths: string[];
  revalidateLayout: boolean;
}

const KNOWN_TAGS = new Set<string>(Object.values(SANITY_CACHE_TAGS));

function isKnownTag(type: string): type is SanityCacheTag {
  return KNOWN_TAGS.has(type);
}

/** What to invalidate for a published/updated/deleted document. */
export function resolveRevalidationPlan(payload: SanityRevalidatePayload): RevalidationPlan {
  const tags: SanityCacheTag[] = isKnownTag(payload._type) ? [payload._type, "sanity"] : ["sanity"];
  const paths = new Set<string>();

  if (payload._type === "page") {
    const slug = payload.slug?.trim().replace(/^\/+/, "");
    if (!slug || slug === HOME_PAGE_SLUG) paths.add("/");
    if (slug && slug !== HOME_PAGE_SLUG) paths.add(`/${slug}`);
    paths.add("/sitemap.xml");
  }

  return {
    tags,
    paths: [...paths],
    revalidateLayout: LAYOUT_REVALIDATION_TYPES.has(payload._type as SanityCacheTag),
  };
}
