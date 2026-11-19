const TRAILING_SLASH = /\/+$/;
const LOCAL_HOST = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;

function normalize(raw: string | null | undefined): string | undefined {
  const value = raw?.trim();
  return value ? value.replace(TRAILING_SLASH, "") : undefined;
}

/**
 * Public site origin (no trailing slash), in priority order:
 * CMS Settings → Site URL, then NEXT_PUBLIC_SITE_URL, then Vercel's
 * production domain. On Vercel a localhost value is ignored, so a copied
 * .env.local can never put localhost into canonical URLs, the sitemap or OG.
 */
export function getSiteUrl(settingsSiteUrl?: string | null): string | undefined {
  const onVercel = Boolean(process.env.VERCEL);
  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined;

  const candidates = [settingsSiteUrl, process.env.NEXT_PUBLIC_SITE_URL, vercelProduction];
  for (const candidate of candidates) {
    const url = normalize(candidate);
    if (!url) continue;
    if (onVercel && LOCAL_HOST.test(url)) continue;
    return url;
  }
  return undefined;
}

/** Absolute URL for a page: the home slug maps to the site root. */
export function getPageCanonicalUrl(siteUrl: string, slug: string, homeSlug: string): string {
  const clean = slug.replace(/^\/+|\/+$/g, "");
  return clean === homeSlug || clean === "" ? siteUrl : `${siteUrl}/${clean}`;
}

/** Search engines index only the production deployment, never previews or local builds. */
export function isIndexableDeployment(): boolean {
  if (process.env.VERCEL) return process.env.VERCEL_ENV === "production";
  return process.env.NODE_ENV === "production";
}
