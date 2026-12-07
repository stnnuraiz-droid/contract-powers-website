/**
 * Platform features tour (round 3 of .claude/plans/inprogress/client-gap-sections.md).
 * Facts come from the client's current site (contractpower.ai: platform grid, the
 * feature deep dives and the executive insights section); wording is ours, sentence
 * case, no em dashes. Agents and amendments carry only what the client publishes.
 */

import { DEMO_BOOKING_URL, FREE_AUDIT_PATH } from "../../constants/site-links";

const item = <T extends object>(type: string, key: string, fields: T) => ({ _type: type, _key: key, ...fields });
const point = (key: string, title: string, text: string) => item("featureTourPoint", key, { title, text });

export const FEATURE_TOUR = {
  _type: "featureTourSection",
  _key: "featureTour",
  eyebrow: "Platform features",
  heading: "Every tool your contract workflow needs.",
  intro:
    "Built by renewable energy people who lived inside PPAs, LGIAs and ISO tariffs, not legal tech generalists reading about the industry from outside.",
  previewBadge: "Illustrative data",
  moreLabel: "How it works",
  features: [
    item("featureTourItem", "clausesense", {
      navLabel: "ClauseSense",
      category: "AI engine",
      title: "Finds the obligations generic AI misses.",
      summary: "Pulls every obligation out of every contract: notice windows, renewal deadlines, cure periods and payment milestones.",
      body: "Generic AI reads a contract the way a first-year associate does, word by word, without knowing what matters in energy. ClauseSense's schemas, prompts and obligation taxonomies were designed by domain experts using real PPAs, LGIAs, BESSAs and O&M agreements, so it understands how obligations are drafted, triggered and managed across an asset's life.",
      points: [
        point("p1", "Purpose-built search.", "Goes beyond semantic search to find the obligations standard language models miss in energy contracts."),
        point("p2", "Energy workflows built in.", "PPA settlement terms, bonding obligations, O&M fee structures, LGIA interconnection milestones and BESSA performance guarantees."),
        point("p3", "Four types, sorted for you.", "Every item is tagged as a right, a restriction, a required notice or a deadline, so your team sees what needs action."),
        point("p4", "Cited to the paragraph.", "Every answer points to the exact section and page, not a summary."),
        point("p5", "Frontier AI models underneath.", "Including models that score in the top percentiles on legal reasoning benchmarks, applied to energy contract work."),
      ],
      tags: ["PPA, LGIA, BESSA, O&M", "Clause citations", "Frontier AI models"],
      preview: "clauseSense",
      link: { label: "See it read a real contract", url: "#demo" },
    }),
    item("featureTourItem", "tracker", {
      navLabel: "Tracker",
      category: "Obligation tracking",
      title: "Turns obligations into owners, tasks and reminders.",
      summary: "Every extracted obligation becomes a scheduled task with a named owner and email reminders before anything slips.",
      body: "Obligations don't manage themselves. The Tracker is ContractPower's operational core, where extracted obligations become scheduled tasks, named owners and automatic reminders. It's the difference between knowing you have a 30-day cure window and actually meeting it.",
      points: [
        point("p1", "Items, tasks and calendar.", "Full obligation detail, the work broken into tasks, and a calendar of everything due by date."),
        point("p2", "Owner and assignee.", "Separate the person accountable from the person doing the work. Both get the reminders."),
        point("p3", "Up to three reminders.", "Set the windows per task, for example 30 days, 7 days and 1 day, tuned to each obligation type."),
        point("p4", "Anchored to milestones.", "Tasks schedule from COD, the effective date or the takeover date, and move when those dates change."),
        point("p5", "Report with precision.", "Every item carries its category, priority, party and recurrence, ready to filter."),
      ],
      tags: ["Items, tasks, calendar", "Auto-reschedule", "Milestone anchors"],
      preview: "tracker",
      link: { label: "Check your list with a free audit", url: FREE_AUDIT_PATH },
    }),
    item("featureTourItem", "files", {
      navLabel: "File manager",
      category: "Document management",
      title: "Organized the way energy portfolios actually work.",
      summary: "A project-first library with custom columns, bulk assignment and changes that carry through every linked record.",
      body: "Your contracts don't belong in a folder called 2024 Q3 misc. The File manager files every document by project, then entity, then contract, so you can upload, categorize, assign and search the whole library without digging through email or SharePoint.",
      points: [
        point("p1", "Project first.", "Every file sits in a project, entity and contract chain, not a generic folder tree."),
        point("p2", "Sorted on upload.", "AI detects the document type (PPA, LGIA, O&M, lease, EPC, ICA, BESSA) and assigns an ID. You confirm or override."),
        point("p3", "Your columns.", "Choose the metadata your team needs. The project always stays the primary anchor."),
        point("p4", "Changes cascade.", "Rename or delete a project and every entity and contract under it updates in ClauseSense and the Tracker."),
        point("p5", "Amendments caught.", "A new upload that amends an existing contract is flagged for review before it replaces the record."),
      ],
      tags: ["Project hierarchy", "Auto-categorization", "Cascade updates"],
      preview: "fileManager",
    }),
    item("featureTourItem", "diligence", {
      navLabel: "Diligence module",
      category: "Due diligence",
      title: "Ask one question across a hundred contracts.",
      summary: "Load up to 100 PDFs at once and get sourced answers with exact clause and page citations.",
      body: "Stop reading contracts one at a time. Load up to 100 PDFs at once and ask anything across all of them, with sourced, paragraph-level answers every time.",
      points: [
        point("p1", "100 PDFs in one session.", "Load a whole acquisition library and question it at once."),
        point("p2", "Paragraph and definition tools.", "Drill into the exact source text, including the defined terms it relies on."),
        point("p3", "Answers framed for your role.", "Asset manager, legal or finance, so every answer is ready to act on."),
        point("p4", "Built for deal work.", "M&A diligence, portfolio acquisitions, asset onboarding, RFP reviews, tax equity closes and legal review."),
      ],
      tags: ["100 PDFs at once", "Clause citations", "Exportable reports"],
      preview: "diligence",
      link: { label: "Bring a data room to your demo", url: "#demo" },
    }),
    item("featureTourItem", "powerreg", {
      navLabel: "PowerReg",
      category: "Regulatory intelligence",
      title: "ISO tariffs in plain language, tied to your contracts.",
      summary: "Major U.S. ISO and RTO tariffs, searchable in plain language, with each change traced to the contracts it touches.",
      body: "ISO tariffs change without warning, run to thousands of pages and directly affect your contract obligations. PowerReg monitors the major ISO tariffs and surfaces relevant changes on a regular cadence, so you can search them in plain language and see how a rule change cascades into your agreements.",
      points: [
        point("p1", "Major ISO coverage.", "Including CAISO, ERCOT, PJM, MISO, SPP, NYISO and ISO-NE, expanding as customers need."),
        point("p2", "Tariff to contract.", "See exactly which of your contracts a new tariff provision affects."),
        point("p3", "Plain-language search.", "Ask in your own words and get cited answers tied to the source provision."),
      ],
      tags: ["Major ISO coverage", "Plain-language search", "Tariff cross-reference"],
      preview: "powerReg",
    }),
    item("featureTourItem", "agents", {
      navLabel: "Pre-made agents",
      category: "AI workflows",
      title: "One-click workflows, no prompting.",
      summary: "Ready-made AI workflows for energy contracts, run on one contract, one project or the whole portfolio.",
      body: "Pre-built AI workflows for energy contracts, ready to run without writing a prompt. Point one at a single contract, a project or your entire portfolio and export what it finds.",
      points: [
        point("p1", "Made for energy work.", "Obligation extraction, fleet-wide pricing comparison, risk flag reports and change-in-law analysis."),
        point("p2", "Any scope.", "One contract, one project or the whole fleet."),
        point("p3", "Reports to share.", "Export the results when the run finishes."),
      ],
      tags: ["One-click workflows", "Fleet-wide runs", "Exportable reports"],
      preview: "agents",
    }),
    item("featureTourItem", "executive", {
      navLabel: "Executive dashboard",
      category: "Executive insights",
      title: "Portfolio compliance at a glance.",
      summary: "Compliance rate, overdue and at-risk items for every project in one leadership view, with drilldown to the clause.",
      body: "Stop emailing asset managers for status updates. The Executive dashboard gives leadership always-current compliance across every project, obligation and deadline, one click from the source clause.",
      points: [
        point("p1", "KPI strip.", "Compliance rate, overdue count, mean time to complete and at-risk obligations, always live."),
        point("p2", "Compliance by project.", "Looks ahead by default, with the look back one click away. Filter by project, obligation type and time horizon."),
        point("p3", "Critical exceptions first.", "Overdue and at-risk items rise to the top, each one click from the exact obligation and clause."),
      ],
      tags: ["KPI strip", "Compliance by project", "Drilldown"],
      preview: "executive",
      link: { label: "Book a walkthrough", url: DEMO_BOOKING_URL },
    }),
  ],
  extras: [
    item("featureTourExtra", "riskMatrix", {
      tone: "new",
      icon: "riskMatrix",
      badge: "New",
      title: "Due diligence risk matrix",
      summary: "Turn a target's data room into a scored risk register: red, yellow and green across the contract stack, cited to the clause and assigned to an owner.",
      tags: ["Red, yellow, green", "Source-cited", "Named owners"],
      link: { label: "See the risk matrix", url: "#diligence" },
    }),
    item("featureTourExtra", "amendments", {
      tone: "roadmap",
      icon: "amendments",
      badge: "On the roadmap",
      title: "Amendment management",
      summary: "Track every amendment as contracts change, linked to the File manager and carried into the Tracker and obligation calendar without re-extraction.",
      tags: ["Amendment tracking", "Redlining", "Change in law"],
    }),
  ],
};
