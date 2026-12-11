import { groq } from "next-sanity";

/**
 * Projections for the sections added after the Figma inventory (types in
 * `types/sections-extra.ts`). Interpolated into `SECTION_FIELDS`.
 */
export const EXTRA_SECTION_FIELDS = groq`
  _type == "diligenceSection" => {
    eyebrow,
    badge,
    heading,
    intro,
    ratings[] { _key, tone, label, description },
    points[] { _key, title, description },
    stepsHeading,
    steps[] { _key, text },
    cta { label, url }
  },
  _type == "comparisonSection" => {
    eyebrow,
    heading,
    intro,
    oursLabel,
    genericLabel,
    manualLabel,
    rows[] { _key, capability, ours, generic, manual }
  },
  _type == "planComparisonSection" => {
    heading,
    plans,
    groups[] {
      _key,
      title,
      rows[] { _key, feature, values }
    }
  },
  _type == "storySection" => {
    eyebrow,
    heading,
    paragraphs,
    quote,
    founderName,
    founderRole,
    founderFormerly,
    founderInitials,
    founderLink { label, url },
    timeline[] { _key, period, title, description },
    stats[] { _key, value, label }
  },
  _type == "valuesSection" => {
    eyebrow,
    heading,
    values[] { _key, title, description, icon }
  },
  _type == "resourcesSection" => {
    eyebrow,
    heading,
    intro,
    allLink { label, url },
    articles[] { _key, category, date, title, summary, url },
    socialTitle,
    socialText,
    socialLink { label, url }
  },
  _type == "pageHeroSection" => {
    eyebrow,
    heading,
    intro,
    primaryCta { label, url },
    secondaryCta { label, url },
    meta,
    image { asset->, alt, hotspot, crop }
  },
  _type == "tableSection" => {
    eyebrow,
    heading,
    intro,
    columns,
    highlightColumn,
    groups[] {
      _key,
      title,
      rows[] { _key, label, values, emphasis }
    },
    note
  },
  _type == "featureTourSection" => {
    eyebrow,
    heading,
    intro,
    previewBadge,
    moreLabel,
    features[] {
      _key,
      navLabel,
      category,
      title,
      summary,
      body,
      points[] { _key, title, text },
      tags,
      preview,
      link { label, url }
    },
    extras[] { _key, tone, icon, badge, title, summary, tags, link { label, url } }
  },
  _type == "auditCtaSection" => {
    eyebrow,
    heading,
    body,
    primaryCta { label, url },
    secondaryCta { label, url },
    assurances,
    sampleBadge
  },
  _type == "cardsSection" => {
    eyebrow,
    heading,
    intro,
    cards[] {
      _key,
      badge,
      title,
      highlight,
      facts[] { _key, label, value },
      body,
      notes[] { _key, label, text }
    }
  },
  _type == "legalSection" => {
    eyebrow,
    heading,
    updated,
    body
  },
  _type == "articleSection" => {
    category,
    date,
    heading,
    body,
    backLink { label, url }
  }
`;
