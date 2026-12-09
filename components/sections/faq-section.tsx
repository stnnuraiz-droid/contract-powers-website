import { TextLink } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { serializeJsonLd } from "@/lib/seo/serialize-json-ld";
import type { FaqSection } from "@/types/sections";

import { FaqAccordion } from "./faq-accordion";

interface FaqSectionProps {
  section: FaqSection;
  number?: number;
}

/**
 * §08 FAQ (design-spec §5.11): a sticky intro column beside an exclusive
 * accordion, plus FAQPage JSON-LD built from the same CMS content.
 */
export function FaqSectionComponent({ section, number }: FaqSectionProps) {
  // "questions" holds the old site's FAQ (new site only); the live site's "items" are the fallback.
  const source = section.questions?.length ? section.questions : section.items;
  const items = (source ?? []).filter((item) => item.question && item.answer);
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
    <section id="faq" aria-labelledby="faq-heading" className="spine faq section-y">
      <div className="container-x">
        <div className="faq-grid grid-12">
          <div className="faq-aside">
            <SectionLabel number={number} text={section.eyebrow} />
            {section.heading ? (
              <h2 id="faq-heading" className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]">
                {section.heading}
              </h2>
            ) : null}
            {section.intro ? <p className="t-body mt-[20px] max-w-[360px] text-[var(--text-2)]">{section.intro}</p> : null}
            <TextLink href="#demo" className="mt-[32px]">
              Still deciding? Talk to us
            </TextLink>
          </div>
          {items.length > 0 ? <FaqAccordion items={items} /> : null}
        </div>
      </div>
      {items.length > 0 ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} /> : null}
    </section>
  );
}
