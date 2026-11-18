/** Cache tags used with `sanityFetch` and invalidated by the Sanity webhook. */
export const SANITY_CACHE_TAGS = {
  sanity: "sanity",
  page: "page",
  settings: "settings",
  navigation: "navigation",
  footer: "footer",
} as const;

export type SanityCacheTag = (typeof SANITY_CACHE_TAGS)[keyof typeof SANITY_CACHE_TAGS];

/** Tags for the site settings query (includes referenced navigation and footer). */
export const SETTINGS_CACHE_TAGS: SanityCacheTag[] = [
  SANITY_CACHE_TAGS.settings,
  SANITY_CACHE_TAGS.navigation,
  SANITY_CACHE_TAGS.footer,
  SANITY_CACHE_TAGS.sanity,
];

/** Document types that affect the root layout (header, footer, global metadata). */
export const LAYOUT_REVALIDATION_TYPES = new Set<SanityCacheTag>([
  SANITY_CACHE_TAGS.settings,
  SANITY_CACHE_TAGS.navigation,
  SANITY_CACHE_TAGS.footer,
]);
