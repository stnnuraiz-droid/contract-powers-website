/**
 * The two articles (2026-12-11): the old site's /resources/isotrol and /resources/metadata, moved here
 * so the resource cards stop sending readers to the old site (team review). Copied from the old pages
 * (client-rendered, read in a headless browser) word for word, titles in their source case, except the
 * em dashes: the site uses none, so each became a comma, colon, parenthesis or full stop, as the
 * sentence needed. The metadata article's bold numbered lines ("1. Faster Diligence") are subheadings
 * here. Served by app/resources/[slug]/page.tsx; kept out of search until launch like every new page.
 */

type Mark = "strong" | "em";

let keyCounter = 0;
const key = (prefix: string) => `${prefix}${(keyCounter += 1)}`;

/** A text run; `**bold**` and `_italic_` mark a whole run. */
const span = (text: string, marks: Mark[] = []) => ({ _type: "span", _key: key("s"), text, marks });

const block = (style: string, children: ReturnType<typeof span>[], list?: "bullet") => ({
  _type: "block",
  _key: key("b"),
  style,
  markDefs: [],
  children,
  ...(list ? { listItem: list, level: 1 } : {}),
});

const p = (text: string) => block("normal", [span(text)]);
const h2 = (text: string) => block("h2", [span(text)]);
const h3 = (text: string) => block("h3", [span(text)]);
const quote = (text: string) => block("blockquote", [span(text)]);
const bullet = (text: string) => block("normal", [span(text)], "bullet");
const italic = (text: string) => block("normal", [span(text, ["em"])]);
/** A paragraph that opens with a bold lead ("Automated contract intelligence:"). */
const lead = (bold: string, text: string) => block("normal", [span(bold, ["strong"]), span(` ${text}`)]);

const article = (category: string, date: string, heading: string, body: object[]) => ({
  _type: "articleSection",
  _key: "article",
  category,
  date,
  heading,
  body,
  backLink: { label: "All articles", url: "/resources" },
});

export const ISOTROL_SECTIONS = [
  article("Partner announcement", "Sep 2025", "Isotrol Integrates ContractPower to Enhance Bluence Platform with AI-Driven Contract Intelligence", [
    p("ContractPower and Isotrol have partnered to integrate AI-driven contract intelligence directly into Isotrol's Bluence platform, bringing renewable energy closer to complete 360° asset visibility across operations, contracts, and compliance."),
    h2("Why This Matters"),
    p("Renewable energy companies manage hundreds of complex contracts: PPAs, EPC agreements, O&M contracts, interconnection agreements, and more. Until now, the data locked inside these documents lived in silos, disconnected from the operational and financial systems that teams rely on daily."),
    p("With this integration, Bluence users can now surface critical contract data (compliance obligations, key dates, termination rights, and more) directly alongside their asset performance and operational dashboards."),
    h2("What the Integration Enables"),
    p("By embedding ContractPower's AI extraction and compliance tracking capabilities into Bluence, teams gain unified visibility into both operational and contractual risk. Key benefits include:"),
    lead("Automated contract intelligence:", "AI-powered extraction of metadata, compliance items, and key clauses from complex energy contracts."),
    lead("Proactive compliance management:", "ClauseSense identifies actionable obligations and surfaces them as trackable tasks with deadlines and reminders."),
    lead("Portfolio-wide insights:", "FleetSense enables cross-contract comparison across an entire portfolio, answering questions that previously required days of manual review."),
    h2("A Shared Vision"),
    p("Both ContractPower and Isotrol share a commitment to digitizing and modernizing the renewable energy industry. This partnership represents a step toward a future where every dimension of asset management, from turbine performance to contract compliance, is connected, visible, and actionable."),
    italic("Full details of the integration will be shared in the coming weeks. Stay tuned for product announcements and a deeper technical overview."),
  ]),
];

export const METADATA_SECTIONS = [
  article("Deep dive", "Jul 2025", "The Power of Contract Metadata: Why Energy Professionals Can't Afford to Ignore It", [
    p("In the fast-paced world of renewable energy, where every contract underpins a multimillion-dollar asset, understanding the fine print isn't optional. It's mission-critical. And yet, most teams are still stuck manually reviewing legal documents, relying on tribal knowledge and version chaos to track what actually matters. That's where contract metadata comes in."),
    p("At ContractPower, we believe metadata isn't just a back-office administrative feature. It's the key to unlocking speed, clarity, and compliance at scale."),
    h2("What Is Contract Metadata?"),
    p('Contract metadata is structured data extracted from contracts. Think of it as the "CliffsNotes" for your legal documents. Instead of re-reading a 200-page lease or EPC agreement to find key provisions, metadata lets you surface and organize important fields like:'),
    bullet("Commercial operation date deadlines"),
    bullet("Indemnification and insurance requirements"),
    bullet("O&M cost escalation clauses"),
    bullet("Transferability restrictions"),
    bullet("Termination rights and cure periods"),
    bullet("ISO and regulatory reporting obligations"),
    p("And because ContractPower extracts this data automatically using AI trained for renewable energy, you can move from legal guesswork to operational confidence."),
    h2("Why Metadata Matters in Energy"),
    h3("1. Faster Diligence"),
    p("Whether you're acquiring a portfolio or onboarding an EPC partner, metadata gives you immediate insight into risk exposure, timelines, and obligations, without needing to dig through PDFs."),
    h3("2. Proactive Compliance"),
    p('ContractPower\'s metadata powers ClauseSense, our compliance tracker that identifies actionable items, general covenants, and even conditional obligations (think "if a capacity shortfall occurs, then..."). That means you\'re not just storing contracts. You\'re managing them.'),
    h3("3. Cross-Team Clarity"),
    p("From legal to asset management to operations, everyone references contracts. With standardized metadata across your agreements, teams don't need to interpret legalese. They just look up the field they need."),
    h3("4. Goodbye Tribal Knowledge"),
    p('Energy companies often rely on one or two people to "remember" what\'s in the contract. That works until they\'re unavailable, or leave. Contract metadata turns that tribal knowledge into institutional memory.'),
    h3("5. Fleetwide Insights"),
    p("ContractPower lets you compare key fields across your entire contract portfolio: Which assets allow for early termination? Which have annual price escalators? Which have mismatched regulatory reporting obligations? Metadata makes these questions answerable, instantly."),
    h2("Real Impact, Real Numbers"),
    quote("Customers report meaningful time savings on contract review and obligation tracking workflows."),
    bullet("Faster contract review and diligence cycles"),
    bullet("Greater interdepartmental contract visibility"),
    bullet("Significant reduction in compliance risk and missed obligations"),
    h2("Metadata Is the New Must-Have"),
    p("In a world where assets move quickly and regulations change often, metadata is no longer optional. It's foundational. If your team is still searching PDFs and emailing the legal team for answers, it's time to modernize."),
    p("ContractPower doesn't just extract metadata. We structure it around your workflow, categorize it using our industry-specific schema, and make it accessible through powerful tools like ClauseSense."),
  ]),
];

/** The articles' page slugs live under resources/ (the generic one-segment route never serves them). */
export const ARTICLE_SLUG_PREFIX = "resources/";
