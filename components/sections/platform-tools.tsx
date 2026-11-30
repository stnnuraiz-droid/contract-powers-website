import { AgentsIcon, DueDiligenceIcon, FileManagerIcon, PowerRegIcon, RiskMatrixIcon, SearchIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";
import type { PlatformTool, PlatformToolIcon } from "@/types/sections";

const TOOL_ICONS: Record<PlatformToolIcon, React.ComponentType<{ className?: string }>> = {
  fileManager: FileManagerIcon,
  dueDiligence: DueDiligenceIcon,
  powerReg: PowerRegIcon,
  agents: AgentsIcon,
  riskMatrix: RiskMatrixIcon,
};

/* ── Mini previews: fictional, illustrative product UI for each tool. ── */

function FilesPreview() {
  const files = [
    { name: "Sunridge_PPA_executed.pdf", tag: "PPA" },
    { name: "HollowCreek_LGIA_A2.pdf", tag: "LGIA" },
    { name: "CedarFlats_O&M_v3.pdf", tag: "O&M" },
  ];
  return (
    <ul className="tb-files">
      {files.map((file) => (
        <li key={file.name}>
          <span className="tb-file-dot" />
          <span className="tb-file-name">{file.name}</span>
          <span className="tb-tag">{file.tag}</span>
        </li>
      ))}
    </ul>
  );
}

function DiligencePreview() {
  return (
    <div className="tb-dd">
      <div className="tb-dd-row">
        <span>Data room</span>
        <b className="tabular">96 / 100 reviewed</b>
      </div>
      <span className="tb-bar">
        <i style={{ width: "96%" }} />
      </span>
      <div className="tb-dd-rag">
        <span className="tb-rag tb-rag-r">3 red</span>
        <span className="tb-rag tb-rag-y">7 yellow</span>
        <span className="tb-rag tb-rag-g">86 green</span>
      </div>
    </div>
  );
}

function PowerRegPreview() {
  return (
    <div className="tb-search">
      <span className="tb-search-field">
        <SearchIcon />
        Queue withdrawal penalty
      </span>
      <span className="tb-search-hit">PJM OATT · Attachment DD</span>
    </div>
  );
}

function AgentsPreview() {
  return (
    <div className="tb-chips">
      <span className="tb-chip is-on">Extract obligations</span>
      <span className="tb-chip">Compare pricing</span>
      <span className="tb-chip">Flag change in law</span>
    </div>
  );
}

function RiskPreview() {
  const cells = ["g", "g", "y", "g", "y", "r", "y", "r", "r"];
  return (
    <div className="tb-risk">
      <div className="tb-matrix">
        {cells.map((tone, i) => (
          <span key={i} className={cn("tb-cell", `tb-cell-${tone}`)} />
        ))}
      </div>
      <ul className="tb-risk-legend">
        <li>
          <i className="tb-cell-r" />3 high
        </li>
        <li>
          <i className="tb-cell-y" />4 medium
        </li>
        <li>
          <i className="tb-cell-g" />2 low
        </li>
      </ul>
    </div>
  );
}

const PREVIEWS: Record<PlatformToolIcon, () => React.JSX.Element> = {
  fileManager: FilesPreview,
  dueDiligence: DiligencePreview,
  powerReg: PowerRegPreview,
  agents: AgentsPreview,
  riskMatrix: RiskPreview,
};

interface PlatformToolsProps {
  heading?: string;
  tools: PlatformTool[];
}

/**
 * The tools as a bento grid: the first two are large, the rest compact. Each card
 * carries a small illustrative preview of what the tool does (fictional data).
 */
export function PlatformTools({ heading, tools }: PlatformToolsProps) {
  return (
    <div className="tb">
      <div className="tb-head" data-reveal>
        {heading ? <h3 className="t-display-m cms-lines tb-title">{heading}</h3> : null}
        <p className="tb-meta">{tools.length} modules · one workspace</p>
      </div>
      <ul className="tb-grid" role="list">
        {tools.map((tool, index) => {
          const Icon = tool.icon ? TOOL_ICONS[tool.icon] : undefined;
          const Preview = tool.icon ? PREVIEWS[tool.icon] : undefined;
          return (
            <li key={tool._key} className={cn("tb-card", index < 2 && "tb-card-lg")} data-spotlight data-reveal>
              <div className="tb-copy">
                <span className="icon-tile">{Icon ? <Icon /> : null}</span>
                <h4 className="t-title-m tb-card-title">{tool.title}</h4>
                {tool.description ? <p className="t-body-s tb-card-desc">{tool.description}</p> : null}
              </div>
              {Preview ? (
                <div aria-hidden="true" className="tb-preview">
                  <Preview />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
