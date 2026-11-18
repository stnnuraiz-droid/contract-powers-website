import { SectionRenderer } from "@/components/sections/section-renderer";
import { isSanityConfigured } from "@/lib/sanity/client";
import { getHomePage } from "@/lib/sanity/pages";

export const revalidate = 60;

/** The homepage: the CMS page with the `home` slug, rendered section by section. */
export default async function HomePage() {
  const page = isSanityConfigured() ? await getHomePage() : null;

  if (!page || page.sections.length === 0) {
    return (
      <main className="section-padding-lg mx-auto flex min-h-[60vh] w-full max-w-[var(--site-max-width)] flex-col justify-center gap-[var(--space-4)] px-[var(--site-gutter)]">
        <p className="text-eyebrow text-[var(--color-accent)]">Contract Power</p>
        <h1 className="text-display-lg text-[var(--color-foreground)]">
          Content not seeded yet.
        </h1>
        <p className="max-w-[480px] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]">
          {isSanityConfigured()
            ? "The Sanity dataset has no published home page. Run `npm run seed:home` (needs SANITY_API_WRITE_TOKEN in .env.local) or publish a page with the `home` slug in the Studio."
            : "Sanity is not configured. Copy .env.example to .env.local and set the project id."}
        </p>
      </main>
    );
  }

  return (
    <main>
      <SectionRenderer sections={page.sections} />
    </main>
  );
}
