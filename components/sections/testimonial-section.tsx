import Image from "next/image";

import { Eyebrow } from "@/components/ui/eyebrow";
import { getImageAspectRatio, logoUrl } from "@/lib/sanity/image";
import type { TestimonialSection } from "@/types/sections";

interface TestimonialSectionProps {
  section: TestimonialSection;
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .filter((char) => char === char.toUpperCase())
    .slice(0, 2)
    .join("");
}

/**
 * 07 / Full-width customer testimonial (Figma 101:261): heading, then an
 * editorial card — label + quote mark, the quote with attribution, and the
 * customer's logo on the right.
 */
export function TestimonialSectionComponent({ section }: TestimonialSectionProps) {
  const { heading, label, quote, authorName, authorRole, companyLogo } = section;
  const initials = section.authorInitials || (authorName ? initialsOf(authorName) : "");
  const logoRatio = getImageAspectRatio(companyLogo) ?? 143 / 65;

  return (
    <section id="customers" className="bg-[var(--color-background)]">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] flex-col gap-[40px] px-[var(--site-gutter)] py-[72px]">
        {heading ? (
          <h2 className="text-display-lg whitespace-pre-line text-[var(--color-foreground)]">{heading}</h2>
        ) : null}

        <figure className="flex flex-col gap-[40px] rounded-[var(--radius-quote-card)] border border-[var(--color-quote-card-border)] bg-[var(--color-quote-card)] px-[24px] py-[28px] sm:px-[48px] sm:py-[32px] lg:min-h-[400px] lg:gap-[50px]">
          <div className="flex h-[42px] items-center justify-between text-[var(--color-accent)]">
            {label ? <Eyebrow>{label}</Eyebrow> : <span />}
            <span aria-hidden="true" className="h-[42px] font-sans text-[64px] font-semibold leading-none">
              &ldquo;
            </span>
          </div>

          <div className="flex flex-col gap-[40px] lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-[576px] flex-col gap-[28px]">
              {quote ? (
                <blockquote>
                  <p className="font-display text-[20px] uppercase leading-[30px] text-[var(--color-foreground)] sm:text-[24px] sm:leading-[34px]">
                    &ldquo;{quote}&rdquo;
                  </p>
                </blockquote>
              ) : null}
              {authorName ? (
                <figcaption className="flex items-start gap-[var(--space-4)]">
                  {initials ? (
                    <span
                      aria-hidden="true"
                      className="flex size-[42px] shrink-0 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-accent)] font-eyebrow text-[12px] font-semibold tracking-[0.36px] text-[var(--color-accent-foreground)]"
                    >
                      {initials}
                    </span>
                  ) : null}
                  <span className="flex flex-col gap-[4px] font-eyebrow text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)]">
                    <span className="text-[var(--color-foreground)]">{authorName}</span>
                    {authorRole ? (
                      <span className="whitespace-pre-line text-[var(--color-foreground-muted)]">{authorRole}</span>
                    ) : null}
                  </span>
                </figcaption>
              ) : null}
            </div>

            {companyLogo?.asset ? (
              <Image
                src={logoUrl(companyLogo, 480)}
                alt={companyLogo.alt ?? ""}
                width={Math.round(65 * logoRatio)}
                height={65}
                unoptimized
                className="h-[48px] w-auto self-start sm:h-[65px] lg:mr-[24px] lg:self-center"
              />
            ) : null}
          </div>
        </figure>
      </div>
    </section>
  );
}
