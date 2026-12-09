import { SectionLabel } from "@/components/ui/section-label";
import type { LegalSection } from "@/types/legal";

import { LegalText } from "./legal-text";

interface LegalSectionProps {
  section: LegalSection;
}

/**
 * A legal page (Privacy Policy, Terms of Use; 2026-12-09): the page's h1, its "Last updated" line
 * and the text in a reading column. No photo hero: the page is a document.
 */
export function LegalSectionComponent({ section }: LegalSectionProps) {
  const { eyebrow, heading, updated, body } = section;
  return (
    <section className="legal">
      <div className="container-x">
        <header className="legal-head">
          {eyebrow ? <SectionLabel text={eyebrow} /> : null}
          {heading ? <h1 className="t-display-m legal-title text-[var(--text-1)]">{heading}</h1> : null}
          {updated ? <p className="t-body-s legal-updated">{updated}</p> : null}
        </header>
        {body?.length ? <LegalText body={body} /> : null}
      </div>
    </section>
  );
}
