import { groq } from "next-sanity";

import { EXTRA_SECTION_FIELDS } from "./section-fields-extra";

/**
 * Projection for every page-builder section. One conditional block per
 * section type — keep in sync with `sanity/schemaTypes/shared/section-members.ts`,
 * `types/sections.ts` and `components/sections/section-renderer.tsx`.
 * Images always project `asset->, alt, hotspot, crop` (the hotspot is
 * silently ignored otherwise).
 */
export const SECTION_FIELDS = groq`
  _key,
  _type,
  _type == "heroSection" => {
    eyebrow,
    heading,
    subheading,
    lede,
    primaryCta {
      label,
      url
    },
    secondaryLink {
      label,
      url
    },
    stats[] {
      _key,
      value,
      label
    },
    backgroundImage {
      asset->,
      alt,
      hotspot,
      crop
    }
  },
  _type == "aboutCollageSection" => {
    eyebrow,
    heading,
    paragraphs,
    cta {
      label,
      url
    },
    featureImage {
      asset->,
      alt,
      hotspot,
      crop
    },
    supportingImages[] {
      _key,
      asset->,
      alt,
      hotspot,
      crop
    },
    collageCaption
  },
  _type == "logoStripSection" => {
    caption,
    logos[] {
      _key,
      name,
      url,
      logo {
        asset->,
        alt,
        hotspot,
        crop
      }
    }
  },
  _type == "platformSection" => {
    eyebrow,
    heading,
    body,
    bullets,
    link {
      label,
      url
    },
    previewLabel,
    previewBadge,
    dashboardImage {
      asset->,
      alt,
      hotspot,
      crop
    }
  },
  _type == "videoOverviewSection" => {
    eyebrow,
    heading,
    videoUrl,
    playLabel,
    playCaption,
    posterImage {
      asset->,
      alt,
      hotspot,
      crop
    },
    steps[] {
      _key,
      label,
      description
    }
  },
  _type == "audienceSection" => {
    heading,
    selectorLabel,
    cards[] {
      _key,
      role,
      title,
      description,
      detail,
      link {
        label,
        url
      },
      image {
        asset->,
        alt,
        hotspot,
        crop
      }
    },
    moreRolesHeading,
    moreRoles[] {
      _key,
      role,
      title,
      description,
      link { label, url }
    }
  },
  _type == "testimonialSection" => {
    heading,
    label,
    quote,
    fullQuote,
    authorName,
    authorRole,
    authorInitials,
    companyLogo {
      asset->,
      alt,
      hotspot,
      crop
    },
    results[] {
      _key,
      value,
      label,
      note
    }
  },
  _type == "securitySection" => {
    heading,
    body,
    cta {
      label,
      url
    },
    assurances[] {
      _key,
      title,
      description,
      detail,
      icon
    },
    facts[] {
      _key,
      label,
      value
    },
    integrationsLabel,
    integrations[] {
      _key,
      name,
      logo {
        asset->,
        alt,
        hotspot,
        crop
      }
    }
  },
  _type == "pricingSection" => {
    heading,
    intro,
    lede,
    plans[] {
      _key,
      name,
      price,
      period,
      limits,
      features,
      cta {
        label,
        url
      },
      highlighted,
      monthlyPrice,
      monthlyPeriod,
      buttonLabel,
      audience,
      featuresNew,
      moreFeatures
    },
    footnote,
    addOnsLabel,
    addOns[] {
      _key,
      title,
      description,
      price,
      unit
    },
    monthlyLabel,
    annualLabel,
    saveLabel
  },
  _type == "faqSection" => {
    eyebrow,
    heading,
    intro,
    items[] {
      _key,
      question,
      answer
    },
    questions[] {
      _key,
      question,
      answer
    }
  },
  _type == "demoFormSection" => {
    eyebrow,
    heading,
    intro,
    image {
      asset->,
      alt,
      hotspot,
      crop
    },
    nameLabel,
    namePlaceholder,
    emailLabel,
    emailPlaceholder,
    companyLabel,
    companyPlaceholder,
    submitLabel,
    successMessage,
    projectLabel,
    projectPlaceholder,
    contractTypesLabel,
    trackingLabel,
    trackingPlaceholder,
    notesLabel,
    notesPlaceholder,
    auditSubmitLabel,
    auditSuccessMessage,
    demoLinkLabel
  },
  ${EXTRA_SECTION_FIELDS}
`;
