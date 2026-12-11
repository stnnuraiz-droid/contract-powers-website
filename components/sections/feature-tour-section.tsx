import { TextLink } from "@/components/ui/button";
import { CheckIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/utils/cn";
import type { FeatureTourItem, FeatureTourSection } from "@/types/sections";

import { chapterId, TourIndex } from "./feature-tour/tour-index";
import { TourNav } from "./feature-tour/tour-nav";
import { TourPreview } from "./feature-tour/tour-preview";

interface FeatureTourSectionProps {
  section: FeatureTourSection;
}

const pad = (n: number) => String(n).padStart(2, "0");

function Chapter({ feature, index, badge }: { feature: FeatureTourItem; index: number; badge?: string }) {
  const { navLabel, category, title, body, points, tags, preview, link } = feature;
  return (
    <li id={chapterId(feature)} className={cn("ft-chapter", index % 2 === 1 && "is-flipped")}>
      <div className="ft-copy">
        <p className="ft-kicker">
          <span className="ft-kicker-num">{pad(index + 1)}</span>
          <span className="ft-kicker-name">{navLabel}</span>
          {category ? <span className="ft-kicker-cat">{category}</span> : null}
        </p>
        {title ? <h3 className="t-display-m cms-lines ft-title">{title}</h3> : null}
        {body ? <p className="t-body ft-body">{body}</p> : null}
        {tags && tags.length > 0 ? (
          <ul className="ft-tags" aria-label="Highlights">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
        {link?.label && link?.url ? (
          <div className="ft-link">
            <TextLink href={link.url}>{link.label}</TextLink>
          </div>
        ) : null}
      </div>
      {preview ? (
        <div className="ft-visual">
          <TourPreview kind={preview} badge={badge} />
        </div>
      ) : null}
      {points && points.length > 0 ? (
        <ul className="ft-points" style={{ "--pts": points.length } as React.CSSProperties}>
          {points.map((point) => (
            <li key={point._key}>
              <span aria-hidden="true" className="ft-point-mark">
                <CheckIcon />
              </span>
              <p className="t-body-s">
                <b>{point.title}</b>
                {point.text ? <span> {point.text}</span> : null}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/**
 * Platform features: a short overview card for every module, then each module
 * in turn (text and an illustrative product preview, alternating sides) with a
 * sticky chapter bar. Unnumbered: it continues the Platform section.
 */
export function FeatureTourSectionComponent({ section }: FeatureTourSectionProps) {
  const { eyebrow, heading, intro, previewBadge, moreLabel, features = [], extras = [] } = section;

  return (
    <section id="features" className="ft">
      <div className="container-x section-y">
        <header className="section-head-center ft-head" data-reveal>
          <SectionLabel text={eyebrow} />
          {heading ? <h2 className="t-display-l cms-lines ft-h2">{heading}</h2> : null}
          {intro ? <p className="t-lead ft-intro">{intro}</p> : null}
        </header>

        <TourIndex features={features} extras={extras} moreLabel={moreLabel} />

        {features.length > 0 ? (
          <div className="ft-tour">
            <TourNav label={eyebrow} items={features.map((f, i) => ({ id: chapterId(f), label: f.navLabel ?? f.title ?? "", number: pad(i + 1) }))} />
            <ol className="ft-chapters">
              {features.map((feature, index) => (
                <Chapter key={feature._key} feature={feature} index={index} badge={previewBadge} />
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  );
}
