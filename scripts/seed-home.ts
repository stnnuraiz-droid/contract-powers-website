/**
 * Seeds the Contract Power dataset: navigation, footer, settings
 * (singletons with fixed ids) and the `home` page with its sections.
 * Content comes from the Figma dark frame 82:134 (docs/figma-analysis.md).
 *
 * Run: npm run seed:home            (dataset from .env.local)
 *      npm run seed:home:dev        (--dataset=development)
 * Needs SANITY_API_WRITE_TOKEN (Editor) in .env.local — never committed.
 * Re-runnable: createOrReplace on stable ids; images are re-used by
 * filename lookup before uploading.
 */
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";

import { createClient } from "@sanity/client";
import { config as loadEnv } from "dotenv";

import { NEW_FIELDS, NEW_SECTIONS } from "./content/home-additions";
import { syncPages } from "./lib/sync-pages";

loadEnv({ path: ".env.local" });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const datasetArg = process.argv.find((arg) => arg.startsWith("--dataset="));
const dataset = datasetArg?.split("=")[1] ?? process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId) throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is not set (.env.local).");
if (!token) throw new Error("SANITY_API_WRITE_TOKEN is not set (.env.local). Create an Editor token at sanity.io/manage → API → Tokens.");

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2025-05-05",
  useCdn: false,
});

interface ImageRef {
  _type: "image";
  asset: { _type: "reference"; _ref: string };
  alt?: string;
}

async function uploadImage(relPath: string, alt: string): Promise<ImageRef> {
  const absPath = path.resolve(relPath);
  if (!existsSync(absPath)) throw new Error(`Asset not found: ${absPath}`);
  const filename = path.basename(absPath);

  const existing = await client.fetch<{ _id: string } | null>(
    `*[_type == "sanity.imageAsset" && originalFilename == $filename][0]{_id}`,
    { filename },
  );
  const assetId = existing?._id ?? (await client.assets.upload("image", createReadStream(absPath), { filename }))._id;

  return { _type: "image", asset: { _type: "reference", _ref: assetId }, alt };
}

/** Adds the client-gap fields (scripts/content/home-additions.ts) to the matching Figma sections. */
function withNewFields<T extends { _type: string }>(sections: T[]): T[] {
  return sections.map((section) => ({ ...section, ...(NEW_FIELDS[section._type] ?? {}) }));
}

