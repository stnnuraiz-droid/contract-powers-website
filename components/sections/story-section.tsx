import { CountUp } from "@/components/ui/count-up";
import { ArrowIcon, QuoteMarkIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { keepUnits } from "@/lib/utils/keep-together";
import type { StorySection } from "@/types/sections";

interface StorySectionProps {
  section: StorySection;
  number?: number;
}

/**
 * Our story: the founder's narrative and card beside a short timeline, then
 * the proof numbers. Sits in a sheet; a values section placed right after it
 * continues the same sheet (layout CSS joins them).
 */
export function StorySectionComponent({ section, number }: StorySectionProps) {
  const paragraphs = (section.paragraphs ?? []).filter(Boolean);
  const timeline = (section.timeline ?? []).filter((m) => m.title);
  const stats = (section.stats ?? []).filter((s) => s.value);
  const link = section.founderLink;

  return (
    <section id="story" aria-labelledby="story-heading" className="spine st sheet section-y">
      <div className="container-x">
        <div className="st-grid">
          <div className="st-main" data-reveal>
            <SectionLabel number={number} text={section.eyebrow} />
            {section.heading ? (
              <h2 id="story-heading" className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]">
                {keepUnits(section.heading)}
              </h2>
            ) : null}
            {section.quote ? (
              <blockquote className="st-quote">
                <QuoteMarkIcon className="st-quote-mark" />
                <p>{section.quote}</p>
              </blockquote>
            ) : null}
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="t-body st-para">
                {keepUnits(paragraph)}
              </p>
            ))}
            {section.founderName ? (
              <div className="st-founder">
                <span aria-hidden="true" className="st-avatar">
                  {section.founderInitials}
                </span>
                <span className="st-founder-text">
                  <b>{section.founderName}</b>
                  {section.founderRole ? <span>{section.founderRole}</span> : null}
                  {section.founderFormerly ? <span className="st-formerly">{section.founderFormerly}</span> : null}
                </span>
                {link?.label && link.url ? (
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="link-arrow st-founder-link">
                    <span>{link.label}</span>
                    <ArrowIcon />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          {timeline.length > 0 ? (
            <ol className="st-timeline" role="list">
              {timeline.map((milestone) => (
                <li key={milestone._key} className="st-milestone" data-reveal>
                  <span className="st-period">{milestone.period}</span>
                  <h3 className="t-title-m st-m-title">{keepUnits(milestone.title ?? "")}</h3>
                  {milestone.description ? <p className="t-body-s st-m-desc">{milestone.description}</p> : null}
                </li>
              ))}
            </ol>
          ) : null}
        </div>

        {stats.length > 0 ? (
          <dl className="st-stats" data-reveal>
            {stats.map((stat) => (
              <div key={stat._key} className="st-stat">
                <dt className="st-stat-label">{stat.label}</dt>
                <dd className="st-stat-value">
                  <CountUp value={stat.value ?? ""} />
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
