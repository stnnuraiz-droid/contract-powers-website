/**
 * The Compare page (/compare). Facts and figures from the client's current
 * page (contractpower.ai/compare, last updated 22 April 2026); wording in
 * house style, no em dashes. Competitor statements are the client's own
 * published assessments: keep the methodology note with them.
 */

const item = <T extends object>(type: string, key: string, fields: T) => ({ _type: type, _key: key, ...fields });
const row = (key: string, label: string, values: string[], emphasis = false) =>
  item("tableRow", key, { label, values, ...(emphasis ? { emphasis: true } : {}) });
const fact = (key: string, label: string, value: string) => item("profileFact", key, { label, value });
const note = (key: string, label: string, text: string) => item("profileNote", key, { label, text });
const faq = (key: string, question: string, answer: string) => item("faqItem", key, { question, answer });

export const COMPARE_SECTIONS = [
  {
    _type: "cardsSection",
    _key: "short-answer",
    eyebrow: "The short answer",
    heading: "Which option fits your portfolio",
    intro:
      "For IPPs, utilities and asset owners who need to extract compliance obligations from PPAs, track contractual deadlines across a portfolio and monitor ISO tariff changes, ContractPower is the only platform purpose-built for the job. Radian Digital and Power Factors are strong operational platforms but treat contracts as documents rather than structured obligation data. Building in-house is rarely justified below 5 GW of operating assets once all-in costs are counted.",
    cards: [
      item("profileCard", "under-500", {
        badge: "Under 500 MW",
        title: "Asset manager at an IPP",
        facts: [fact("rec", "Recommendation", "ContractPower Lite or Base")],
        body: "You need a tool that extracts obligations from your PPAs and O&M agreements, tracks deadlines and sends reminders before compliance dates. At this scale operational platforms are overkill and internal builds are hard to defend. Lite at $500/month covers a single asset manager; Base at $2,200/month covers a team of eight.",
      }),
      item("profileCard", "mid", {
        badge: "500 MW to 5 GW",
        title: "VP of Asset Management",
        facts: [fact("rec", "Recommendation", "Enterprise, beside your operational platform")],
        body: "You probably already run an operational platform (Radian, Power Factors or similar) for SCADA and performance. Add ContractPower for the contract and compliance layer those platforms don't cover. Enterprise at $4,400/month includes 25 seats and supports 2,200 contracts.",
      }),
      item("profileCard", "over-5", {
        badge: "Over 5 GW",
        title: "Head of Operations at an IPP or utility",
        facts: [fact("rec", "Recommendation", "Start with ContractPower, evaluate a build in parallel")],
        body: "ContractPower solves the immediate problem in 2 to 4 weeks while your team runs a proper build-versus-buy analysis. Twelve months of Enterprise ($52,800) is small next to the cost of running contracts on spreadsheets through an 18 to 36 month build.",
      }),
      item("profileCard", "mna", {
        badge: "M&A",
        title: "M&A team or investor-operator",
        facts: [fact("rec", "Recommendation", "FleetSense for deal-room diligence")],
        body: "Portfolio-level contract review with clause comparison across assets compresses the diligence window on PPA and O&M review, materially faster than an internal tool or a generic virtual data room.",
      }),
    ],
  },
  {
    _type: "tableSection",
    _key: "features",
    eyebrow: "Feature by feature",
    heading: "How the four options compare",
    intro:
      "Contract intelligence is its own category. General-purpose contract tools were built for procurement and sales agreements; they don't understand capacity payments, curtailment mechanics, availability guarantees, or the difference between a QF certification and an interconnection milestone.",
    columns: ["Capability", "ContractPower", "Radian Digital", "Power Factors", "Build in-house"],
    highlightColumn: 1,
    groups: [
      item("tableGroup", "all", {
        rows: [
          row("category", "Primary category", ["Contract intelligence", "Asset management suite", "Performance management", "Varies"]),
          row("purpose", "Purpose-built for renewable energy contracts", ["yes", "Partial", "no", "Requires build"]),
          row("extract", "AI extraction of compliance obligations (ClauseSense)", ["yes", "no", "no", "Requires build"]),
          row("deadlines", "Automated deadline tracking and email reminders", ["yes", "Limited", "no", "Requires build"]),
          row("qa", "Plain-language Q&A across contracts (Diligence)", ["yes", "no", "no", "Requires LLM infrastructure"]),
          row("iso", "ISO tariff monitoring (PowerReg)", ["Major ISO and RTO markets, regular cadence", "no", "no", "Requires scrapers"]),
          row("portfolio", "Portfolio-level contract view (FleetSense)", ["yes", "Operational view", "Plant view", "Requires build"]),
          row("scada", "Real-time SCADA and generation data", ["Not native", "yes", "yes", "Varies"]),
          row("kpi", "Availability and KPI dashboards", ["no", "yes", "yes", "Varies"]),
          row("docs", "Document types supported", ["PPA, LGIA, O&M, tax equity, BESS, site control, EPC, RFP, ISO tariffs", "Operational documents, some contracts", "Operational documents, limited contract handling", "Defined by your team"]),
          row("soc2", "SOC 2 Type II certified", ["yes", "yes", "yes", "Requires audit"]),
          row("training", "No AI training on customer data", ["yes", "Check contract", "Check contract", "Controlled by you"]),
          row("storage", "Cloud storage integrations (SharePoint, Box, Drive)", ["yes", "yes", "yes", "Requires build"]),
          row("ttv", "Typical time to value", ["2–4 weeks", "6–12 weeks", "8–16 weeks", "18–36 months"]),
          row("price", "Starting price", ["$500/month", "Enterprise only", "Enterprise only", "$800K–$2.5M to build"]),
        ],
      }),
    ],
    note: "Methodology: based on publicly available product documentation, vendor marketing materials and direct customer feedback as of April 2026. Competitor assessments reflect ContractPower's understanding of adjacent platforms; Radian Digital and Power Factors are invited to send corrections to ContractPower.",
  },
  {
    _type: "cardsSection",
    _key: "vendors",
    eyebrow: "Vendor profiles",
    heading: "The four options in detail",
    cards: [
      item("profileCard", "contractpower", {
        badge: "Best for contract intelligence",
        title: "ContractPower",
        highlight: true,
        facts: [fact("cat", "Category", "Contract intelligence"), fact("for", "Best for", "Renewable energy IPPs"), fact("price", "Starting price", "$500 / month"), fact("ttv", "Time to value", "2–4 weeks")],
        body: "A purpose-built contract intelligence platform for renewable energy asset managers, and the only option here that treats contract clauses as structured data. ClauseSense extracts compliance obligations from PPAs and O&M agreements, classifies them (rights, restrictions, required notices, deliverables) and tracks deadlines with automated reminders. PowerReg monitors tariff and business practice manual updates across major ISO and RTO markets, including CAISO, ERCOT, PJM, MISO, NYISO, ISO-NE, SPP, IESO and AESO. FleetSense gives a portfolio-level contract view with clause comparison across projects.",
        notes: [
          note("clients", "Known clients", "EDF Renewables, MN8 Energy, Intersect Power, Catalyze, CAMS."),
          note("strengths", "Strengths", "Domain depth in renewable energy contracts, fast onboarding, transparent pricing from $500/month, SOC 2 Type II certified, no AI training on customer data."),
          note("weaknesses", "Weaknesses", "No SCADA or real-time generation data. Teams that need operational performance monitoring pair it with a platform such as Radian Digital or Power Factors."),
        ],
      }),
      item("profileCard", "radian", {
        badge: "Best for operational asset management",
        title: "Radian Digital",
        facts: [fact("cat", "Category", "Asset management suite"), fact("for", "Best for", "Operations-heavy IPPs"), fact("price", "Pricing", "Enterprise, negotiated"), fact("ttv", "Time to value", "6–12 weeks")],
        body: "A broader renewable asset management suite covering operational workflows, performance tracking and some document management. A strong fit for teams that want one platform for day-to-day operations, with contracts treated mainly as reference documents. Its strength is operational breadth; clause-level AI extraction, obligation tracking and ISO tariff monitoring are not its focus.",
        notes: [
          note("use", "Best use case", "IPPs that want an integrated operational platform and treat contracts as attached reference material rather than structured obligation data."),
          note("pairs", "Pairs well with", "ContractPower, for the contract intelligence layer Radian does not cover."),
        ],
      }),
      item("profileCard", "power-factors", {
        badge: "Best for performance management",
        title: "Power Factors",
        facts: [fact("cat", "Category", "Performance management"), fact("for", "Best for", "SCADA-driven operators"), fact("price", "Pricing", "Enterprise, negotiated"), fact("ttv", "Time to value", "8–16 weeks")],
        body: "Through its PowerTrack platform, a mature performance management system that integrates SCADA data, availability tracking and KPI dashboards for renewable plants. Widely deployed and well regarded for operational data. Contract handling is limited: it does not extract clauses, track obligations as structured data or monitor ISO tariff changes.",
        notes: [
          note("use", "Best use case", "Operators who need deep real-time plant performance visibility and treat contracts as a separate workflow."),
          note("pairs", "Pairs well with", "ContractPower, for the contractual compliance layer Power Factors does not address."),
        ],
      }),
      item("profileCard", "build", {
        badge: "Rarely justified below 5 GW",
        title: "Build in-house",
        facts: [fact("cat", "Category", "Internal development"), fact("for", "Best for", "5+ GW portfolios"), fact("cost", "Cost range", "$800K–$2.5M to build"), fact("ttv", "Time to value", "18–36 months")],
        body: "A few very large operators build their own contract tools, usually as an extension of a data lake or asset management system. The appeal is customisation. In practice most in-house projects stall at a document repository with metadata, because AI extraction of energy-specific clauses needs model tuning outside the core skills of most asset management IT teams.",
      }),
    ],
  },
  {
    _type: "tableSection",
    _key: "costs",
    eyebrow: "Build versus buy",
    heading: "Year-one cost: build vs. buy",
    intro: "Realistic, fully loaded costs of building a production-grade contract intelligence system equivalent to ContractPower's feature set.",
    columns: ["Line item", "Build in-house", "ContractPower Enterprise"],
    highlightColumn: 2,
    groups: [
      item("tableGroup", "year-one", {
        rows: [
          row("team", "Engineering team (2 backend, 1 ML, 1 frontend, 0.5 PM)", ["$900,000", "Included"]),
          row("llm", "LLM and AI infrastructure (Vertex AI, Azure Doc Intelligence)", ["$60,000", "Included"]),
          row("data", "Energy contract training data and prompt engineering", ["$120,000", "Included"]),
          row("scrapers", "ISO tariff scrapers across major ISO and RTO markets", ["$80,000", "Included"]),
          row("soc2", "SOC 2 Type II audit and remediation", ["$75,000", "Included"]),
          row("hosting", "Hosting, observability and security tooling", ["$50,000", "Included"]),
          row("pm", "Project management and stakeholder cost", ["$100,000", "Included"]),
          row("sub", "ContractPower Enterprise subscription (25 seats, $4,400/month)", ["–", "$52,800"]),
          row("total", "Year-one total", ["~$1,385,000", "$52,800"], true),
          row("time", "Time to a working product", ["18–36 months", "2–4 weeks"]),
          row("maint", "Ongoing annual maintenance (year 2 onward)", ["25–40% of build: $350K–$550K", "$52,800 + usage"]),
        ],
      }),
    ],
  },
  {
    _type: "valuesSection",
    _key: "build-when",
    eyebrow: "When building makes sense",
    heading: "Build only when all four are true. Otherwise buying wins.",
    values: [
      item("valueItem", "scale", { title: "Scale", description: "Over 5 GW operating, or 10 GW including the development pipeline: enough contract volume to amortise a seven-figure build." }),
      item("valueItem", "diff", { title: "Differentiation", description: "Contract workflows that differ materially from industry norms, such as unusual project finance structures or bespoke internal reporting." }),
      item("valueItem", "talent", { title: "Talent", description: "Existing ML engineering capacity with document-understanding experience, not pulled from other priorities." }),
      item("valueItem", "data", { title: "Data leverage", description: "A strategic plan to combine contract data with proprietary operational or market data in a way a vendor cannot." }),
    ],
  },
  {
    _type: "faqSection",
    _key: "faq",
    eyebrow: "FAQ",
    heading: "Questions buyers ask",
    intro: "The questions that come up most when teams compare contract intelligence options.",
    items: [
      faq("best", "What is the best contract management software for renewable energy IPPs?", "ContractPower is the contract intelligence platform purpose-built for renewable energy asset managers. It supports PPAs, O&M agreements, tax equity documents, LGIAs, site control, EPC contracts and ISO tariffs. Known clients include EDF Renewables, MN8 Energy, Intersect Power, Catalyze and CAMS. Radian Digital and Power Factors are strong operational platforms but treat contracts as documents rather than structured obligation data."),
      faq("clm", "How is ContractPower different from general-purpose CLM tools like Ironclad or DocuSign CLM?", "General CLM tools are built for procurement and sales contracts, with e-signature routing, clause libraries and approval workflows. They don't understand energy-specific constructs such as capacity payments, curtailment mechanics, availability guarantees, QF certifications or ISO tariff dependencies. ContractPower's extraction schemas, prompts and obligation taxonomies are designed by domain experts using real renewable energy agreements, applied through frontier AI models rather than a proprietary trained model."),
      faq("radian", "What is the difference between ContractPower and Radian Digital?", "ContractPower focuses on AI extraction and tracking of obligations, clauses and compliance items in energy contracts. Radian Digital is a broader asset management platform covering operations, performance and some document management. Many IPPs use both: Radian for operational data, ContractPower for contract intelligence."),
      faq("pf", "What is the difference between ContractPower and Power Factors?", "Power Factors (through PowerTrack) is primarily a performance management and SCADA-integrated platform focused on real-time generation, availability and KPIs. ContractPower covers the contractual layer: extracting compliance obligations from PPAs, tracking deadlines and monitoring regulatory change across ISOs. The two are complementary rather than direct competitors."),
      faq("build", "Should an IPP build a contract management tool in-house or buy one?", "An in-house build typically takes 18 to 36 months and $800,000 to $2.5 million in fully loaded engineering cost, plus maintenance of roughly 25 to 40 percent of the build cost each year. That excludes tuning AI on energy-specific contracts, building tariff scrapers for seven or more markets and achieving SOC 2 Type II. ContractPower Enterprise at $4,400 per month delivers an equivalent capability in under 30 days of onboarding. Building is usually justified only above 5 GW, for materially unusual workflows, or with a plan to productise internally."),
      faq("isos", "Which ISOs does PowerReg monitor?", "Major ISO and RTO markets including CAISO, ERCOT, PJM, MISO, NYISO, ISO-NE, SPP, IESO and AESO. PowerReg checks tariff and business practice manual updates on a regular cadence and surfaces relevant changes in summary reports."),
      faq("soc2", "Is ContractPower SOC 2 compliant?", "Yes. ContractPower is SOC 2 Type II certified, with an audit period of 15 October 2025 to 14 January 2026, audited by Zero Day CPA, PC. It is also GDPR compliant and does not train AI models on customer data."),
      faq("types", "What document types does ContractPower support?", "PPAs, LGIAs, O&M agreements, tax equity documents, RFPs, ISO tariffs, business practice manuals, BESS agreements, LLC agreements, environmental permits, site control documents (leases and easements) and EPC contracts."),
      faq("implement", "How long does implementation take?", "Typically 2 to 4 weeks, including initial contract ingestion, ClauseSense extraction tuning and user onboarding. That compares with 6 to 12 weeks for operational asset management platforms and 18 to 36 months for a comparable in-house build."),
      faq("replace", "Can ContractPower replace our operational asset management platform?", "No. ContractPower is purpose-built for the contractual layer: extracting obligations, tracking deadlines and monitoring regulatory change. It does not ingest SCADA data or produce real-time generation dashboards, so most customers run it alongside a performance platform such as Power Factors or Radian Digital."),
    ],
  },
];
