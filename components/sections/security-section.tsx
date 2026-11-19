import Image, { type StaticImageData } from "next/image";

import iconNoTraining from "@/assets/icons/assurance-no-training.svg";
import iconRoles from "@/assets/icons/assurance-roles.svg";
import iconSoc2 from "@/assets/icons/assurance-soc2.svg";
import iconSso from "@/assets/icons/assurance-sso.svg";
import shieldIcon from "@/assets/icons/shield.svg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PillButton } from "@/components/ui/pill-button";
import { getImageAspectRatio, logoUrl } from "@/lib/sanity/image";
import type { AssuranceIcon, Integration, SecuritySection } from "@/types/sections";

interface SecuritySectionProps {
  section: SecuritySection;
}

const ASSURANCE_ICONS: Record<AssuranceIcon, StaticImageData> = {
  soc2: iconSoc2,
  noTraining: iconNoTraining,
  roles: iconRoles,
  sso: iconSso,
};

function IntegrationTile({ item }: { item: Integration }) {
  const ratio = getImageAspectRatio(item.logo) ?? 1;
  const width = ratio >= 1 ? 32 : Math.round(32 * ratio);
  const height = ratio >= 1 ? Math.round(32 / ratio) : 32;
  return (
    <li className="flex h-[84px] items-center gap-[var(--space-3)] rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-background)] p-[var(--space-4)]">
      <span className="flex size-[40px] shrink-0 items-center justify-center">
        {item.logo?.asset ? (
          <Image src={logoUrl(item.logo, 80)} alt="" width={width} height={height} unoptimized className="max-h-[36px] w-auto max-w-[37px]" />
        ) : null}
      </span>
      <span className="text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground)]">
        {item.name}
      </span>
    </li>
  );
}

/**
 * 08 / Security + Integrations (Figma 82:781): shield + heading + body +
 * outline CTA beside the assurance cards; hairline; label; integration tiles.
 */
export function SecuritySectionComponent({ section }: SecuritySectionProps) {
  const { heading, body, cta, assurances, integrationsLabel, integrations } = section;

  return (
    <section id="security" className="bg-[var(--color-surface)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[48px] px-[var(--site-gutter)] py-[72px] lg:py-[80px]">
        {/* Two equal flexible columns: 576 + 96 + 576 at the 1440 frame, shrinking (never overflowing) on smaller laptops. */}
        <div className="flex flex-col gap-[48px] lg:flex-row lg:items-center lg:gap-[48px] xl:gap-[96px]">
          <div className="flex min-w-0 flex-col items-start gap-[var(--space-6)] lg:flex-1">
            <span className="flex size-[40px] items-center justify-center">
              <Image src={shieldIcon} alt="" width={28} height={32} />
            </span>
            {heading ? (
              <h2 className="text-display-lg whitespace-pre-line text-[var(--color-foreground)]">{heading}</h2>
            ) : null}
            {body ? (
              <p className="max-w-[500px] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]">
                {body}
              </p>
            ) : null}
            {cta?.label && cta?.url ? <PillButton label={cta.label} href={cta.url} variant="outline" /> : null}
          </div>

          {assurances && assurances.length > 0 ? (
            <ul className="flex w-full min-w-0 flex-col gap-[var(--space-3)] lg:flex-1">
              {assurances.map((item) => (
                <li
                  key={item._key}
                  className="flex min-h-[96px] items-center gap-[var(--space-4)] rounded-[var(--radius-quote-card)] border border-[var(--color-assurance-card-border)] bg-[var(--color-assurance-card)] px-[20px] py-[18px]"
                >
                  <span className="flex size-[48px] shrink-0 items-center justify-center rounded-[var(--radius-icon-tile)] border border-[var(--color-icon-tile-border)] bg-[var(--color-icon-tile)]">
                    {item.icon && ASSURANCE_ICONS[item.icon] ? <Image src={ASSURANCE_ICONS[item.icon]} alt="" width={24} height={24} /> : null}
                  </span>
                  <span className="flex flex-col gap-[4px] text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)]">
                    <span className="text-[var(--color-foreground)]">{item.title}</span>
                    {item.description ? (
                      <span className="text-[var(--color-foreground-muted)]">{item.description}</span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {integrations && integrations.length > 0 ? (
          <>
            <div aria-hidden="true" className="h-px w-full bg-[var(--color-border)]" />
            {integrationsLabel ? <Eyebrow>{integrationsLabel}</Eyebrow> : null}
            <ul className="grid grid-cols-2 gap-[var(--space-4)] md:grid-cols-3 lg:grid-cols-6">
              {integrations.map((item) => (
                <IntegrationTile key={item._key} item={item} />
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  );
}
