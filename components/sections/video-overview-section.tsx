import Image from "next/image";

import posterFallback from "@/assets/figma-refs/video/solar-poster.jpg";
import { Eyebrow } from "@/components/ui/eyebrow";
import { VideoDialogButton } from "@/components/ui/video-dialog-button";
import { urlFor } from "@/lib/sanity/image";
import type { VideoOverviewSection } from "@/types/sections";

interface VideoOverviewSectionProps {
  section: VideoOverviewSection;
}

/**
 * 05 / Video overview (Figma 105:261): poster photograph at 40% with a
 * band-coloured overlay, display heading + play control, then a solid
 * strip with three workflow steps.
 */
export function VideoOverviewSectionComponent({ section }: VideoOverviewSectionProps) {
  const { eyebrow, heading, videoUrl, playLabel, playCaption, steps } = section;
  const poster = section.posterImage;

  return (
    <section id="overview" className="bg-[var(--color-background)]">
      <div className="relative overflow-hidden">
        <Image
          src={poster?.asset ? urlFor(poster).width(2880).height(1200).fit("crop").url() : posterFallback}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgb(var(--color-band)/0.65)]" />
        <div className="relative mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[48px] px-[var(--site-gutter)] py-[64px] lg:min-h-[430px] lg:flex-row lg:items-start lg:justify-between lg:py-[80px]">
          <div className="flex flex-col gap-[48px]">
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {heading ? (
              <h2 className="text-display-lg whitespace-pre-line text-[var(--color-foreground)] lg:leading-[58px]">
                {heading}
              </h2>
            ) : null}
          </div>
          <div className="self-center lg:mr-[48px] lg:mt-[76px] lg:w-[320px] lg:self-start">
            <VideoDialogButton videoUrl={videoUrl} label={playLabel} caption={playCaption} />
          </div>
        </div>
      </div>

      {steps && steps.length > 0 ? (
        <div className="bg-[rgb(var(--color-band))]">
          <ol className="mx-auto grid w-full max-w-[var(--site-max-width)] grid-cols-1 gap-[32px] px-[var(--site-gutter)] pb-[56px] pt-[36px] md:grid-cols-3 md:gap-[48px] lg:pb-[64px]">
            {steps.map((step) => (
              <li key={step._key} className="flex flex-col gap-[var(--space-3)] border-t border-[var(--color-border)] pt-[var(--space-3)]">
                {step.label ? <Eyebrow>{step.label}</Eyebrow> : null}
                {step.description ? (
                  <p className="text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground-muted)]">
                    {step.description}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
