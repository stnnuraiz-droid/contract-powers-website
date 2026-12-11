import { cn } from "@/lib/utils/cn";
import type { RiskTone } from "@/types/sections";

/* Illustrative product UI (fictional deal and data): a scored risk register. */

const LENSES = ["Buyer", "Lender", "Legal", "Asset mgmt", "EPC"];

const ITEMS: { tone: RiskTone; item: string; source: string; owner: string; status: string }[] = [
  { tone: "red", item: "Curtailment above cap is uncompensated", source: "PPA § 8.4(b)", owner: "AR", status: "Price adjustment" },
  { tone: "red", item: "Change of control needs offtaker consent", source: "PPA § 21.2", owner: "MK", status: "Open · due 14 Mar" },
  { tone: "yellow", item: "Interconnection upgrade costs not allocated", source: "LGIA App. A", owner: "JT", status: "Assigned" },
  { tone: "yellow", item: "Lease option expires before COD", source: "Site Lease § 3.1", owner: "SL", status: "Open · due 2 Apr" },
  { tone: "green", item: "Performance guarantee confirmed at 95%", source: "O&M § 6.3", owner: "DN", status: "Closed" },
];

const TONE_LABEL: Record<RiskTone, string> = { red: "Red", yellow: "Yellow", green: "Green" };

export function DiligenceRegister() {
  return (
    <div className="dg-window" role="img" aria-label="Illustrative risk register: five scored contract risks with owners and clause citations.">
      <div className="dg-bar" aria-hidden="true">
        <span className="dg-crumbs">
          Mesa Ridge acquisition <span>/</span> <b>Risk matrix</b>
        </span>
        <span className="dg-count tabular">42 items</span>
      </div>
      <div className="dg-lenses" aria-hidden="true">
        <span className="dg-lens-label">Lens</span>
        {LENSES.map((lens, i) => (
          <span key={lens} className={cn("dg-lens", i === 0 && "is-on")}>
            {lens}
          </span>
        ))}
      </div>
      <ul className="dg-rows" aria-hidden="true">
        {ITEMS.map((row) => (
          <li key={row.item} className="dg-row">
            <span className={cn("dg-dot", `dg-dot-${row.tone}`)} title={TONE_LABEL[row.tone]} />
            <span className="dg-item">
              <b>{row.item}</b>
              <span className="dg-source">{row.source}</span>
            </span>
            <span className="dg-owner">{row.owner}</span>
            <span className={cn("dg-status", row.status === "Closed" && "is-closed")}>{row.status}</span>
          </li>
        ))}
      </ul>
      <div className="dg-foot tabular" aria-hidden="true">
        <span className="dg-tally dg-tally-red">6 red</span>
        <span className="dg-tally dg-tally-yellow">11 yellow</span>
        <span className="dg-tally dg-tally-green">25 green</span>
        <span className="dg-export">Export IC memo</span>
      </div>
    </div>
  );
}
