import { CountUp } from "@/components/ui/count-up";
import { ArrowIcon, ChevronDownIcon, SparkIcon } from "@/components/ui/icons";

import { ASK, KPIS, OBLIGATIONS, SEVERITY, TIMELINE_DAYS, TIMELINE_MONTHS, TIMELINE_NODES, TIMELINE_TODAY, type Obligation } from "./data";
import { Sparkline } from "./sparkline";

/* Everything here renders inside the product window's aria-hidden wrapper. */

const pct = (day: number) => `${((day / TIMELINE_DAYS) * 100).toFixed(2)}%`;

export function Avatar({ initials, tint = 0, className }: { initials: string; tint?: number; className?: string }) {
  return (
    <span className={["pw-avatar", `pw-avatar-${tint % 3}`, className ?? ""].filter(Boolean).join(" ")}>{initials}</span>
  );
}

const OWNER_TINT: Record<string, number> = { MK: 0, AR: 1, JT: 2, SL: 1, DN: 0 };
export const ownerTint = (initials: string) => OWNER_TINT[initials] ?? 0;

export function SourceChip({ agreement, clause, className }: { agreement: string; clause: string; className?: string }) {
  return (
    <span className={["pw-src", className ?? ""].filter(Boolean).join(" ")}>
      <span className="pw-src-name">{agreement}</span>
      <span className="pw-src-clause">{clause}</span>
    </span>
  );
}

function Delta({ trend, good, children }: { trend: "up" | "down" | "flat"; good?: boolean; children: React.ReactNode }) {
  if (trend === "flat") {
    return <span className="pw-delta">{children}</span>;
  }
  return (
    <span className={["pw-delta", good ? "pw-delta-good" : ""].filter(Boolean).join(" ")}>
      <svg aria-hidden="true" width="8" height="8" viewBox="0 0 8 8" className={trend === "down" ? "pw-delta-down" : undefined}>
        <path d="M4 1.5 7 6H1z" fill="currentColor" />
      </svg>
      {children}
    </span>
  );
}

/** KPI tiles: 4-up on desktop, 2×2 at ≤1023 / mobile. Values count up once (island). */
export function KpiTiles({ compact }: { compact?: boolean }) {
  return (
    <div className="pw-kpis">
      {KPIS.map((kpi) => (
        <div key={kpi.id} className="pw-kpi">
          <p className="pw-kpi-label t-micro">{kpi.label}</p>
          <div className="pw-kpi-row">
            <p className={["pw-kpi-value t-num-m", kpi.tone ? `pw-tone-${kpi.tone}` : ""].filter(Boolean).join(" ")}>
              <CountUp value={kpi.value} />
            </p>
            <Delta trend={kpi.trend} good={kpi.good}>
              {kpi.delta}
            </Delta>
            {compact ? null : <Sparkline points={kpi.spark} tone={kpi.sparkTone} className="pw-kpi-spark" />}
          </div>
        </div>
      ))}
    </div>
  );
}

function Pill({ severity }: { severity: Obligation["severity"] }) {
  const s = SEVERITY[severity];
  return <span className={`pill ${s.pill}`}>{s.label}</span>;
}

export function ObligationsTable() {
  return (
    <section className="pw-panel pw-table-panel">
      <div className="pw-panel-head">
        <h3 className="pw-panel-title">Obligations needing action</h3>
        <span className="pw-panel-meta">
          Showing 5 of 23
        </span>
      </div>
      <table className="pw-table">
        <thead>
          <tr className="t-micro">
            <th className="c-status" scope="col">Status</th>
            <th className="c-title" scope="col">Obligation</th>
            <th className="c-source" scope="col">Source</th>
            <th className="c-owner" scope="col">Owner</th>
            <th className="c-due" scope="col">Due</th>
          </tr>
        </thead>
        <tbody>
          {OBLIGATIONS.map((row, i) => (
            <tr key={row.id} style={{ ["--i" as string]: i }}>
              <td className="c-status">
                <Pill severity={row.severity} />
              </td>
              <td className="c-title">
                <p className="pw-ob-title">{row.title}</p>
                <p className="pw-ob-project">{row.project}</p>
              </td>
              <td className="c-source">
                <SourceChip agreement={row.agreement} clause={row.clause} />
              </td>
              <td className="c-owner">
                <Avatar initials={row.owner} tint={ownerTint(row.owner)} />
              </td>
              <td className={`c-due pw-tone-${SEVERITY[row.severity].tone}`}>{row.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pw-table-foot">
        <span>View all 23 obligations</span>
        <ArrowIcon />
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <section className="pw-panel pw-timeline">
      <div className="pw-panel-head">
        <h3 className="pw-panel-title">Next 90 days</h3>
        <span className="pw-panel-meta">{TIMELINE_NODES.length} due</span>
      </div>
      <div className="pw-tl-axis">
        <div className="pw-tl-today" style={{ left: pct(TIMELINE_TODAY) }}>
          <span className="pw-tl-today-label t-micro">Today</span>
          <span className="pw-tl-today-stem" />
          <span className="node node-sm node-ping pw-tl-today-node" />
        </div>
        <div className="pw-tl-bus" />
        {TIMELINE_NODES.map((n, i) => (
          <span key={n.day} className={`pw-tl-node pw-tone-${n.tone}`} style={{ left: pct(n.day), ["--i" as string]: i }} />
        ))}
        {TIMELINE_MONTHS.map((m) => (
          <span key={m.label} className="pw-tl-tick t-micro" style={{ left: pct(m.day) }}>
            {m.label}
          </span>
        ))}
      </div>
      <ul className="pw-tl-legend">
        <li className="pw-tone-critical">Overdue</li>
        <li className="pw-tone-high">≤ 30 d</li>
        <li className="pw-tone-medium">Upcoming</li>
        <li className="pw-tone-ok">Later</li>
      </ul>
    </section>
  );
}

export function AskCard() {
  return (
    <section className="pw-panel pw-ask">
      <div className="pw-panel-head">
        <h3 className="pw-panel-title pw-ask-title">
          <SparkIcon className="pw-ask-icon" />
          Ask ContractPower
        </h3>
        <span className="chip chip-current pw-ask-cited">Cited</span>
      </div>
      <p className="pw-ask-q">{ASK.question}</p>
      <p className="pw-ask-a">
        <span className="pw-line" style={{ ["--l" as string]: 0 }}>
          {ASK.answerLead}
        </span>{" "}
        <span className="pw-line pw-ask-a-value" style={{ ["--l" as string]: 1 }}>
          {ASK.answerValue}
        </span>
      </p>
      <div className="pw-ask-cite pw-line" style={{ ["--l" as string]: 2 }}>
        <span className="pw-src pw-src-cite">
          <span className="pw-src-name">{ASK.citation.agreement}</span>
          <span className="pw-src-sep">·</span>
          <span className="pw-src-clause">{ASK.citation.clause}</span>
          <span className="pw-src-sep">·</span>
          <span className="pw-src-clause">{ASK.citation.page}</span>
        </span>
        <span className="pw-ask-open">
          {ASK.action}
          <ArrowIcon />
        </span>
      </div>
      <div className="pw-ask-input">
        <span>{ASK.followUp}</span>
        <span className="pw-kbd">↵</span>
      </div>
    </section>
  );
}

export function FilterChips() {
  return (
    <div className="pw-filters">
      {["Portfolio: All", "Period: Q3 2026", "Owner: Any"].map((label) => (
        <span key={label} className="pw-filter">
          {label}
          <ChevronDownIcon />
        </span>
      ))}
      <span className="pw-export">Export</span>
    </div>
  );
}
