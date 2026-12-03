import { CheckIcon, SearchIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

/* Illustrative product views (fictional data), part 2: Diligence, PowerReg, Agents, Executive. */

export function DiligencePreview() {
  return (
    <>
      <div className="fp-progress">
        <span className="fp-progress-text">100 of 100 PDFs loaded</span>
        <span className="fp-stack">
          <span>PPA 14</span>
          <span>LGIA 6</span>
          <span>O&amp;M 9</span>
          <span>Lease 38</span>
          <span>+33</span>
        </span>
      </div>
      <div className="fp-seg">
        <span>Asset manager</span>
        <span className="is-on">Legal</span>
        <span>Finance</span>
      </div>
      <p className="fp-ask">Which PPAs can be assigned without buyer consent?</p>
      <div className="fp-answer">
        <p>
          <b>3 of 14 PPAs</b> allow assignment to an affiliate or a lender without consent.
        </p>
        <ul className="fp-cites">
          <li>Sunridge PPA · § 22.3 · p. 61</li>
          <li>Mesa Ridge PPA · § 18.1 · p. 44</li>
          <li>Cedar Flats PPA · § 20.2(b) · p. 57</li>
        </ul>
        <p className="fp-defined">Defined term: Permitted Transferee, § 1.1</p>
      </div>
    </>
  );
}

const ISOS = ["CAISO", "ERCOT", "PJM", "MISO", "SPP", "NYISO", "ISO-NE"];

export function PowerRegPreview() {
  return (
    <>
      <div className="fp-filters">
        {ISOS.map((iso) => (
          <span key={iso} className={cn("fp-filter", iso === "PJM" && "is-on")}>
            {iso}
          </span>
        ))}
      </div>
      <p className="fp-search">
        <SearchIcon />
        What changes for storage under the new queue rules?
      </p>
      <div className="fp-answer">
        <p className="fp-answer-head">
          <b>PJM tariff · Interconnection procedures</b>
          <span className="pill pill-current">Updated</span>
        </p>
        <p>Study deposits rise at each phase, and withdrawing after the first phase now carries a penalty.</p>
      </div>
      <p className="fp-label">Affects 3 of your contracts</p>
      <ul className="fp-rows">
        {[
          ["Cedar Flats BESS", "LGIA § 4.2"],
          ["Hollow Creek Wind", "LGIA § 6.1"],
          ["Sunridge Solar + Storage", "PPA § 8.4(b)"],
        ].map(([project, clause]) => (
          <li key={project} className="fp-row">
            <span className="fp-row-main">
              <span className="fp-row-title">{project}</span>
            </span>
            <span className="fp-row-side">
              <span className="fp-clause">{clause}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

const AGENTS: { name: string; scope: string; state: "done" | "running" | "queued"; note: string }[] = [
  { name: "Extract obligations", scope: "Every PPA, LGIA and O&M", state: "done", note: "142 items" },
  { name: "Compare pricing", scope: "Rates, escalators, settlement", state: "running", note: "64%" },
  { name: "Flag risks", scope: "Termination, caps, damages", state: "queued", note: "Queued" },
  { name: "Change-in-law analysis", scope: "Who carries new costs", state: "queued", note: "Queued" },
];

export function AgentsPreview() {
  return (
    <>
      <div className="fp-seg">
        <span>Contract</span>
        <span>Project</span>
        <span className="is-on">Portfolio</span>
      </div>
      <ul className="fp-agents">
        {AGENTS.map((agent) => (
          <li key={agent.name} className={cn("fp-agent", `is-${agent.state}`)}>
            <span className="fp-agent-mark">{agent.state === "done" ? <CheckIcon /> : null}</span>
            <span className="fp-row-main">
              <span className="fp-row-title">{agent.name}</span>
              <span className="fp-row-sub">{agent.scope}</span>
            </span>
            <span className="fp-agent-state">
              {agent.state === "running" ? (
                <span className="fp-meter">
                  <i style={{ width: agent.note }} />
                </span>
              ) : null}
              {agent.note}
            </span>
          </li>
        ))}
      </ul>
      <div className="fp-foot">
        <span>18 projects · 61 contracts</span>
        <span className="fp-btn">Export report</span>
      </div>
    </>
  );
}

const PROJECTS = [
  { name: "Sunridge Solar + Storage", overdue: 2, risk: 5, ok: 11 },
  { name: "Hollow Creek Wind", overdue: 1, risk: 4, ok: 9 },
  { name: "Cedar Flats BESS", overdue: 1, risk: 6, ok: 6 },
  { name: "Mesa Ridge Solar", overdue: 0, risk: 3, ok: 10 },
  { name: "Greyhaven Offshore Wind", overdue: 1, risk: 5, ok: 7 },
];

export function ExecutivePreview() {
  return (
    <>
      <div className="fp-kpis is-four">
        {[
          ["Compliance", "89%", "ok"],
          ["Overdue", "5", "critical"],
          ["At risk", "23", "high"],
          ["Time to close", "3.8 d", ""],
        ].map(([label, value, tone]) => (
          <div key={label} className="fp-kpi">
            <span className="fp-kpi-label">{label}</span>
            <b className={cn("fp-kpi-value", tone && `pw-tone-${tone}`)}>{value}</b>
          </div>
        ))}
      </div>
      <p className="fp-label">Compliance by project</p>
      <ul className="fp-bars">
        {PROJECTS.map((p) => {
          const total = p.overdue + p.risk + p.ok;
          return (
            <li key={p.name}>
              <span className="fp-bars-name">{p.name}</span>
              <span className="fp-bars-track">
                <i className="is-overdue" style={{ flexGrow: p.overdue }} />
                <i className="is-risk" style={{ flexGrow: p.risk }} />
                <i className="is-ok" style={{ flexGrow: p.ok }} />
              </span>
              <span className="fp-bars-total">{total}</span>
            </li>
          );
        })}
      </ul>
      <div className="fp-exception">
        <span className="pill pill-critical">Overdue 4 d</span>
        <span className="fp-row-title">Availability guarantee report</span>
        <span className="fp-clause">BESS Svc Agmt § 7.2(a)</span>
      </div>
    </>
  );
}
