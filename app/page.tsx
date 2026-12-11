import type { Metadata } from "next";

import { SectionRenderer } from "@/components/sections/section-renderer";
import { isSanityConfigured } from "@/lib/sanity/client";
import { urlFor } from "@/lib/sanity/image";
import { getHomePage } from "@/lib/sanity/pages";
import { getSettings } from "@/lib/sanity/settings";
import { buildPageMetadata } from "@/lib/seo/build-page-metadata";
import { serializeJsonLd } from "@/lib/seo/serialize-json-ld";
import { getSiteUrl } from "@/lib/seo/site-url";
import { BRAND_NAME, brandName } from "@/lib/utils/brand";
import { bookingUrl } from "@/lib/utils/site-links";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([
    isSanityConfigured() ? getHomePage() : null,
    getSettings(),
  ]);
  if (!page) return {};
  return buildPageMetadata(page, {
    siteUrl: getSiteUrl(settings?.siteUrl),
    siteName: brandName(settings?.title) ?? BRAND_NAME,
  });
}

/** The homepage: the CMS page with the `home` slug, rendered section by section. */
export default async function HomePage() {
  const [page, settings] = await Promise.all([
    isSanityConfigured() ? getHomePage() : null,
    getSettings(),
  ]);

  if (!page?.sections?.length) {
    return (
      <main className="container-x section-y flex min-h-[60vh] flex-col justify-center gap-[16px] pt-[calc(var(--header-h)+64px)]">
        <p className="t-label text-[var(--current)]">{BRAND_NAME}</p>
        <h1 className="t-display-l text-[var(--text-1)]">Content not seeded yet.</h1>
        <p className="t-body max-w-[480px] text-[var(--text-2)]">
          {isSanityConfigured()
            ? "The Sanity dataset has no published home page. Run `npm run seed:home` (needs SANITY_API_WRITE_TOKEN in .env.local) or publish a page with the `home` slug in the Studio."
            : "Sanity is not configured. Copy .env.example to .env.local and set the project id."}
        </p>
      </main>
    );
  }

  const siteUrl = getSiteUrl(settings?.siteUrl);
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brandName(settings?.title) ?? BRAND_NAME,
    description: settings?.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(settings?.logo?.asset ? { logo: urlFor(settings.logo).width(512).url() } : {}),
  };

  return (
    <main>
      <SectionRenderer
        sections={page.sections}
        reorder
        siteCta={{ label: settings?.headerCtaLabel ?? "Book a demo", url: bookingUrl(settings?.headerCtaUrl) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(organization) }} />
    </main>
  );
}
