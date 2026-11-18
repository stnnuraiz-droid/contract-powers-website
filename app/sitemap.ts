import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { HOME_PAGE_SLUG } from "@/constants/home-page";
import { getSitemapPages } from "@/lib/sanity/pages";
import { getSettings } from "@/lib/sanity/settings";
import { getPageCanonicalUrl, getSiteUrl } from "@/lib/seo/site-url";

/** Sanity data is cached for an hour; the webhook's revalidateTag refreshes it on publish. */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Rendered per request (data stays cached) so a published page appears without a redeploy.
  await connection();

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
