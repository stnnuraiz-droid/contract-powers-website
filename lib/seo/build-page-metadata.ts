import type { Metadata } from "next";

import { HOME_PAGE_SLUG } from "@/constants/home-page";
import { urlFor } from "@/lib/sanity/image";
import { brandName } from "@/lib/utils/brand";
import type { Page } from "@/types/page";
import type { SanityImage } from "@/types/sanity";

import { getPageCanonicalUrl, isIndexableDeployment } from "./site-url";

interface BuildPageMetadataOptions {
  siteUrl?: string;
  siteName?: string;
}

/** Share image: the page's SEO image, else the hero photograph. */
function pickShareImage(page: Page): SanityImage | undefined {
  if (page.seo?.ogImage?.asset) return page.seo.ogImage;
  const hero = (page.sections ?? []).find((section) => section._type === "heroSection");
  return hero?._type === "heroSection" && hero.backgroundImage?.asset ? hero.backgroundImage : undefined;
}

/** Metadata for a CMS page — title, description, canonical, robots, Open Graph, Twitter. */
export function buildPageMetadata(page: Page, options: BuildPageMetadataOptions = {}): Metadata {
  // One-word brand in every title and description (lib/utils/brand.ts).
  const title = brandName(page.seo?.metaTitle ?? page.title);
  const description = brandName(page.seo?.metaDescription);
  const allowIndexing = page.seo?.allowSearchEngineIndexing !== false && isIndexableDeployment();

  const canonical = options.siteUrl
    ? getPageCanonicalUrl(options.siteUrl, page.slug.current, HOME_PAGE_SLUG)
    : undefined;

  const shareImage = pickShareImage(page);
  const shareImageUrl = shareImage ? urlFor(shareImage).width(1200).height(630).fit("crop").url() : undefined;

  return {
    title: { absolute: title },
    description,
    robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      siteName: brandName(options.siteName),
      locale: "en_US",
      ...(shareImageUrl ? { images: [{ url: shareImageUrl, width: 1200, height: 630, alt: shareImage?.alt ?? title }] } : {}),
    },
    twitter: {
      card: shareImageUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(shareImageUrl ? { images: [shareImageUrl] } : {}),
    },
  };
}
