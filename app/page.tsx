/*
 * Homepage. Will render the CMS page (slug from constants/home-page.ts)
 * through the section renderer once schemas and sections land.
 */
export default function HomePage() {
  return (
    <main className="section-padding mx-auto max-w-[var(--site-max-width)] px-[var(--site-gutter)]">
      <p className="text-sm uppercase tracking-widest text-[var(--color-foreground-muted)]">
        Contract Power
      </p>
      <h1 className="mt-4 text-4xl font-bold">
        Foundation scaffold — sections arrive with the page-builder milestone.
      </h1>
    </main>
  );
}
