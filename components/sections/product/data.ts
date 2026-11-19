/**
 * Fictional sample data for the illustrative product window (design-spec §5.5, §8).
 * Every name, number and clause here is invented. It must never mirror the layout
 * or figures of assets/figma-refs/platform/compliance-dashboard.png.
 */

export type Tone = "critical" | "high" | "medium" | "ok";

export interface Kpi {
  id: string;
  label: string;
  value: string;
  /** Tone applied to the value (omitted = text-1). */
  tone?: Tone;
  delta: string;
  /** Direction of the delta glyph; "flat" renders an em dash instead. */
  trend: "up" | "down" | "flat";
  /** Whether the movement is good news (green) or neutral (grey). */
  good?: boolean;
  /** Sparkline points (0–100 scale, 12 samples); omitted = no sparkline. */
  spark: number[];
  sparkTone?: Tone;
}

export const KPIS: Kpi[] = [
  { id: "projects", label: "Projects", value: "18", delta: "+2 QoQ", trend: "up", spark: [34, 34, 38, 38, 42, 46, 46, 52, 58, 58, 66, 72] },
  { id: "tracked", label: "Obligations tracked", value: "312", delta: "+41", trend: "up", spark: [20, 26, 30, 34, 33, 42, 48, 52, 58, 66, 74, 84] },
  { id: "overdue", label: "Overdue", value: "5", tone: "critical", delta: "−3", trend: "down", good: true, spark: [78, 70, 74, 62, 66, 54, 58, 46, 44, 38, 30, 26], sparkTone: "critical" },
  { id: "due30", label: "Due ≤ 30 days", value: "23", tone: "high", delta: "—", trend: "flat", spark: [44, 52, 48, 56, 50, 58, 54, 60, 52, 58, 56, 60] },
];

export type Severity = "critical" | "high" | "medium" | "low";

export interface Obligation {
  id: string;
  severity: Severity;
  title: string;
  project: string;
  /** Agreement name and clause, split so the name can truncate while the clause stays visible. */
  agreement: string;
  clause: string;
  owner: string;
  due: string;
}

export const OBLIGATIONS: Obligation[] = [
  { id: "o1", severity: "critical", title: "Annual availability guarantee report", project: "Sunridge Solar + Storage", agreement: "BESS Services Agmt", clause: "§ 7.2(a)", owner: "MK", due: "Overdue 4 d" },
  { id: "o2", severity: "high", title: "Letter of credit renewal", project: "Hollow Creek Wind", agreement: "LGIA", clause: "§ 11.4", owner: "AR", due: "in 6 d" },
  { id: "o3", severity: "high", title: "Curtailment notice, 48 h window", project: "Cedar Flats BESS", agreement: "PPA", clause: "§ 8.4(b)", owner: "JT", due: "in 9 d" },
  { id: "o4", severity: "medium", title: "Insurance certificate renewal", project: "Mesa Ridge Solar", agreement: "Site Lease", clause: "§ 14.3", owner: "SL", due: "in 21 d" },
  { id: "o5", severity: "low", title: "REC transfer confirmation", project: "Greyhaven Offshore Wind", agreement: "PPA", clause: "§ 9.6", owner: "DN", due: "in 34 d" },
];

export const SEVERITY: Record<Severity, { label: string; pill: string; tone: Tone }> = {
  critical: { label: "Critical", pill: "pill-critical", tone: "critical" },
  high: { label: "High", pill: "pill-high", tone: "high" },
  medium: { label: "Medium", pill: "pill-medium", tone: "medium" },
  low: { label: "Low", pill: "pill-ok", tone: "ok" },
};

/** Timeline axis: 1 Oct → 31 Dec 2026 (92 days). "Today" is 18 Oct. */
export const TIMELINE_DAYS = 91;
export const TIMELINE_TODAY = 17;
export const TIMELINE_MONTHS = [
  { label: "Oct", day: 0 },
  { label: "Nov", day: 31 },
  { label: "Dec", day: 61 },
];
export const TIMELINE_NODES: { day: number; tone: Tone }[] = [
  { day: 13, tone: "critical" },
  { day: 23, tone: "high" },
  { day: 26, tone: "high" },
  { day: 30, tone: "medium" },
  { day: 38, tone: "medium" },
  { day: 51, tone: "ok" },
  { day: 58, tone: "medium" },
  { day: 69, tone: "high" },
  { day: 78, tone: "ok" },
];

export const ASK = {
  question: "When is the Sunridge availability report due?",
  answerLead: "Within 30 days of each COD anniversary:",
  answerValue: "14 Oct 2026.",
  citation: { agreement: "BESS Services Agmt", clause: "§ 7.2(a)", page: "p. 18" },
  action: "Open clause",
  followUp: "Ask a follow-up…",
};

export const WINDOW_LABEL = "Illustrative ContractPower compliance view with sample data";

export const SIDEBAR = {
  workspace: [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "exec", label: "Executive compliance", icon: "pulse", active: true },
    { id: "obligations", label: "Obligations", icon: "list", count: "312" },
    { id: "calendar", label: "Calendar", icon: "calendar" },
  ],
  portfolio: [
    { id: "risk", label: "Risk matrix", icon: "risk" },
    { id: "dd", label: "Due diligence", icon: "dd" },
    { id: "files", label: "File manager", icon: "files" },
    { id: "powerreg", label: "PowerReg", icon: "powerreg" },
  ],
} as const;
