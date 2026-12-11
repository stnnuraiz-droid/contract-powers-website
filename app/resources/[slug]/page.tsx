import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SectionRenderer } from "@/components/sections/section-renderer";
import { isSanityConfigured } from "@/lib/sanity/client";
import { getPageBySlug, getPageSlugs } from "@/lib/sanity/pages";
import { getSettings } from "@/lib/sanity/settings";
import { buildPageMetadata } from "@/lib/seo/build-page-metadata";
import { getSiteUrl } from "@/lib/seo/site-url";
import { BRAND_NAME, brandName } from "@/lib/utils/brand";
import { bookingUrl } from "@/lib/utils/site-links";

export const revalidate = 60;

/** Article pages are CMS pages whose slug is `resources/<name>` (2026-12-11). */
const PREFIX = "resources/";
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  if (!isSanityConfigured()) return [];
  const slugs = await getPageSlugs();
  return slugs
    .filter((slug) => slug.startsWith(PREFIX) && NAME.test(slug.slice(PREFIX.length)))
    .map((slug) => ({ slug: slug.slice(PREFIX.length) }));
}

async function loadArticle(name: string) {
  if (!NAME.test(name) || !isSanityConfigured()) return null;
  return getPageBySlug(`${PREFIX}${name}`);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [page, settings] = await Promise.all([loadArticle(slug), getSettings()]);
  if (!page) return {};
  return buildPageMetadata(page, {
    siteUrl: getSiteUrl(settings?.siteUrl),
    siteName: brandName(settings?.title) ?? BRAND_NAME,
  });
}

/** An article (/resources/isotrol, /resources/metadata), rendered section by section. */
export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const [page, settings] = await Promise.all([loadArticle(slug), getSettings()]);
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
