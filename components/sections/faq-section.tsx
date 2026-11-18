import { Eyebrow } from "@/components/ui/eyebrow";
import { serializeJsonLd } from "@/lib/seo/serialize-json-ld";
import type { FaqSection } from "@/types/sections";

import { FaqAccordion } from "./faq-accordion";

interface FaqSectionProps {
  section: FaqSection;
}

/**
 * 10 / Frequently asked questions (Figma 82:898): intro column beside the
 * accordion, plus FAQPage JSON-LD built from the same CMS content.
 */
export function FaqSectionComponent({ section }: FaqSectionProps) {
  const items = (section.items ?? []).filter((item) => item.question && item.answer);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id="faq" className="bg-[var(--color-surface)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[40px] px-[var(--site-gutter)] py-[72px] lg:flex-row lg:items-start lg:gap-[64px] lg:py-[80px]">
        <div className="flex flex-col gap-[var(--space-6)] lg:w-[304px] lg:shrink-0">
          {section.eyebrow ? <Eyebrow>{section.eyebrow}</Eyebrow> : null}
          {section.heading ? (
            <h2 className="text-display-ml whitespace-pre-line text-[var(--color-foreground)]">{section.heading}</h2>
          ) : null}
          {section.intro ? (
            <p className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]">
              {section.intro}
            </p>
          ) : null}
        </div>
        {items.length > 0 ? <FaqAccordion items={items} /> : null}
      </div>
      {items.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
      ) : null}
    </section>
  );
}
