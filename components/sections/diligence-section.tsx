import { TextLink } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import type { DiligenceSection } from "@/types/sections";

import { DiligenceRegister } from "./diligence-register";

interface DiligenceSectionProps {
  section: DiligenceSection;
  number?: number;
}

/**
 * Due Diligence Risk Matrix: intro + ratings beside an illustrative risk
 * register, then the reasons it works and a four-step "how it works".
 */
export function DiligenceSectionComponent({ section, number }: DiligenceSectionProps) {
  const ratings = (section.ratings ?? []).filter((r) => r.label);
  const points = (section.points ?? []).filter((p) => p.title);
  const steps = (section.steps ?? []).filter((s) => s.text);

  return (
    <section id="diligence" aria-labelledby="diligence-heading" className="spine dg sheet section-y">
      <div className="container-x">
        <div className="dg-head" data-reveal>
          <div className="dg-label-row">
            <SectionLabel number={number} text={section.eyebrow} />
            {section.badge ? <span className="dg-badge">{section.badge}</span> : null}
          </div>
          {section.heading ? (
            <h2 id="diligence-heading" className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]">
              {section.heading}
            </h2>
          ) : null}
        </div>
        <div className="dg-top">
          <div className="dg-copy" data-reveal>
            {section.intro ? <p className="t-lead text-[var(--text-2)]">{section.intro}</p> : null}
            {ratings.length > 0 ? (
              <ul className="dg-ratings" role="list">
                {ratings.map((rating) => (
                  <li key={rating._key} className="dg-rating">
                    <span aria-hidden="true" className={cn("dg-dot", `dg-dot-${rating.tone ?? "green"}`)} />
                    <span>
                      <b>{rating.label}</b>
                      {rating.description ? <span> {rating.description}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="dg-visual" data-reveal>
            <DiligenceRegister />
          </div>
        </div>

        {points.length > 0 ? (
          <ol className="dg-points" role="list">
            {points.map((point, index) => (
              <li key={point._key} className="dg-point" data-reveal>
                <span aria-hidden="true" className="num-badge num-badge-soft">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="t-title-m dg-point-title">{point.title}</h3>
                {point.description ? <p className="t-body-s dg-point-desc">{point.description}</p> : null}
              </li>
            ))}
          </ol>
        ) : null}

        {steps.length > 0 ? (
          <div className="dg-how" data-reveal>
            {section.stepsHeading ? <h3 className="t-title-m dg-how-title">{section.stepsHeading}</h3> : null}
            <ol className="dg-steps" role="list">
              {steps.map((step, index) => (
                <li key={step._key} className="dg-step">
                  <span aria-hidden="true" className="num-badge">
                    {index + 1}
                  </span>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
            {section.cta?.label && section.cta.url ? (
              <TextLink href={section.cta.url} className="dg-cta">
                {section.cta.label}
              </TextLink>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
