import Link from "next/link";

import roleAssetManagement from "@/assets/photos/role-asset-management.jpg";
import roleLegalFinance from "@/assets/photos/role-legal-finance.jpg";
import roleMnaDevelopment from "@/assets/photos/role-mna-development.jpg";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { ArrowIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import type { AudienceCard, AudienceSection } from "@/types/sections";

import { AudienceTabs } from "./audience-tabs";

interface AudienceSectionProps {
  section: AudienceSection;
  number?: number;
}

/**
 * Local art-directed photos by card order (design-spec §5.0). CMS card images are
 * ignored on purpose: the live site shares the CMS and still shows the old assets.
 */
const PHOTOS = [
  { src: roleAssetManagement, exposure: 0.95, position: "85% 20%" },
  { src: roleMnaDevelopment, exposure: 0.95, position: "45% 25%" },
  { src: roleLegalFinance, exposure: 0.85, position: "50% 50%" },
] as const;

/** Illustrative telemetry per role (design-spec §5.7, code-owned micro-copy). */
function Telemetry({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div aria-hidden="true" className="aud-tele glass">
        <p className="aud-tele-label t-micro">Next 30 days</p>
        <p className="aud-tele-value">
          <b>23</b> obligations
        </p>
        <div className="aud-bars">
          {[38, 54, 30, 68, 46, 100].map((height, i) => (
            <i key={i} style={{ height: `${height}%` }} data-now={i === 5 ? "" : undefined} />
          ))}
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div aria-hidden="true" className="aud-tele glass">
        <p className="aud-tele-label t-micro">Data room</p>
        <p className="aud-tele-value">
          <b>96</b> / 100 reviewed
        </p>
        <div className="aud-progress">
          <i style={{ width: "96%" }} />
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="aud-tele glass">
      <p className="aud-tele-label t-micro">Risk matrix</p>
      <p className="aud-tele-value">
        <b>3</b> high · <b>7</b> medium
      </p>
      <div className="aud-dots">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} data-level={i < 3 ? "high" : "medium"} />
        ))}
      </div>
    </div>
  );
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
            <span>{card.role}</span>
          </p>
        ) : null}
        <Telemetry index={index} />
      </div>

      <div className="aud-body">
        {/* CMS titles carry "\n" breaks that strand "M&A /" and "Legal &" — wrap naturally instead. */}
        {card.title ? <h3 className="t-title-l aud-title [text-wrap:balance]">{card.title.replace(/\s*\n\s*/g, " ")}</h3> : null}
        {card.description ? <p className="t-body aud-desc">{card.description}</p> : null}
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
 * §04 Audience (design-spec §5.7): three photo cards, one per role. Each card is
 * a single stretched link; telemetry chips are always visible (touch parity).
 * Stacked at 390, tabs at 768–1023 (island), three-up from 1024.
 */
export function AudienceSectionComponent({ section, number }: AudienceSectionProps) {
  const cards = section.cards ?? [];
  const moreRoles = (section.moreRoles ?? []).filter((role) => role.role);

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
            <AudienceTabs label={section.selectorLabel} roles={cards.map((card) => ({ key: card._key, label: card.role ?? "" }))}>
              {cards.map((card, index) => (
                <AudienceCardView key={card._key} card={card} index={index} />
              ))}
            </AudienceTabs>
          </div>
        ) : null}

        {moreRoles.length > 0 ? (
          <div className="aud-more" data-reveal>
            {section.moreRolesHeading ? <h3 className="aud-more-title">{section.moreRolesHeading}</h3> : null}
            <ul className="aud-more-grid" role="list">
              {moreRoles.map((role) => (
                <li key={role._key} className="aud-more-card">
                  <span className="aud-more-role">{role.role}</span>
                  {role.description ? <p className="t-body-s aud-more-desc">{role.description}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
