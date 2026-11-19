import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import dashboardFallback from "@/assets/figma-refs/platform/compliance-dashboard.png";
import arrowLong from "@/assets/icons/arrow-long.svg";
import bulletDot from "@/assets/icons/bullet-dot.svg";
import iconAgents from "@/assets/icons/tool-agents.svg";
import iconDueDiligence from "@/assets/icons/tool-due-diligence.svg";
import iconFileManager from "@/assets/icons/tool-file-manager.svg";
import iconPowerReg from "@/assets/icons/tool-power-reg.svg";
import iconRiskMatrix from "@/assets/icons/tool-risk-matrix.svg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { urlFor } from "@/lib/sanity/image";
import type { PlatformSection, PlatformToolIcon } from "@/types/sections";

interface PlatformSectionProps {
  section: PlatformSection;
}

const TOOL_ICONS: Record<PlatformToolIcon, StaticImageData> = {
  fileManager: iconFileManager,
  dueDiligence: iconDueDiligence,
  powerReg: iconPowerReg,
  agents: iconAgents,
  riskMatrix: iconRiskMatrix,
};

function DashboardFrame({ section }: PlatformSectionProps) {
  const image = section.dashboardImage;
  return (
    <div className="relative w-full overflow-hidden rounded-[var(--radius-frame)] border border-[var(--color-frame-border)] bg-[var(--color-frame)] px-[14px] pb-[16px] pt-[44px] shadow-[var(--shadow-frame)] sm:px-[23px] sm:pb-[25px] sm:pt-[59px] lg:min-w-0 lg:flex-[1_1_792px]">
      <div className="absolute inset-x-[14px] top-[16px] flex items-center justify-between gap-[var(--space-4)] font-eyebrow font-semibold sm:inset-x-[23px] sm:top-[20px]">
        {section.previewLabel ? (
          <p className="truncate whitespace-pre text-[11px] text-[var(--color-frame-label)]">{section.previewLabel}</p>
        ) : null}
        {section.previewBadge ? (
          <p className="shrink-0 text-[10px] text-[var(--color-accent)]">{section.previewBadge}</p>
        ) : null}
      </div>
      {/* Screenshot window: 3:2, the image overflows to the right (Figma 744 window, 1048 image). */}
      <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-frame-inner)] bg-[var(--color-surface-inverse)]">
        <Image
          src={image?.asset ? urlFor(image).width(2096).url() : dashboardFallback}
          alt={image?.asset ? (image.alt ?? "") : "Contract Power executive compliance dashboard"}
          width={2096}
          height={992}
          sizes="(min-width: 1024px) 1048px, 140vw"
          className="absolute left-0 top-0 h-full w-[140.86%] max-w-none object-cover object-left-top"
        />
      </div>
    </div>
  );
}

/**
 * 04 / Focused dashboard crop (Figma 128:261): message column beside a
 * framed product screenshot, then a row of supporting tool cards.
 */
export function PlatformSectionComponent({ section }: PlatformSectionProps) {
  const { eyebrow, heading, body, bullets, link, toolsHeading, tools } = section;

  return (
    <section id="platform" className="bg-[var(--color-background)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[56px] px-[var(--site-gutter)] py-[72px] lg:gap-[40px] lg:py-[88px]">
        {/* 408 : 792 proportions (exact Figma widths at 1440), shrinking together on smaller laptops. */}
        <div className="flex flex-col gap-[48px] lg:min-h-[580px] lg:flex-row lg:items-center">
          <div className="flex min-w-0 flex-col lg:min-w-[320px] lg:flex-[1_1_408px]">
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? (
              <h2 className="text-display-md mt-[24px] whitespace-pre-line text-[var(--color-foreground)] lg:mt-[34px]">
                {heading}
              </h2>
            ) : null}
            {body ? (
              <p className="mt-[24px] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)] lg:mt-[50px]">
                {body}
              </p>
            ) : null}
            {bullets && bullets.length > 0 ? (
              <ul className="mt-[32px] flex flex-col gap-[21px]">
                {bullets.map((bullet, index) => (
                  <li key={index} className="flex items-center gap-[18px] font-eyebrow text-[13px] font-semibold text-[var(--color-foreground-soft)]">
                    <Image src={bulletDot} alt="" width={7} height={7} className="shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
            {link?.label && link?.url ? (
              <Link
                href={link.url}
                className="group mt-[40px] flex min-h-[24px] items-center justify-between gap-[var(--space-4)] lg:mt-[52px]"
              >
                <span className="text-eyebrow text-[var(--color-accent)]">{link.label}</span>
                <Image src={arrowLong} alt="" width={18} height={18} className="mr-[12px] transition-transform group-hover:translate-x-[4px]" />
              </Link>
            ) : null}
          </div>
          <DashboardFrame section={section} />
        </div>

        {tools && tools.length > 0 ? (
          <div className="flex flex-col gap-[var(--space-6)]">
            {toolsHeading ? (
              <p className="text-[length:var(--text-body)] uppercase leading-[var(--leading-body)] text-[var(--color-accent)]">
                {toolsHeading}
              </p>
            ) : null}
            <ul className="grid grid-cols-1 gap-x-[24px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-5">
              {tools.map((tool) => (
                <li key={tool._key} className="flex flex-col gap-[var(--space-3)] border-t border-[var(--color-border)] pt-[13px]">
                  <div className="flex items-center gap-[11px]">
                    {tool.icon && TOOL_ICONS[tool.icon] ? (
                      <Image src={TOOL_ICONS[tool.icon]} alt="" width={21} height={21} className="shrink-0" />
                    ) : null}
                    <h3 className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground)]">
                      {tool.title}
                    </h3>
                  </div>
                  {tool.description ? (
                    <p className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]">
                      {tool.description}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
