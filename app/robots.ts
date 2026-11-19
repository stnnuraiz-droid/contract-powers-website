import type { MetadataRoute } from "next";

import { getSettings } from "@/lib/sanity/settings";
import { getSiteUrl, isIndexableDeployment } from "@/lib/seo/site-url";

export const revalidate = 3600;

/** Production allows crawling (except the API); previews and local builds block everything. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!isIndexableDeployment()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const settings = await getSettings();
  const siteUrl = getSiteUrl(settings?.siteUrl);

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl } : {}),
  };
}
