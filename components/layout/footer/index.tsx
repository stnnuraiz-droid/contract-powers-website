import Image from "next/image";
import Link from "next/link";

import dottedPattern from "@/assets/brand/dotted-pattern.svg";
import logoWhite from "@/assets/brand/contractpower-logo-white.svg";
import { SiteContainer } from "@/components/layout/site-container";
import { ArrowIcon } from "@/components/ui/icons";
import { urlFor } from "@/lib/sanity/image";
import type { Settings } from "@/types/settings";

interface FooterProps {
  settings: Settings | null;
}

/** 12 / Dark footer (Figma 82:921): hairline, brand + link columns, legal line, dotted pattern. */
export function Footer({ settings }: FooterProps) {
  const footer = settings?.footer;
  const logo = settings?.logo;
  const columns = footer?.columns ?? [];
  const legalLinks = footer?.legalLinks ?? [];

  return (
    <footer className="relative overflow-hidden bg-[var(--color-surface)]">
      <Image
        src={dottedPattern}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[-60px] top-[160px] hidden h-[180px] w-[144px] lg:block"
      />
      <SiteContainer className="flex flex-col gap-[40px] py-[64px]">
        <div className="h-px w-full bg-[var(--color-border)]" />
        <div className="flex flex-col gap-[48px] lg:flex-row lg:gap-[80px]">
          <div className="flex max-w-[464px] flex-col items-start gap-[var(--space-4)]">
            <Link href="/" aria-label="Contract Power — home">
              {logo?.asset ? (
                <Image
                  src={urlFor(logo).width(322).height(118).url()}
                  alt={logo.alt ?? "Contract Power"}
                  width={161}
                  height={59}
                  unoptimized
                />
              ) : (
                <Image src={logoWhite} alt="Contract Power" width={161} height={59} />
              )}
            </Link>
            {footer?.brandDescription ? (
              <p className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--color-foreground-muted)]">
                {footer.brandDescription}
              </p>
            ) : null}
            {footer?.ctaLabel && footer?.ctaUrl ? (
              <Link
                href={footer.ctaUrl}
                className="inline-flex min-h-[24px] items-center gap-[var(--space-3)] text-[length:var(--text-body-sm)] uppercase leading-[var(--leading-nav)] text-[var(--color-accent)] transition-opacity hover:opacity-80"
              >
                {footer.ctaLabel}
                <ArrowIcon />
              </Link>
            ) : null}
          </div>

          {columns.length > 0 ? (
            <div className="flex flex-1 flex-wrap gap-[48px] lg:gap-[64px]">
              {columns.map((column) => (
                <div key={column._key} className="flex w-[160px] flex-col items-start gap-[10px] lg:w-[192px]">
                  <p className="text-eyebrow text-[var(--color-accent)]">{column.heading}</p>
                  {(column.links ?? []).map((link) => (
                    <Link
                      key={link._key}
                      href={link.url ?? "#"}
                      target={link.openInNewTab ? "_blank" : undefined}
                      rel={link.openInNewTab ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-[24px] items-center text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground-muted)] transition-colors hover:text-[var(--color-foreground)]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col justify-between gap-[var(--space-3)] text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground-muted)] sm:flex-row">
          <p>{footer?.bottomText}</p>
          {legalLinks.length > 0 ? (
            <div className="flex gap-[var(--space-6)]">
              {legalLinks.map((link) => (
                <Link
                  key={link._key}
                  href={link.url ?? "#"}
                  className="inline-flex min-h-[24px] items-center transition-colors hover:text-[var(--color-foreground)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </SiteContainer>
    </footer>
  );
}
