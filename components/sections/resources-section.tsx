import { ButtonLink } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import type { ResourcesSection } from "@/types/sections";

interface ResourcesSectionProps {
  section: ResourcesSection;
  number?: number;
}

const isExternal = (url: string) => /^https?:\/\//i.test(url);

/** Resources: article cards (they may live on another site, so external links open a new tab) + LinkedIn. */
export function ResourcesSectionComponent({ section, number }: ResourcesSectionProps) {
  const articles = (section.articles ?? []).filter((a) => a.title && a.url);
  const all = section.allLink;
  const social = section.socialLink;

  return (
    <section id="resources" aria-labelledby="resources-heading" className="spine rs section-y">
      <div className="container-x">
        <div className="rs-head" data-reveal>
          <div>
            <SectionLabel number={number} text={section.eyebrow} />
            {section.heading ? (
              <h2 id="resources-heading" className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]">
                {section.heading}
              </h2>
            ) : null}
          </div>
          <div className="rs-head-side">
            {section.intro ? <p className="t-lead text-[var(--text-2)]">{section.intro}</p> : null}
            {all?.label && all.url ? (
              <ButtonLink href={all.url} variant="secondary" size="sm" external={isExternal(all.url)} className="rs-all">
                {all.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>

        <ul className="rs-grid" role="list">
          {articles.map((article) => (
            <li key={article._key} className="rs-card" data-reveal data-spotlight>
              <a
                href={article.url}
                className="rs-link"
                {...(isExternal(article.url ?? "") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span aria-hidden="true" className="rs-cover">
                  <span className="rs-cover-word">{article.category}</span>
                </span>
                {article.date ? <span className="rs-meta">{article.date}</span> : null}
                <span className="t-title-m rs-title">{article.title}</span>
                {article.summary ? <span className="t-body-s rs-summary">{article.summary}</span> : null}
                <span className="rs-read">
                  Read article <ArrowIcon className="rs-read-arrow" />
                  {isExternal(article.url ?? "") ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </span>
              </a>
            </li>
          ))}
          {section.socialTitle && social?.url ? (
            <li className="rs-card rs-social" data-reveal>
              <span aria-hidden="true" className="rs-in">in</span>
              <span className="t-title-m rs-title">{section.socialTitle}</span>
              {section.socialText ? <span className="t-body-s rs-summary">{section.socialText}</span> : null}
              <ButtonLink href={social.url} size="sm" external className="rs-follow">
                {social.label ?? "Follow"}
                <span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
