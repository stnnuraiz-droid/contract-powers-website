import { TextLink } from "@/components/ui/button";
import { AgentsIcon, DueDiligenceIcon, FileManagerIcon, PowerRegIcon, RiskMatrixIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import type { PlatformSection, PlatformToolIcon } from "@/types/sections";

import { ProductWindow } from "./product/product-window";

interface PlatformSectionProps {
  section: PlatformSection;
  number?: number;
}

const TOOL_ICONS: Record<PlatformToolIcon, React.ComponentType<{ className?: string }>> = {
  fileManager: FileManagerIcon,
  dueDiligence: DueDiligenceIcon,
  powerReg: PowerRegIcon,
  agents: AgentsIcon,
  riskMatrix: RiskMatrixIcon,
};

/**
 * §02 Platform (design-spec §5.5): the fictional product proven in HTML/CSS, then
 * the five tools hung from a live busbar. `dashboardImage` is intentionally not
 * rendered; the badge comes from the CMS (it must read "ILLUSTRATIVE DATA").
 */
export function PlatformSectionComponent({ section, number }: PlatformSectionProps) {
  const { eyebrow, heading, body, bullets, link, previewLabel, previewBadge, toolsHeading, tools } = section;
  const toolList = tools ?? [];

  return (
    <section id="platform" className="pf spine">
      <div aria-hidden="true" className="col-guides" />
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

        {toolList.length > 0 ? (
          <div className="pf-tools">
            <div className="pf-tools-head">
              {toolsHeading ? <h3 className="t-display-m cms-lines pf-tools-h">{toolsHeading}</h3> : <span />}
              <p className="t-micro pf-tools-meta">{toolList.length} modules · One workspace</p>
            </div>
            <div className="pf-bus-wrap">
              <div aria-hidden="true" className="busbar pf-bus" />
              <ul className="pf-grid" role="list">
                {toolList.map((tool, index) => {
                  const Icon = tool.icon ? TOOL_ICONS[tool.icon] : undefined;
                  return (
                    <li key={tool._key} className="card pf-tool" data-spotlight>
                      <span aria-hidden="true" className="pf-tap">
                        <span className="node node-sm node-off pf-tap-node" />
                      </span>
                      <div className="pf-tool-head">
                        <span className="icon-tile">{Icon ? <Icon /> : null}</span>
                        <span aria-hidden="true" className="pf-idx t-micro">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h4 className="t-title-m pf-tool-title">{tool.title}</h4>
                      {tool.description ? <p className="t-body-s pf-tool-desc">{tool.description}</p> : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
