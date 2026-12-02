/**
 * Content for the sections and fields added in the client-site gap round
 * (.claude/plans/inprogress/client-gap-sections.md). Facts come from the
 * client's current site (contractpower.ai); wording is ours, sentence case,
 * no em dashes. Used by `seed-home.ts` (full seed) and
 * `patch-home-additions.ts` (append-only patch of the live dataset).
 */

const item = <T extends object>(type: string, key: string, fields: T) => ({ _type: type, _key: key, ...fields });

/** New page-builder sections, in the order they are appended to `sections[]`. */
export const NEW_SECTIONS = [
  {
    _type: "diligenceSection",
    _key: "diligence",
    eyebrow: "Due diligence",
    badge: "New",
    heading: "Acquisition diligence in minutes, not months.",
    intro:
      "Drop in the target's data room. The Due Diligence Risk Matrix returns a scored, assigned and source-cited risk register across every contract, so outside counsel stops rebuilding the same checklist on each deal.",
    ratings: [
      item("riskRating", "red", { tone: "red", label: "Red: deal issue.", description: "Needs a price adjustment, an indemnity or a walk-away." }),
      item("riskRating", "yellow", { tone: "yellow", label: "Yellow: diligence gap.", description: "Flagged, assigned and tracked until it closes." }),
      item("riskRating", "green", { tone: "green", label: "Green: clean.", description: "Confirmed, with the clause that proves it." }),
    ],
    points: [
      item("diligencePoint", "p1", {
        title: "Every risk scored on sight",
        description: "Red, yellow and green across the whole portfolio, so the IC memo writes itself and nobody debates what medium risk means.",
      }),
      item("diligencePoint", "p2", {
        title: "Choose your lens first",
        description: "Buyer, lender, legal, asset management or EPC. Each view surfaces the questions that role cares about, from one document set.",
      }),
      item("diligencePoint", "p3", {
        title: "Assign it, track it, close it",
        description: "Every open item gets a named owner, a status and a due date, so you always know what is holding up the deal.",
      }),
      item("diligencePoint", "p4", {
        title: "Built for energy contracts",
        description: "Question sets tuned to PPAs, LGIAs, O&M, EPC, tax equity, site control, LLC agreements and environmental. It knows what a curtailment cap is.",
      }),
      item("diligencePoint", "p5", {
        title: "Milestone-aware",
        description: "Items open and close against NTP, mechanical completion, COD and recurring obligations, carrying the matrix from close into operations.",
      }),
      item("diligencePoint", "p6", {
        title: "Nothing quietly disappears",
        description: "Closed items keep their status and the reason they closed, so lenders and counsel get a full audit trail.",
      }),
    ],
    stepsHeading: "How it works",
    steps: [
      item("diligenceStep", "s1", { text: "Upload the target's data room." }),
      item("diligenceStep", "s2", { text: "ContractPower matches risk templates to each contract type." }),
      item("diligenceStep", "s3", { text: "Every item is scored red, yellow or green, citing the exact clause." }),
      item("diligenceStep", "s4", { text: "Review, assign and export." }),
    ],
    cta: { label: "See the risk matrix in a demo", url: "#demo" },
  },
  {
    _type: "comparisonSection",
    _key: "comparison",
    eyebrow: "Why ContractPower",
    heading: "Not another generic legal AI.",
    intro: "General-purpose tools can't tell an LGIA from a tariff. ContractPower was built for one industry, by people who worked in it.",
    oursLabel: "ContractPower",
    genericLabel: "Generic legal AI",
    manualLabel: "Manual review",
    rows: [
      item("comparisonRow", "r1", { capability: "Reads PPAs, LGIAs and BESSAs natively", ours: "yes", generic: "partial", manual: "no" }),
      item("comparisonRow", "r2", { capability: "Major ISO and RTO tariffs built in", ours: "yes", generic: "no", manual: "no" }),
      item("comparisonRow", "r3", { capability: "Obligation calendar and reminders, extracted for you", ours: "yes", generic: "no", manual: "manual" }),
      item("comparisonRow", "r4", { capability: "Cross-contract comparison across the portfolio", ours: "yes", generic: "no", manual: "no" }),
      item("comparisonRow", "r5", { capability: "Executive compliance dashboard", ours: "yes", generic: "no", manual: "no" }),
      item("comparisonRow", "r6", { capability: "No training on your contracts", ours: "yes", generic: "no", manual: "yes" }),
    ],
  },
  {
    _type: "planComparisonSection",
    _key: "planComparison",
    heading: "Compare every feature",
    plans: ["Lite", "Base", "Enterprise"],
    groups: [
      item("planComparisonGroup", "g1", {
        title: "Contract management",
        rows: [
          item("planComparisonRow", "storage", { feature: "Contracts stored", values: ["210", "600", "Unlimited"] }),
          item("planComparisonRow", "seats", { feature: "Editor seats", values: ["1–3", "8", "Unlimited"] }),
          item("planComparisonRow", "viewers", { feature: "View-only users", values: ["yes", "yes", "yes"] }),
          item("planComparisonRow", "pdf", { feature: "Deal summary PDF export", values: ["yes", "yes", "yes"] }),
        ],
      }),
      item("planComparisonGroup", "g2", {
        title: "AI features",
        rows: [
          item("planComparisonRow", "qa", { feature: "Plain-language contract Q&A", values: ["yes", "yes", "yes"] }),
          item("planComparisonRow", "cite", { feature: "Clause-level citations", values: ["yes", "yes", "yes"] }),
          item("planComparisonRow", "cross", { feature: "Cross-contract comparison", values: ["no", "yes", "yes"] }),
          item("planComparisonRow", "risk", { feature: "Portfolio risk analysis and AI flags", values: ["no", "yes", "yes"] }),
          item("planComparisonRow", "exec", { feature: "Executive compliance dashboard", values: ["no", "yes", "yes"] }),
          item("planComparisonRow", "agents", { feature: "Pre-made AI agents", values: ["no", "yes", "yes"] }),
        ],
      }),
      item("planComparisonGroup", "g3", {
        title: "ISO tariff access",
        rows: [
          item("planComparisonRow", "iso", { feature: "Tariff search across major ISO and RTO markets", values: ["no", "yes", "yes"] }),
          item("planComparisonRow", "plain", { feature: "Plain-language tariff search", values: ["no", "yes", "yes"] }),
          item("planComparisonRow", "xref", { feature: "Tariff-to-contract cross-reference", values: ["no", "yes", "yes"] }),
        ],
      }),
      item("planComparisonGroup", "g4", {
        title: "Security and administration",
        rows: [
          item("planComparisonRow", "aes", { feature: "AES-256 encryption", values: ["yes", "yes", "yes"] }),
          item("planComparisonRow", "sso", { feature: "SSO / SAML", values: ["no", "no", "yes"] }),
          item("planComparisonRow", "audit", { feature: "Audit logs", values: ["no", "no", "yes"] }),
          item("planComparisonRow", "api", { feature: "REST API access", values: ["no", "no", "yes"] }),
          item("planComparisonRow", "csm", { feature: "Dedicated customer success manager", values: ["no", "no", "yes"] }),
        ],
      }),
    ],
  },
  {
    _type: "storySection",
    _key: "story",
    eyebrow: "Our story",
    heading: "Born on a 482 MW project.",
    quote: "There has to be a better way.",
    paragraphs: [
      "Bryan Villano was managing 19 active projects when construction delays on a 482 MW solar development turned into a full legal crisis. That one project carried 9 PPAs, and knowing what the team could and could not do meant reviewing more than 14,000 pages of contracts, LGIAs and ISO tariffs.",
      "Outside counsel took weeks and cost a fortune, while every answer was already sitting inside the documents. Nobody was building contract intelligence for energy specifically, so Bryan built it.",
      "Before ContractPower, Bryan spent a decade in asset management at EDF Renewables and Clearway Energy. Every product decision comes from that operating experience.",
    ],
    founderName: "Bryan Villano",
    founderRole: "Founder & CEO, ContractPower",
    founderFormerly: "Formerly EDF Renewables · Clearway Energy",
    founderInitials: "BV",
    founderLink: { label: "Bryan on LinkedIn", url: "https://www.linkedin.com/in/bryanvillano/" },
    timeline: [
      item("storyMilestone", "t1", {
        period: "10 years in the field",
        title: "Asset management at EDF Renewables and Clearway Energy",
        description: "Hundreds of MW of wind, solar and storage across the U.S., and the same contract review pain on every deal.",
      }),
      item("storyMilestone", "t2", {
        period: "The breaking point",
        title: "19 projects · 482 MW · 9 PPAs · 14,000+ pages",
        description: "Construction delays set off a cascade of contract reviews, weeks of outside counsel and costs that should not exist.",
      }),
      item("storyMilestone", "t3", {
        period: "2022",
        title: "ContractPower is born",
        description: "An internal tool built to answer one question about one PPA. Peers in energy saw it and wanted it straight away.",
      }),
      item("storyMilestone", "t4", {
        period: "Today",
        title: "Trusted by renewable energy teams",
        description: "Serving asset managers, developers and advisors across the U.S. renewable sector, and focused only on energy.",
      }),
    ],
    stats: [
      item("storyStat", "s1", { value: "19", label: "Active projects when the need became clear" }),
      item("storyStat", "s2", { value: "482 MW", label: "Solar project that started it" }),
      item("storyStat", "s3", { value: "14K+", label: "Pages of PPAs, LGIAs and tariffs reviewed by hand" }),
      item("storyStat", "s4", { value: "100%", label: "Focused on renewable energy" }),
    ],
  },
  {
    _type: "valuesSection",
    _key: "values",
    eyebrow: "What we stand for",
    heading: "Four things we won't compromise on.",
    values: [
      item("valueItem", "v1", {
        title: "Industry depth beats general intelligence",
        description: "A model trained on millions of generic contracts still misses the nuance of an LGIA or a BESS tolling agreement. Our understanding is built from the ground up for energy.",
      }),
      item("valueItem", "v2", {
        title: "Your data is never our product",
        description: "We never train models on your contracts. Energy agreements are confidential and commercially sensitive, and we treat them that way: SOC 2 Type II and GDPR compliant.",
      }),
      item("valueItem", "v3", {
        title: "Speed matters for the energy transition",
        description: "Every week a project waits in legal review is a week it isn't generating clean energy. We measure impact in projects that reach the finish line sooner.",
      }),
      item("valueItem", "v4", {
        title: "AI should support your team, not replace it",
        description: "The best energy lawyers and asset managers bring judgment no AI can replicate. We give them back the time to use it.",
      }),
    ],
  },
  {
    _type: "resourcesSection",
    _key: "resources",
    eyebrow: "Resources",
    heading: "Notes from the field.",
    intro: "Perspectives from renewable energy professionals on contracts, compliance and the AI changing how deals get done.",
    allLink: { label: "All articles", url: "https://contractpower.ai/resources/" },
    articles: [
      item("resourceArticle", "isotrol", {
        category: "Partnership",
        date: "Sep 2025",
        title: "Isotrol integrates ContractPower into the Bluence platform",
        summary: "Contract intelligence joins Bluence, bringing renewable operators closer to one view of operations, contracts and compliance.",
        url: "https://contractpower.ai/resources/isotrol",
      }),
      item("resourceArticle", "metadata", {
        category: "Deep dive",
        date: "Jul 2025",
        title: "The power of contract metadata",
        summary: "Why structured data extraction changes how energy teams manage 200-page contracts at portfolio scale.",
        url: "https://contractpower.ai/resources/metadata",
      }),
    ],
    socialTitle: "ContractPower on LinkedIn",
    socialText: "Product updates and commentary on AI in renewable energy, from people who have managed the contracts.",
    socialLink: { label: "Follow on LinkedIn", url: "https://www.linkedin.com/company/contractpower/" },
  },
];

