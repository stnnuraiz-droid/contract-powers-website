import { ButtonLink } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import type { AuditCtaSection } from "@/types/sections";

interface AuditCtaSectionProps {
  section: AuditCtaSection;
}

const FINDINGS = [
  { title: "30-day notice to cure", clause: "PPA § 14.2", verdict: "Not in your list", tone: "critical" },
  { title: "Annual insurance certificate", clause: "PPA § 18.4", verdict: "Out of date", tone: "high" },
  { title: "Quarterly O&M performance report", clause: "O&M § 6.1", verdict: "Incomplete", tone: "medium" },
] as const;

/**
 * Illustrative audit result (invented numbers, the fictional Westline portfolio).
 * Decorative, hidden from assistive technology; the copy beside it carries the offer.
 */
function AuditSample({ badge }: { badge?: string }) {
  return (
    <div className="fp ac-sample" aria-hidden="true">
      <div className="fp-bar">
        <span className="fp-bar-title">Obligation audit</span>
        <span className="fp-bar-meta">Sunridge Solar + Storage · 9 contracts</span>
        {badge ? <span className="fp-badge">{badge}</span> : null}
      </div>
      <div className="fp-body">
        <div className="ac-score">
          <div>
            <span>In your list</span>
            <b>41</b>
          </div>
          <div>
            <span>In the contracts</span>
            <b>58</b>
          </div>
          <div className="is-gap">
            <span>Missing</span>
            <b>17</b>
          </div>
        </div>
        <span className="ac-meter">
          <i style={{ flexGrow: 41 }} />
          <i style={{ flexGrow: 17 }} />
        </span>
        <ul className="fp-rows">
          {FINDINGS.map((finding) => (
            <li key={finding.title} className="fp-row">
              <span className={`fp-rail pw-tone-${finding.tone}`} />
              <span className="fp-row-main">
                <span className="fp-row-title">{finding.title}</span>
                <span className="fp-row-sub">{finding.clause}</span>
              </span>
              <span className="fp-row-side">
                <span className={`pill pill-${finding.tone}`}>{finding.verdict}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="fp-foot">
          <span>Delivered in 72 hours</span>
          <span className="fp-btn">Export</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Free obligation audit offer before the demo form: the offer and two buttons
 * (primary preselects the audit in the form below) with assurances, beside an
 * illustrative sample result. Unnumbered call-to-action band.
 */
export function AuditCtaSectionComponent({ section }: AuditCtaSectionProps) {
  const { eyebrow, heading, body, primaryCta, secondaryCta, assurances, sampleBadge } = section;

  return (
    <section id="audit-offer" aria-labelledby="audit-offer-heading" className="ac sheet">
      <div className="container-x section-y ac-inner">
        <div className="ac-copy" data-reveal>
          <SectionLabel text={eyebrow} />
          {heading ? (
            <h2 id="audit-offer-heading" className="t-display-l cms-lines ac-title">
              {heading}
            </h2>
          ) : null}
          {body ? <p className="t-lead ac-body">{body}</p> : null}
          <div className="ac-actions">
            {primaryCta?.label && primaryCta.url ? (
              <ButtonLink href={primaryCta.url} variant="primary" size="lg">
                {primaryCta.label}
              </ButtonLink>
            ) : null}
            {secondaryCta?.label && secondaryCta.url ? (
              <ButtonLink href={secondaryCta.url} variant="glass" size="lg" arrow={false}>
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>
          {assurances && assurances.length > 0 ? (
            <ul className="ac-assure">
              {assurances.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="ac-visual" data-reveal>
          <AuditSample badge={sampleBadge} />
        </div>
      </div>
    </section>
  );
}
