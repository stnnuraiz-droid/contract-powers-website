import Image from "next/image";

import { logoUrl } from "@/lib/sanity/image";
import type { Integration } from "@/types/sections";

interface IntegrationsPanelProps {
  integrations: Integration[];
  label?: string;
}

type Status = { kind: "ok" | "sync" | "watch" | "enforced"; text: string; progress?: number };

interface SourceDetail {
  scope: string;
  volume: string;
  status: Status;
}

/*
 * Illustrative, fictional detail per integration (matched on the CMS name). The
 * names and logos come from the CMS; everything below is sample data so the panel
 * reads like the real product (design-spec §5.5 rules: fictional, never a capture).
 */
const DETAILS: Record<string, SourceDetail> = {
  "google drive": { scope: "Deal room › Project Sunridge", volume: "412 documents", status: { kind: "ok", text: "Synced 3 min ago" } },
  sharepoint: { scope: "Asset Management › Contracts", volume: "1,284 documents", status: { kind: "ok", text: "Synced 12 min ago" } },
  box: { scope: "Legal › Executed agreements", volume: "236 documents", status: { kind: "sync", text: "Syncing", progress: 72 } },
  outlook: { scope: "notices@westline-renewables.com", volume: "58 notices", status: { kind: "watch", text: "Watching inbox" } },
  "sso / saml": { scope: "Okta · SAML 2.0", volume: "24 users", status: { kind: "enforced", text: "Enforced" } },
  "rest api": { scope: "2 active keys · read/write", volume: "1.9k calls / day", status: { kind: "ok", text: "Last call 4 min ago" } },
};

const FALLBACK: SourceDetail = { scope: "Connected workspace", volume: "Connected", status: { kind: "ok", text: "Connected" } };

const ACTIVITY = [
  { source: "SharePoint", text: "HollowCreek_LGIA_Amendment-2.pdf added", meta: "4 obligations extracted", time: "2 min" },
  { source: "Outlook", text: "Curtailment notice received for Cedar Flats BESS", meta: "Linked to PPA § 8.4(b)", time: "9 min" },
  { source: "Box", text: "36 executed agreements indexed", meta: "Batch 3 of 4", time: "14 min" },
];

function detailFor(item: Integration): SourceDetail {
  return DETAILS[(item.name ?? "").trim().toLowerCase()] ?? FALLBACK;
}

/** The Documents figure is the sum of the rows' "N documents" volumes, so the two always agree. */
function documentTotal(integrations: Integration[]): string {
  const total = integrations.reduce((sum, item) => {
    const match = detailFor(item).volume.match(/^([\d,]+) documents$/);
    return match ? sum + Number(match[1].replace(/,/g, "")) : sum;
  }, 0);
  return total.toLocaleString("en-US");
}

function StatusCell({ status }: { status: Status }) {
  if (status.kind === "sync") {
    return (
      <span className="ip-status ip-status-sync">
        <span className="ip-status-text">
          {status.text} <b className="tabular">{status.progress}%</b>
        </span>
        <span className="ip-progress">
          <i style={{ ["--p" as string]: `${status.progress}%` }} />
        </span>
      </span>
    );
  }
  return (
    <span className={`ip-status ip-status-${status.kind}`}>
      <span className="ip-dot" />
      <span className="ip-status-text">{status.text}</span>
    </span>
  );
}

/**
 * "Fits the way your team works" (v2): a realistic Settings › Integrations view —
 * each connected source with its scope, volume, live sync state and an enabled
 * toggle, plus a live activity feed — instead of an abstract hub diagram.
 */
export function IntegrationsPanel({ integrations, label }: IntegrationsPanelProps) {
  const names = integrations.map((item) => item.name).filter(Boolean).join(", ");
  const docs = documentTotal(integrations);

  return (
    <div className="ip grid-12">
      <div className="ip-copy" data-reveal>
        {label ? <p className="t-label text-[var(--current)]">{label}</p> : null}
        <h3 className="t-display-m ip-title text-[var(--text-1)]">Connected to where your agreements already live.</h3>
        <p className="t-body ip-lead text-[var(--text-2)]">
          Point ContractPower at the folders and inboxes your team already uses. New and amended agreements are indexed as they
          arrive, and every obligation stays linked to its source.
        </p>
        <dl className="ip-stats">
          <div>
            <dt className="t-micro">Sources</dt>
            <dd className="t-num-m tabular">{integrations.length}</dd>
          </div>
          <div>
            <dt className="t-micro">Documents</dt>
            <dd className="t-num-m tabular">{docs}</dd>
          </div>
          <div>
            <dt className="t-micro">Last sync</dt>
            <dd className="t-num-m tabular">3 min</dd>
          </div>
        </dl>
        <p className="sr-only">Works with: {names}.</p>
      </div>

      <div
        className="ip-window card-raised"
        role="img"
        aria-label="Illustrative ContractPower integrations settings with sample data"
        data-reveal
      >
        <div aria-hidden="true">
          <div className="ip-bar">
            <p className="ip-crumbs">
              Westline Renewables <span>/</span> Settings <span>/</span> <b>Integrations</b>
            </p>
            <span className="ip-add">+ Add source</span>
          </div>

          <div className="ip-head t-micro">
            <span>Source</span>
            <span className="ip-col-vol">Volume</span>
            <span>Status</span>
            <span className="ip-col-toggle">Enabled</span>
          </div>

          <ul className="ip-rows">
            {integrations.map((item) => {
              const detail = detailFor(item);
              return (
                <li key={item._key} className="ip-row">
                  <span className="ip-src">
                    <span className="ip-logo">
                      {item.logo?.asset ? <Image src={logoUrl(item.logo, 96)} alt="" width={22} height={22} unoptimized /> : null}
                    </span>
                    <span className="ip-src-text">
                      <span className="ip-name">{item.name}</span>
                      <span className="ip-scope">{detail.scope}</span>
                    </span>
                  </span>
                  <span className="ip-col-vol ip-vol tabular">{detail.volume}</span>
                  <StatusCell status={detail.status} />
                  <span className="ip-col-toggle">
                    <span className="ip-toggle" />
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="ip-activity">
            <p className="ip-activity-head t-micro">
              <span className="node node-sm node-ping" /> Live activity
            </p>
            <ul>
              {ACTIVITY.map((event, i) => (
                <li key={event.text} className="ip-event" style={{ ["--i" as string]: i }}>
                  <span className="ip-event-src t-micro">{event.source}</span>
                  <span className="ip-event-text">
                    {event.text}
                    <em>{event.meta}</em>
                  </span>
                  <span className="ip-event-time tabular">{event.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
