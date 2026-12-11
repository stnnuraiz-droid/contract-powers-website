import {
  CalendarIcon,
  ChevronDownIcon,
  DueDiligenceIcon,
  FileManagerIcon,
  GridIcon,
  ListIcon,
  PowerRegIcon,
  PulseIcon,
  RiskMatrixIcon,
  SearchIcon,
} from "@/components/ui/icons";

import { OBLIGATIONS, SEVERITY, SIDEBAR, WINDOW_LABEL } from "./data";
import { AskCard, Avatar, FilterChips, KpiTiles, ObligationsTable, SourceChip, Timeline, ownerTint } from "./parts";

const NAV_ICONS = {
  grid: GridIcon,
  pulse: PulseIcon,
  list: ListIcon,
  calendar: CalendarIcon,
  risk: RiskMatrixIcon,
  dd: DueDiligenceIcon,
  files: FileManagerIcon,
  powerreg: PowerRegIcon,
} as const;

function NavGroup({ label, items }: { label: string; items: readonly { id: string; label: string; icon: keyof typeof NAV_ICONS; active?: boolean; count?: string }[] }) {
  return (
    <div className="pw-nav-group">
      <p className="pw-nav-label t-micro">{label}</p>
      <ul>
        {items.map((item) => {
          const Icon = NAV_ICONS[item.icon];
          return (
            <li key={item.id} className={item.active ? "pw-nav-item is-active" : "pw-nav-item"}>
              <Icon />
              <span className="pw-nav-text">{item.label}</span>
              {item.count ? <span className="pw-nav-count">{item.count}</span> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function DesktopWindow() {
  return (
    <div className="pw-desktop">
      <div className="pw-titlebar">
        <p className="pw-crumbs">
          <span>Westline Renewables</span>
          <span className="pw-crumb-sep">/</span>
          <span>Compliance</span>
          <span className="pw-crumb-sep">/</span>
          <span className="pw-crumb-current">Executive view</span>
        </p>
        <div className="pw-titlebar-right">
          <div className="pw-search">
            <SearchIcon />
            <span className="pw-search-text">Ask across 312 obligations…</span>
            <span className="pw-kbd">⌘K</span>
          </div>
          <div className="pw-avatars">
            <Avatar initials="MK" tint={0} />
            <Avatar initials="AR" tint={1} />
            <Avatar initials="JT" tint={2} />
          </div>
        </div>
      </div>

      <div className="pw-body">
        <aside className="pw-side">
          <div className="pw-side-nav">
            <NavGroup label="Workspace" items={SIDEBAR.workspace} />
            <NavGroup label="Portfolio" items={SIDEBAR.portfolio} />
          </div>
          <div className="pw-switcher">
            {/* Same portfolio as the Projects KPI (18) and the feature tour ("18 projects · 61 contracts"). */}
            <span className="pw-switcher-text">18 projects · 1.38 GW</span>
            <ChevronDownIcon />
          </div>
        </aside>

        <div className="pw-main">
          <div className="pw-main-head">
            <div className="pw-main-title">
              <h3>Executive compliance</h3>
              <p>Q3 2026 · all projects</p>
            </div>
            <FilterChips />
          </div>
          <KpiTiles />
          <div className="pw-main-grid">
            <ObligationsTable />
            <div className="pw-side-stack">
              <Timeline />
              <AskCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Dedicated <768 composition: slim header, 2×2 KPIs, three obligation cards, the Ask card. Not a shrunken desktop. */
function MobileWindow() {
  return (
    <div className="pw-mobile">
      <div className="pw-m-head">
        <div>
          <h3>Executive compliance</h3>
          <p>Westline Renewables · Q3 2026</p>
        </div>
        <div className="pw-avatars">
          <Avatar initials="MK" tint={0} />
          <Avatar initials="AR" tint={1} />
        </div>
      </div>
      <div className="pw-m-body">
        <KpiTiles compact />
        <p className="pw-m-section t-micro">Needing action</p>
        <ul className="pw-m-list">
          {OBLIGATIONS.slice(0, 3).map((row) => (
            <li key={row.id} className="pw-m-card">
              <div className="pw-m-card-top">
                <span className={`pill ${SEVERITY[row.severity].pill}`}>{SEVERITY[row.severity].label}</span>
                <span className={`pw-m-due pw-tone-${SEVERITY[row.severity].tone}`}>{row.due}</span>
              </div>
              <p className="pw-ob-title">{row.title}</p>
              <p className="pw-ob-project">{row.project}</p>
              <div className="pw-m-card-foot">
                <SourceChip agreement={row.agreement} clause={row.clause} />
                <Avatar initials={row.owner} tint={ownerTint(row.owner)} />
              </div>
            </li>
          ))}
        </ul>
        <AskCard />
      </div>
    </div>
  );
}

/**
 * The HTML/CSS product window (design-spec §5.5). One accessible image: the wrapper
 * carries role="img" + label; everything inside is decorative and aria-hidden.
 */
export function ProductWindow() {
  return (
    <div className="pw-stage">
      <div aria-hidden="true" className="pw-pool" />
      <div className="pw" role="img" aria-label={WINDOW_LABEL}>
        <div aria-hidden="true" className="pw-inner">
          <DesktopWindow />
          <MobileWindow />
        </div>
      </div>
    </div>
  );
}
