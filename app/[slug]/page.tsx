import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { SectionRenderer } from "@/components/sections/section-renderer";
import { HOME_PAGE_SLUG } from "@/constants/home-page";
import { isSanityConfigured } from "@/lib/sanity/client";
import { getPageBySlug, getPageSlugs } from "@/lib/sanity/pages";
import { getSettings } from "@/lib/sanity/settings";
import { buildPageMetadata } from "@/lib/seo/build-page-metadata";
import { getSiteUrl } from "@/lib/seo/site-url";
import { BRAND_NAME, brandName } from "@/lib/utils/brand";
import { bookingUrl } from "@/lib/utils/site-links";

export const revalidate = 60;

/** Only CMS slugs of the form `about`, `free-audit` (one segment, no leading slash). */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  if (!isSanityConfigured()) return [];
  const slugs = await getPageSlugs();
  return slugs.filter((slug) => slug !== HOME_PAGE_SLUG && SLUG.test(slug)).map((slug) => ({ slug }));
}

async function loadPage(slug: string) {
  if (!SLUG.test(slug) || !isSanityConfigured()) return null;
  return getPageBySlug(slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [page, settings] = await Promise.all([loadPage(slug), getSettings()]);
  if (!page) return {};
  return buildPageMetadata(page, {
    siteUrl: getSiteUrl(settings?.siteUrl),
    siteName: brandName(settings?.title) ?? BRAND_NAME,
  });
}

/** Any other CMS page (About, Resources, Compare, Free audit…), rendered section by section. */
export default async function CmsPage({ params }: PageProps) {
  const { slug } = await params;
  if (slug === HOME_PAGE_SLUG) permanentRedirect("/");

  const [page, settings] = await Promise.all([loadPage(slug), getSettings()]);
  if (!page?.sections?.length) notFound();

  return (
    <main>
      <SectionRenderer
        sections={page.sections}
        siteCta={{ label: settings?.headerCtaLabel ?? "Book a demo", url: bookingUrl(settings?.headerCtaUrl) }}
      />
    </main>
  );
}
