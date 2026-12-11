import { ButtonLink } from "@/components/ui/button";
import { NoTrainingIcon, RolesKeyIcon, ShieldCheckIcon, SsoIcon } from "@/components/ui/icons";
import { SectionLabel } from "@/components/ui/section-label";
import type { AssuranceIcon, SecuritySection } from "@/types/sections";

import { IntegrationsPanel } from "./integrations-panel";

interface SecuritySectionProps {
  section: SecuritySection;
  number?: number;
}

const ASSURANCE_ICONS: Record<AssuranceIcon, React.ComponentType<{ className?: string }>> = {
  soc2: ShieldCheckIcon,
  noTraining: NoTrainingIcon,
  roles: RolesKeyIcon,
  sso: SsoIcon,
};

/**
 * §06 Security + Integrations: four assurance cards beside the pitch, then a
 * realistic Settings › Integrations view of the connected sources (v2 — the team
 * found the abstract hub diagram unconvincing).
 */
export function SecuritySectionComponent({ section, number }: SecuritySectionProps) {
  const { heading, body, cta, assurances, facts, integrationsLabel, integrations } = section;
  const factList = (facts ?? []).filter((fact) => fact.label && fact.value);
  const cards = assurances ?? [];
  const tiles = (integrations ?? []).filter((item) => item.name || item.logo?.asset);

  return (
    <section id="security" aria-labelledby="security-heading" className="spine sec sheet section-y">
      <div className="container-x relative">
        <div className="sec-top grid-12">
          <div className="sec-intro">
            <SectionLabel number={number} text="SECURITY" />
            {heading ? (
              <h2 id="security-heading" className="t-display-l cms-lines sec-h2 text-[var(--text-1)]" data-reveal>
                {heading}
              </h2>
            ) : null}
            <div className="sec-intro-body" data-reveal>
              {body ? <p className="t-lead text-[var(--text-2)]">{body}</p> : null}
              {cta?.label && cta?.url ? (
                <ButtonLink href={cta.url} variant="secondary" size="md" className="sec-cta">
                  {cta.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>

          {cards.length > 0 ? (
            <ul className="sec-assure">
              {cards.map((item, i) => {
                const Icon = item.icon ? ASSURANCE_ICONS[item.icon] : undefined;
                return (
                  <li key={item._key} className="sec-card card" data-spotlight data-reveal style={{ ["--i" as string]: i }}>
                    <div className="sec-card-top">
                      <span className="icon-tile">{Icon ? <Icon /> : null}</span>
                      <span className="t-micro text-[var(--text-3)]">Control {String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="t-title-m sec-card-title text-[var(--text-1)]">{item.title}</h3>
                    {item.detail || item.description ? (
                      <p className="t-body-s text-[var(--text-2)]">{item.detail || item.description}</p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        {factList.length > 0 ? (
          <dl className="sec-facts" data-reveal>
            {factList.map((fact) => (
              <div key={fact._key} className="sec-fact">
                <dt className="sec-fact-label">{fact.label}</dt>
                <dd className="sec-fact-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {tiles.length > 0 ? (
          <div id="integrations" className="sec-integrations anchor">
            <IntegrationsPanel integrations={tiles} label={integrationsLabel} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