/** New fields on existing sections, keyed by section `_type` (set only where missing). */
export const NEW_FIELDS: Record<string, Record<string, unknown>> = {
  heroSection: {
    secondaryLink: { label: "Or start with a free obligation audit", url: "#audit" },
  },
  audienceSection: {
    moreRolesHeading: "Also built for",
    moreRoles: [
      item("audienceRole", "tax-equity", {
        role: "Tax equity & lenders",
        description: "Defined terms cascade across tax equity, sponsor equity and loan documents. Cross-reference them before closing, not after.",
      }),
      item("audienceRole", "epc-om", {
        role: "EPC & O&M teams",
        description: "From NTP to operations, contracts govern every milestone, performance guarantee and operating obligation. Keep them on one tracked schedule.",
      }),
      item("audienceRole", "land", {
        role: "Land teams",
        description: "Dozens of leases, easements and option agreements per project, each with its own renewal rights and notice terms. See them before deadlines pass.",
      }),
    ],
  },
  securitySection: {
    facts: [
      item("securityFact", "encryption", { label: "Encryption at rest and in transit", value: "AES-256" }),
      item("securityFact", "gdpr", { label: "Data protection", value: "GDPR compliant" }),
      item("securityFact", "uptime", { label: "Uptime SLA", value: "99.9%" }),
      item("securityFact", "retention", { label: "Data retention", value: "You decide" }),
    ],
  },
  demoFormSection: {
    interestLabel: "I'd like",
    demoOption: "A demo",
    auditOption: "A free obligation audit",
    auditNote:
      "Send us one project's contracts and your current obligation list. Within 72 hours we show you every obligation, what your list missed and the clause behind each one. You keep the results either way.",
    auditSubmitLabel: "Request my free audit",
  },
};
