import type { MetadataRoute } from "next";

import { HOME_PAGE_SLUG } from "@/constants/home-page";
import { getSitemapPages } from "@/lib/sanity/pages";
import { getSettings } from "@/lib/sanity/settings";
import { getPageCanonicalUrl, getSiteUrl } from "@/lib/seo/site-url";

/**
 * ISR: regenerated at most hourly, and immediately on publish — the Sanity
 * webhook calls revalidatePath("/sitemap.xml") (lib/sanity/resolve-revalidate-plan.ts).
 * (A per-request render via connection() would make every crawler hit query
 * Sanity live: fetches after a request-time API are not cached.)
 */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getSettings();
  const siteUrl = getSiteUrl(settings?.siteUrl);
  if (!siteUrl) return [];

  const pages = await getSitemapPages();
  return pages.map((page) => ({
    url: getPageCanonicalUrl(siteUrl, page.slug, HOME_PAGE_SLUG),
    lastModified: page.lastModified,
    changeFrequency: "weekly",
    priority: page.slug === HOME_PAGE_SLUG ? 1 : 0.7,
  }));
}