async function run() {
  console.log(`Seeding project ${projectId}, dataset "${dataset}"…`);

  const logo = await uploadImage("assets/brand/contractpower-logo-white.svg", "Contract Power");
  const heroPhoto = await uploadImage(
    "assets/figma-refs/hero/hero-full.png",
    "Aerial view of wind turbines and solar fields",
  );
  const aboutTeams = await uploadImage(
    "assets/figma-refs/about/teams.jpg",
    "Team discussing contracts in an office",
  );
  const aboutSolar = await uploadImage(
    "assets/figma-refs/about/solar.jpg",
    "Solar panel field in low sun",
  );
  const aboutWind = await uploadImage(
    "assets/figma-refs/about/wind.jpg",
    "Wind turbines on a coastal ridge",
  );
  const customerLogos = await Promise.all(
    [
      { key: "arevon", name: "Arevon", file: "arevon.svg" },
      { key: "madison", name: "Madison Energy Infrastructure", file: "madison-energy.png" },
      { key: "catalyze", name: "Catalyze", file: "catalyze.png" },
      { key: "envision", name: "Envision", file: "envision.png" },
      // From the Figma file's second (hidden) logo row, cut out onto transparency.
      { key: "cams", name: "CAMS (Consolidated Asset Management Services)", file: "cams.png" },
      { key: "clean-energy-counsel", name: "Clean Energy Counsel", file: "clean-energy-counsel.png" },
    ].map(async ({ key, name, file }) => ({
      _key: key,
      _type: "customerLogo",
      name,
      logo: await uploadImage(`assets/figma-refs/logos/${file}`, name),
    })),
  );
  // No dashboard image: the client's real dashboard is confidential, and the Platform
  // section now renders an illustrative HTML product view (components/sections/product/).
  const videoPoster = await uploadImage(
    "assets/figma-refs/video/solar-poster.jpg",
    "Rows of solar panels seen from above",
  );
  const audiencePhotos = {
    asset: await uploadImage("assets/figma-refs/audience/asset-management.jpg", "Technician checking a solar array on a tablet at sunset"),
    mna: await uploadImage("assets/figma-refs/audience/mna-development.jpg", "Development team reviewing a wind farm model"),
    legal: await uploadImage("assets/figma-refs/audience/legal-finance.jpg", "Reviewing contract documents with a calculator"),
  };
  const edfLogo = await uploadImage("assets/figma-refs/logos/edf.png", "EDF");
  const integrationLogos = await Promise.all(
    [
      { key: "google-drive", name: "Google Drive", file: "google-drive.svg" },
      { key: "sharepoint", name: "SharePoint", file: "sharepoint.svg" },
      { key: "box", name: "Box", file: "box.svg" },
      { key: "outlook", name: "Outlook", file: "outlook.svg" },
      { key: "sso", name: "SSO / SAML", file: "sso-saml.svg" },
      { key: "api", name: "REST API", file: "rest-api.png" },
    ].map(async ({ key, name, file }) => ({
      _key: key,
      _type: "integration",
      name,
      logo: await uploadImage(`assets/figma-refs/integrations/${file}`, name),
    })),
  );
  const demoPhoto = await uploadImage("assets/figma-refs/demo/energy-team.jpg", "Energy professional reviewing site plans");
  console.log("Images ready.");

  const tx = client.transaction();

  tx.createOrReplace({
    _id: "navigation",
    _type: "navigation",
    title: "Main navigation",
    items: [
      { _key: "platform", _type: "navItem", label: "Platform", url: "#platform", openInNewTab: false },
      { _key: "solutions", _type: "navItem", label: "Solutions", url: "#solutions", openInNewTab: false },
      { _key: "pricing", _type: "navItem", label: "Pricing", url: "#pricing", openInNewTab: false },
    ],
  });

  tx.createOrReplace({
    _id: "footer",
    _type: "footer",
    title: "Footer",
    brandDescription: "Contract intelligence for the people behind clean energy.",
    ctaLabel: "Book a demo",
    ctaUrl: "#demo",
    columns: [
      {
        _key: "platform",
        _type: "footerColumn",
        heading: "PLATFORM",
        links: [
          { _key: "features", _type: "footerLink", label: "Features", url: "#platform", openInNewTab: false },
          { _key: "solutions", _type: "footerLink", label: "Solutions", url: "#solutions", openInNewTab: false },
          { _key: "pricing", _type: "footerLink", label: "Pricing", url: "#pricing", openInNewTab: false },
        ],
      },
      {
        _key: "company",
        _type: "footerColumn",
        heading: "COMPANY",
        links: [
          { _key: "resources", _type: "footerLink", label: "Resources", url: "#platform", openInNewTab: false },
          { _key: "security", _type: "footerLink", label: "Security", url: "#security", openInNewTab: false },
          { _key: "contact", _type: "footerLink", label: "Contact", url: "#demo", openInNewTab: false },
        ],
      },
      {
        _key: "get-started",
        _type: "footerColumn",
        heading: "GET STARTED",
        links: [
          { _key: "demo", _type: "footerLink", label: "Book a Demo", url: "#demo", openInNewTab: false },
          { _key: "login", _type: "footerLink", label: "Log in", url: "#", openInNewTab: false },
        ],
      },
    ],
    bottomText: "© 2026 ContractPower. All rights reserved.",
    legalLinks: [
      { _key: "privacy", _type: "footerLink", label: "Privacy Policy", url: "#" },
      { _key: "terms", _type: "footerLink", label: "Terms of Use", url: "#" },
    ],
  });

  tx.createOrReplace({
    _id: "settings",
    _type: "settings",
    title: "Contract Power",
    description: "Contract intelligence for the people behind clean energy.",
    logo,
    contactEmail: "",
    headerCtaLabel: "Book a demo",
    headerCtaUrl: "#demo",
    loginUrl: "#",
    navigation: { _type: "reference", _ref: "navigation" },
    footer: { _type: "reference", _ref: "footer" },
  });

  tx.createOrReplace({
    _id: "page-home",
    _type: "page",
    title: "Home",
    slug: { _type: "slug", current: "home" },
    seo: {
      metaTitle: "Contract Power | AI contract intelligence for renewable energy",
      metaDescription:
        "Understand your agreements. Track what matters. Give your energy portfolio a clearer path forward.",
      allowSearchEngineIndexing: true,
      includeInSitemap: true,
    },
    publishedAt: new Date().toISOString(),
    // The Figma sections, extended with the client-gap fields, then the client-gap sections.
    sections: [
      ...withNewFields([
      {
        _key: "hero",
        _type: "heroSection",
        eyebrow: "AI CONTRACT INTELLIGENCE",
        heading: "Your partner\nfor renewable\nenergy contracts.",
        subheading:
          "Understand your agreements. Track what matters. Give your energy portfolio a clearer path forward.",
        primaryCta: { label: "See the platform", url: "#platform" },
        stats: [
          { _key: "soc2", _type: "stat", value: "SOC 2", label: "Type II certified" },
          { _key: "cited", _type: "stat", value: "CITED", label: "Answers with sources" },
          { _key: "trial", _type: "stat", value: "14 DAYS", label: "Base plan trial" },
        ],
        backgroundImage: heroPhoto,
      },
      {
        _key: "about",
        _type: "aboutCollageSection",
        eyebrow: "PURPOSE-BUILT FOR ENERGY",
        heading: "Built for the\npeople behind\nclean energy.",
        paragraphs: [
          "Your portfolio runs on agreements. ContractPower brings the important language, obligations and risks into a workflow your team can actually use.",
          "For asset managers, deal teams, legal and finance, working across solar, wind and storage.",
        ],
        cta: { label: "Explore ContractPower", url: "#platform" },
        featureImage: aboutTeams,
        supportingImages: [
          { ...aboutSolar, _key: "solar" },
          { ...aboutWind, _key: "wind" },
        ],
        collageCaption: "ONE WORKSPACE. EVERY ENERGY AGREEMENT.",
      },
      {
        _key: "customers",
        _type: "logoStripSection",
        caption: "SUPPORTING THE TEAMS MOVING CLEAN ENERGY FORWARD",
        logos: customerLogos,
      },
      {
        _key: "platform",
        _type: "platformSection",
        eyebrow: "PLATFORM",
        heading: "Obligations\nwith owners.",
        body: "See portfolio compliance, critical exceptions and upcoming obligations in one view. Filter the dashboard by portfolio or period to focus on the next action.",
        bullets: ["Portfolio and period filters", "Retrospective + forward risk"],
        link: { label: "Explore obligation tracking", url: "#demo" },
        previewLabel: "CONTRACT POWER   /   EXECUTIVE COMPLIANCE",
        previewBadge: "PRODUCT PREVIEW",
        toolsHeading: "More clarity across your workflow.",
        tools: [
          { _key: "files", _type: "platformTool", title: "File Manager", description: "Keep agreements organized by project.", icon: "fileManager" },
          { _key: "dd", _type: "platformTool", title: "Due Diligence", description: "Review questions across a document set.", icon: "dueDiligence" },
          { _key: "powerreg", _type: "platformTool", title: "PowerReg", description: "Search major US ISO tariff language.", icon: "powerReg" },
          { _key: "agents", _type: "platformTool", title: "Pre-Made Agents", description: "Run focused energy-contract workflows.", icon: "agents" },
          { _key: "risk", _type: "platformTool", title: "Risk Matrix", description: "Review scored, source-cited risk items.", icon: "riskMatrix" },
        ],
      },
      {
        _key: "video",
        _type: "videoOverviewSection",
        eyebrow: "FROM THE FIRST REVIEW TO THE NEXT DEADLINE.",
        heading: "Less searching.\nMore clarity.\nBetter next steps.",
        playLabel: "Watch platform overview",
        playCaption: "See Contract Power in action",
        posterImage: videoPoster,
        steps: [
          { _key: "upload", _type: "workflowStep", label: "01 / UPLOAD", description: "Bring your agreements into one workspace." },
          { _key: "ask", _type: "workflowStep", label: "02 / ASK", description: "Get answers connected to the source." },
          { _key: "act", _type: "workflowStep", label: "03 / ACT", description: "Assign obligations and keep the work moving." },
        ],
      },
      {
        _key: "audience",
        _type: "audienceSection",
        heading: "One portfolio.\nMany perspectives.",
        selectorLabel: "BUILT FOR YOUR ROLE",
        cards: [
          {
            _key: "asset-management",
            _type: "audienceCard",
            role: "Asset Management",
            title: "Asset\nmanagement",
            description: "Stay ahead of the obligations behind operating assets.",
            link: { label: "Explore the workflow", url: "#demo" },
            image: audiencePhotos.asset,
          },
          {
            _key: "mna-development",
            _type: "audienceCard",
            role: "M&A / Development",
            title: "M&A /\ndevelopment",
            description: "Bring contract questions into focus before the next deal decision.",
            link: { label: "Explore the workflow", url: "#demo" },
            image: audiencePhotos.mna,
          },
          {
            _key: "legal-finance",
            _type: "audienceCard",
            role: "Legal & Finance",
            title: "Legal &\nfinance",
            description: "Review the terms behind commercial and investment decisions.",
            link: { label: "Explore the workflow", url: "#demo" },
            image: audiencePhotos.legal,
          },
        ],
      },
      {
        _key: "testimonial",
        _type: "testimonialSection",
        heading: "Clarity matters.\nSo do the teams\nbehind every project.",
        label: "CUSTOMER PERSPECTIVE",
        quote: "What used to take days of searching through documents now takes minutes.",
        authorName: "Jerome Le Hir",
        authorRole: "Sr. Director, Asset Optimization\nStrategic Initiatives · EDF Power Solutions",
        authorInitials: "JL",
        companyLogo: edfLogo,
      },
      {
        _key: "security",
        _type: "securitySection",
        heading: "Your contracts.\nYour control.",
        body: "Sensitive agreements deserve a controlled workflow. Your contract data is never used to train AI models.",
        cta: { label: "Explore security", url: "#demo" },
        assurances: [
          { _key: "soc2", _type: "assurance", title: "SOC 2 Type II", description: "Independent security controls.", icon: "soc2" },
          { _key: "training", _type: "assurance", title: "No data training", description: "Your documents stay your business.", icon: "noTraining" },
          { _key: "roles", _type: "assurance", title: "Role-based access", description: "Give your team appropriate permissions.", icon: "roles" },
          { _key: "sso", _type: "assurance", title: "Enterprise SSO / SAML", description: "Connect your organization’s identity provider.", icon: "sso" },
        ],
        integrationsLabel: "FITS THE WAY YOUR TEAM WORKS.",
        integrations: integrationLogos,
      },
      {
        _key: "pricing",
        _type: "pricingSection",
        heading: "Clarity at\nevery scale.",
        intro: "Find the right starting point for your energy team.",
        plans: [
          {
            _key: "lite",
            _type: "pricingPlan",
            name: "Lite",
            price: "$500",
            period: "per month · billed annually",
            limits: ["210 contracts", "1–3 editing users"],
            features: ["Cited contract Q&A", "Obligation reminders", "PDF exports"],
            cta: { label: "Book a demo", url: "#demo" },
            highlighted: false,
          },
          {
            _key: "base",
            _type: "pricingPlan",
            name: "Base",
            price: "$2,200",
            period: "per month · billed annually",
            limits: ["600 contracts", "8 editing users"],
            features: ["Portfolio risk flags", "Cross-contract comparison", "Priority support"],
            cta: { label: "Book a demo", url: "#demo" },
            highlighted: true,
          },
          {
            _key: "enterprise",
            _type: "pricingPlan",
            name: "Enterprise",
            price: "$4,400",
            period: "per month · billed annually",
            limits: ["Unlimited contracts", "Unlimited users"],
            features: ["SSO / SAML", "Custom integrations & REST API", "Dedicated customer success"],
            cta: { label: "Book a demo", url: "#demo" },
            highlighted: false,
          },
        ],
        footnote: "14-day Base trial · Up to 10 contracts · No credit card required",
      },
      {
        _key: "faq",
        _type: "faqSection",
        eyebrow: "A LITTLE MORE CLARITY",
        heading: "Questions?\nStart here.",
        intro: "A few things to know before bringing in your agreements.",
        // Only the first answer exists in Figma; the others restate facts from
        // elsewhere on the page and are flagged to the lead for approval.
        items: [
          {
            _key: "contracts",
            _type: "faqItem",
            question: "Which contracts can I upload?",
            answer: "Bring in renewable-energy agreements such as PPAs, LGIAs, O&M and battery storage agreements.",
          },
          {
            _key: "sources",
            _type: "faqItem",
            question: "Are answers linked to the source?",
            answer: "Yes. Every answer is cited, so you can jump straight to the clause it came from.",
          },
          {
            _key: "training",
            _type: "faqItem",
            question: "Is my data used to train AI?",
            answer: "No. Your contract data is never used to train AI models.",
          },
          {
            _key: "obligations",
            _type: "faqItem",
            question: "Can I track obligations and reminders?",
            answer: "Yes. Obligations get owners and reminders, and the compliance dashboard shows what is overdue and what is coming up.",
          },
          {
            _key: "trial",
            _type: "faqItem",
            question: "What is included in the trial?",
            answer: "A 14-day trial of the Base plan with up to 10 contracts. No credit card required.",
          },
        ],
      },
      {
        _key: "demo",
        _type: "demoFormSection",
        eyebrow: "YOUR NEXT STEP IS CLEAR",
        heading: "See what clarity\nlooks like for\nyour portfolio.",
        intro: "Tell us a little about your team. Explore how ContractPower can fit the way you work.",
        image: demoPhoto,
        nameLabel: "Your name",
        namePlaceholder: "Full name",
        emailLabel: "Work email",
        emailPlaceholder: "you@company.com",
        companyLabel: "Company",
        companyPlaceholder: "Company name",
        submitLabel: "Request a demo",
        successMessage: "Thanks, we have your request and will be in touch shortly.",
      },
      ]),
      ...NEW_SECTIONS,
    ],
  });

  await tx.commit();
  console.log("Seeded: navigation, footer, settings, page-home.");

  // Pages beyond home + the header page links (re-added after the navigation reset above).
  await syncPages(client, { apply: true, replace: true });
  console.log("Seeded: about, resources, compare, free-audit.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
