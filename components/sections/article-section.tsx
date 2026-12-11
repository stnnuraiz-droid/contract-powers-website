import { TextLink } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import type { ArticleSection } from "@/types/legal";

import { LegalText } from "./legal-text";

interface ArticleSectionProps {
  section: ArticleSection;
}

/**
 * An article page (/resources/isotrol, /resources/metadata; 2026-12-11): category, title and date,
 * then the text in the same reading column as the legal pages, and a link back to all articles.
 */
export function ArticleSectionComponent({ section }: ArticleSectionProps) {
  const { category, date, heading, body, backLink } = section;
  return (
    <section className="legal article">
      <div className="container-x">
        <header className="legal-head">
          {category ? <SectionLabel text={category} /> : null}
          {heading ? <h1 className="t-display-m legal-title text-[var(--text-1)]">{heading}</h1> : null}
          {date ? <p className="t-body-s legal-updated">{date}</p> : null}
        </header>
        {body?.length ? <LegalText body={body} /> : null}
        {backLink?.label && backLink.url ? (
          <p className="article-back">
            <TextLink href={backLink.url}>{backLink.label}</TextLink>
          </p>
        ) : null}
      </div>
    </section>
  );
}
