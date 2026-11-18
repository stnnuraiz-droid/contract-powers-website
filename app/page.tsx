import type { Metadata } from "next";

import { SectionRenderer } from "@/components/sections/section-renderer";
import { isSanityConfigured } from "@/lib/sanity/client";
import { urlFor } from "@/lib/sanity/image";
import { getHomePage } from "@/lib/sanity/pages";
import { getSettings } from "@/lib/sanity/settings";
import { buildPageMetadata } from "@/lib/seo/build-page-metadata";
import { serializeJsonLd } from "@/lib/seo/serialize-json-ld";
import { getSiteUrl } from "@/lib/seo/site-url";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings] = await Promise.all([
    isSanityConfigured() ? getHomePage() : null,
    getSettings(),
  ]);
  if (!page) return {};
  return buildPageMetadata(page, {
    siteUrl: getSiteUrl(settings?.siteUrl),
    siteName: settings?.title ?? "Contract Power",
  });
}

/** The homepage: the CMS page with the `home` slug, rendered section by section. */
export default async function HomePage() {
  const [page, settings] = await Promise.all([
    isSanityConfigured() ? getHomePage() : null,
    getSettings(),
  ]);

  if (!page || page.sections.length === 0) {
    return (
      <main className="section-padding-lg mx-auto flex min-h-[60vh] w-full max-w-[var(--site-max-width)] flex-col justify-center gap-[var(--space-4)] px-[var(--site-gutter)]">
        <p className="text-eyebrow text-[var(--color-accent)]">Contract Power</p>
        <h1 className="text-display-lg text-[var(--color-foreground)]">Content not seeded yet.</h1>
        <p className="max-w-[480px] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]">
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
    name: settings?.title ?? "Contract Power",
    description: settings?.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(settings?.logo?.asset ? { logo: urlFor(settings.logo).width(512).url() } : {}),
  };

  return (
    <main>
      <SectionRenderer sections={page.sections} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(organization) }} />
    </main>
  );
}
