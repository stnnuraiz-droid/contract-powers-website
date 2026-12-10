import Link from "next/link";

import roleAssetManagement from "@/assets/photos/role-asset-management.jpg";
import roleEpcOm from "@/assets/photos/role-epc-om.jpg";
import roleLand from "@/assets/photos/role-land.jpg";
import roleLegalFinance from "@/assets/photos/role-legal-finance.jpg";
import roleMnaDevelopment from "@/assets/photos/role-mna-development.jpg";
import roleTaxEquity from "@/assets/photos/role-tax-equity.jpg";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { ArrowIcon } from "@/components/ui/icons";
import { SectionLabel, toSentenceCase } from "@/components/ui/section-label";
import type { AudienceCard, AudienceSection } from "@/types/sections";

import { AudienceTabs } from "./audience-tabs";
import { Telemetry } from "./audience-telemetry";

interface AudienceSectionProps {
  section: AudienceSection;
  number?: number;
}

/**
 * Local art-directed photos by card order (design-spec §5.0). CMS card images are
 * ignored on purpose: the live site shares the CMS and still shows the old assets.
 * Cards 04–06 are the extra roles (research/redesign/photos.md).
 */
const PHOTOS = [
  { src: roleAssetManagement, exposure: 0.95, position: "85% 20%" },
  { src: roleMnaDevelopment, exposure: 0.95, position: "45% 25%" },
  { src: roleLegalFinance, exposure: 0.85, position: "50% 50%" },
  { src: roleTaxEquity, exposure: 0.9, position: "45% 50%" },
  { src: roleEpcOm, exposure: 0.8, position: "62% 55%" },
  { src: roleLand, exposure: 0.85, position: "50% 50%" },
] as const;

/** Keeps a number range ("10–50") on one line: word joiners around the en dash. */
function keepRanges(text: string) {
  return text.replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2");
}

function AudienceCardView({ card, index }: { card: AudienceCard; index: number }) {
  const photo = PHOTOS[index % PHOTOS.length];
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article className="aud-card theme-island" data-spotlight>
      <div aria-hidden="true" className="aud-media">
        <GradedPhoto src={photo.src} exposure={photo.exposure} position={photo.position} sizes="(min-width: 1024px) 34vw, 100vw" className="aud-photo" quality={75}>
          <div className="photo-layer aud-scrim" />
        </GradedPhoto>
        <span className="aud-edge" />
      </div>

      <div className="aud-top">
        {card.role ? (
          <p aria-hidden="true" className="aud-role glass">
            <span className="num-badge">{indexLabel}</span>
            {/* Sentence case like every label on the site (the CMS has "Asset Management"). */}
            <span>{toSentenceCase(card.role)}</span>
          </p>
        ) : null}
        <Telemetry index={index} />
      </div>

      <div className="aud-body">
        {/* CMS titles carry "\n" breaks that strand "M&A /" and "Legal &" — wrap naturally instead. */}
        {card.title ? <h3 className="t-title-l aud-title [text-wrap:balance]">{card.title.replace(/\s*\n\s*/g, " ")}</h3> : null}
        {card.description ? <p className="t-body aud-desc">{keepRanges(card.description)}</p> : null}
        {card.link?.label && card.link?.url ? (
          <Link
            href={card.link.url}
            className="link-arrow aud-link"
            aria-label={card.title ? `${card.link.label}: ${card.title.replace(/\s*\n\s*/g, " ")}` : undefined}
          >
            <span>{card.link.label}</span>
            <ArrowIcon />
          </Link>
        ) : null}
      </div>
    </article>
  );
}

/**
 * §04 Audience (design-spec §5.7): one photo card per role, the CMS `cards` first,
 * then the extra roles (`moreRoles`, read only by the redesign) in the same design.
 * Each card is a single stretched link; telemetry chips are always visible (touch
 * parity). Stacked at 390, tabs at 768–1023 (island), three-up from 1024.
 */
export function AudienceSectionComponent({ section, number }: AudienceSectionProps) {
  // The new site shows each card's `detail` (a real example of the role's work) over the live description.
  const mainCards = (section.cards ?? []).map((card) => ({ ...card, description: card.detail || card.description }));
  const extraCards: AudienceCard[] = (section.moreRoles ?? [])
    .filter((role) => role.role)
    .map((role) => ({
      _key: role._key,
      role: role.role,
      title: role.title ?? role.role,
      description: role.description,
      link: role.link?.url ? role.link : mainCards[0]?.link,
    }));
  const cards = [...mainCards, ...extraCards];

  return (
    <section id="solutions" className="spine relative bg-[var(--night-0)]">
      <div className="container-x section-y">
        <div className="section-head-center" data-reveal>
          <SectionLabel number={number} text={section.selectorLabel} />
          {section.heading ? <h2 className="t-display-l cms-lines mt-[24px] text-[var(--text-1)]">{section.heading}</h2> : null}
          <p className="t-lead mt-[20px] text-[var(--text-2)]">One workspace for every team that touches a contract.</p>
        </div>

        {cards.length > 0 ? (
          <div className="mt-[48px] lg:mt-[64px]">
            <AudienceTabs label={section.selectorLabel} roles={cards.map((card) => ({ key: card._key, label: toSentenceCase(card.role ?? "") }))}>
              {cards.map((card, index) => (
                <AudienceCardView key={card._key} card={card} index={index} />
              ))}
            </AudienceTabs>
          </div>
        ) : null}
      </div>
    </section>
  );
}
