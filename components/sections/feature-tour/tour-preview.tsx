import type { FeaturePreview } from "@/types/sections";

import { ClauseSensePreview, FilesPreview, TrackerPreview } from "./previews-a";
import { AgentsPreview, DiligencePreview, ExecutivePreview, PowerRegPreview } from "./previews-b";

/**
 * Illustrative product views for the feature tour. Every name, number and
 * clause is invented (the same fictional Westline portfolio as the product
 * window); they are decorative, so hidden from assistive technology, while
 * the chapter text beside them carries the content.
 */
const PREVIEWS: Record<FeaturePreview, { title: string; meta: string; View: () => React.JSX.Element }> = {
  clauseSense: { title: "ClauseSense", meta: "Sunridge PPA, executed", View: ClauseSensePreview },
  tracker: { title: "Tracker", meta: "Westline · 147 items", View: TrackerPreview },
  fileManager: { title: "File manager", meta: "Hollow Creek Wind", View: FilesPreview },
  diligence: { title: "Diligence", meta: "Project Falcon data room", View: DiligencePreview },
  powerReg: { title: "PowerReg", meta: "Tariff search", View: PowerRegPreview },
  agents: { title: "Agents", meta: "Westline portfolio", View: AgentsPreview },
  executive: { title: "Executive dashboard", meta: "All projects · next 90 days", View: ExecutivePreview },
};

export function TourPreview({ kind, badge }: { kind: FeaturePreview; badge?: string }) {
  const preview = PREVIEWS[kind];
  if (!preview) return null;
  const { title, meta, View } = preview;
  return (
    <div className={`fp fp-${kind}`} aria-hidden="true">
      <div className="fp-bar">
        <span className="fp-bar-title">{title}</span>
        <span className="fp-bar-meta">{meta}</span>
        {badge ? <span className="fp-badge">{badge}</span> : null}
      </div>
      <div className="fp-body">
        <View />
      </div>
    </div>
  );
}
