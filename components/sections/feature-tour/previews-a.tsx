import { CheckIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

/* Illustrative product views (fictional data), part 1: ClauseSense, Tracker, File manager. */

type Tone = "critical" | "high" | "medium" | "ok";

function Pill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={cn("pill", `pill-${tone}`)}>{children}</span>;
}

function Avatar({ initials, tint }: { initials: string; tint: 0 | 1 | 2 }) {
  return <span className={cn("pw-avatar", `pw-avatar-${tint}`)}>{initials}</span>;
}

const EXTRACTED: { tone: Tone; level: string; title: string; detail: string; type: string; clause: string }[] = [
  { tone: "critical", level: "Critical", title: "Notice to cure a material breach", detail: "Written notice, cured within 30 days", type: "Notice", clause: "§ 14.2" },
  { tone: "high", level: "High", title: "Renewal option, 180 days' notice", detail: "Same pricing if notice reaches the buyer in time", type: "Deadline", clause: "§ 19.1" },
  { tone: "medium", level: "Medium", title: "Monthly curtailment report", detail: "Within 10 business days of month end", type: "Deadline", clause: "§ 8.3" },
  { tone: "ok", level: "Info", title: "Assignment to a financing party", detail: "No buyer consent needed for lenders", type: "Right", clause: "§ 22.3" },
];

export function ClauseSensePreview() {
  return (
    <>
      <div className="fp-progress">
        <span className="fp-progress-text">Read 214 pages in 41 s</span>
        <b className="fp-progress-count">38 obligations</b>
        <span className="fp-meter">
          <i style={{ width: "100%" }} />
        </span>
      </div>
      <div className="fp-filters">
        <span className="fp-filter is-on">All 38</span>
        <span className="fp-filter">Notices 12</span>
        <span className="fp-filter">Deadlines 9</span>
        <span className="fp-filter">Rights 10</span>
        <span className="fp-filter">Restrictions 7</span>
      </div>
      <ul className="fp-rows">
        {EXTRACTED.map((row) => (
          <li key={row.title} className="fp-row">
            <span className={cn("fp-rail", `pw-tone-${row.tone}`)} />
            <span className="fp-row-main">
              <span className="fp-row-title">{row.title}</span>
              <span className="fp-row-sub">{row.detail}</span>
            </span>
            <span className="fp-row-side">
              <Pill tone={row.tone}>{row.level}</Pill>
              <span className="fp-type">{row.type}</span>
              <span className="fp-clause">{row.clause}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="fp-foot">
        <span>4 selected</span>
        <span className="fp-btn is-primary">Send to tracker</span>
      </div>
    </>
  );
}

export function TrackerPreview() {
  return (
    <>
      <div className="fp-tabs">
        <span className="fp-tab is-on">Items 147</span>
        <span className="fp-tab">Tasks 412</span>
        <span className="fp-tab">Calendar</span>
      </div>
      <div className="fp-kpis">
        <div className="fp-kpi">
          <span className="fp-kpi-label">Compliance rate</span>
          <b className="fp-kpi-value pw-tone-ok">89%</b>
          <span className="fp-meter">
            <i style={{ width: "89%" }} />
          </span>
        </div>
        <div className="fp-kpi">
          <span className="fp-kpi-label">Overdue / at risk</span>
          <b className="fp-kpi-value">
            <span className="pw-tone-critical">5</span> / <span className="pw-tone-high">23</span>
          </b>
        </div>
        <div className="fp-kpi">
          <span className="fp-kpi-label">Avg. days to close</span>
          <b className="fp-kpi-value">3.8 d</b>
        </div>
      </div>
      <div className="fp-item">
        <div className="fp-item-head">
          <span className="fp-row-title">Notice to cure, Sunridge PPA § 14.2</span>
          <Pill tone="critical">2 days left</Pill>
        </div>
        <dl className="fp-item-grid">
          <div>
            <dt>Owner</dt>
            <dd>
              <Avatar initials="MK" tint={0} /> Asset manager
            </dd>
          </div>
          <div>
            <dt>Assignee</dt>
            <dd>
              <Avatar initials="AR" tint={1} /> Counsel
            </dd>
          </div>
          <div>
            <dt>Anchor</dt>
            <dd>COD + 30 days</dd>
          </div>
        </dl>
        <div className="fp-reminders">
          <span className="fp-rem is-sent">
            <CheckIcon /> 30 d
          </span>
          <span className="fp-rem is-sent">
            <CheckIcon /> 7 d
          </span>
          <span className="fp-rem is-next">1 d</span>
        </div>
      </div>
      <ul className="fp-tasks">
        <li>
          <span className="fp-dot pw-tone-critical" />
          Draft the cure notice <em>MK · due 16 Mar</em>
        </li>
        <li>
          <span className="fp-dot pw-tone-high" />
          Legal review <em>AR · due 17 Mar</em>
        </li>
      </ul>
    </>
  );
}

const FILES = [
  { name: "HollowCreek_PPA_executed.pdf", meta: "142 pages", type: "PPA", id: "PPA-HCW-001", amended: false },
  { name: "HollowCreek_LGIA_amendment_2.pdf", meta: "Looks like an amendment", type: "LGIA", id: "Pending", amended: true },
  { name: "HollowCreek_O&M_2025.pdf", meta: "68 pages", type: "O&M", id: "OM-HCW-001", amended: false },
];

export function FilesPreview() {
  return (
    <>
      <p className="fp-crumbs">
        All projects <span>›</span> Hollow Creek Wind <span>›</span> <b>HCW Holdings LLC</b>
      </p>
      <ul className="fp-rows">
        {FILES.map((file) => (
          <li key={file.name} className={cn("fp-row", file.amended && "is-flagged")}>
            <span className="fp-file-icon" />
            <span className="fp-row-main">
              <span className="fp-row-title">{file.name}</span>
              <span className={cn("fp-row-sub", file.amended && "pw-tone-high")}>{file.meta}</span>
            </span>
            <span className="fp-row-side">
              <span className="fp-type">{file.type}</span>
              {file.amended ? <Pill tone="high">Review</Pill> : <Pill tone="ok">Processed</Pill>}
            </span>
          </li>
        ))}
      </ul>
      <div className="fp-modal">
        <p className="fp-modal-title">Amendment detected</p>
        <p className="fp-option is-on">
          <span className="fp-radio" /> Link to LGIA-HCW-001
        </p>
        <p className="fp-option">
          <span className="fp-radio" /> Keep as a new document
        </p>
        <span className="fp-btn is-primary">Link and process</span>
      </div>
    </>
  );
}
