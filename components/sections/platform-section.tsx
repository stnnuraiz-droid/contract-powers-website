import { TextLink } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import type { PlatformSection } from "@/types/sections";

import { PlatformTools } from "./platform-tools";
import { ProductWindow } from "./product/product-window";

interface PlatformSectionProps {
  section: PlatformSection;
  number?: number;
}

/**
 * §02 Platform (design-spec §5.5): the fictional product proven in HTML/CSS, then
 * the tools as a bento grid. `dashboardImage` is intentionally not
 * rendered; the badge comes from the CMS (it must read "ILLUSTRATIVE DATA").
 */
export function PlatformSectionComponent({ section, number }: PlatformSectionProps) {
  const { eyebrow, heading, body, bullets, link, previewLabel, previewBadge, toolsHeading, tools } = section;
  const toolList = tools ?? [];

  return (
    <section id="platform" className="pf spine sheet">
      <div className="container-x section-y pf-inner">
        <div className="grid-12 pf-head">
          <div className="pf-head-main">
            <SectionLabel number={number} text={eyebrow} />
            {heading ? (
              <h2 className="t-display-l cms-lines pf-h2" data-reveal>
                {heading}
              </h2>
            ) : null}
          </div>
          <div className="pf-head-aside" data-reveal>
            {body ? <p className="t-lead pf-body">{body}</p> : null}
            {bullets && bullets.length > 0 ? (
              <ul className="pf-bullets">
                {bullets.map((bullet, index) => (
                  <li key={index} className="t-body">
                    <span aria-hidden="true" className="pf-breaker" />
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
            {link?.label && link?.url ? (
              <div className="pf-link">
                <TextLink href={link.url}>{link.label}</TextLink>
              </div>
            ) : null}
          </div>
        </div>

        {previewLabel || previewBadge ? (
          <div className="pf-caption">
            <p className="t-micro pf-caption-label">{previewLabel}</p>
            {previewBadge ? <span className="chip">{previewBadge}</span> : null}
          </div>
        ) : null}

        <ProductWindow />

        {toolList.length > 0 ? <PlatformTools heading={toolsHeading} tools={toolList} /> : null}
      </div>
    </section>
  );
}
