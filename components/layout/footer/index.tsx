import Image from "next/image";
import Link from "next/link";

import logoWhite from "@/assets/brand/contractpower-logo-white.svg";
import towersPhoto from "@/assets/photos/towers-sunset.jpg";
import { ButtonLink } from "@/components/ui/button";
import { GradedPhoto } from "@/components/ui/graded-photo";
import type { Settings } from "@/types/settings";

interface FooterProps {
  settings: Settings | null;
}

/*
 * Catenary span between two tower arms — authored in the photo's own pixel
 * space (2560×1707) inside a plate that keeps the photo's aspect, so it stays
 * on the real arms at every width. Coordinates read off towers-sunset.jpg.
 */
const SPAN = "M924 1167 Q1267 1186 1610 1167";

/**
 * Footer (design-spec §5.13). The page spine ends here in a ground symbol; a
 * graded towers band fades in from the top, with the legal bar overlaid on its
 * lower edge. The logo is always the mandated SVG at its native 161×59.
 */
export function Footer({ settings }: FooterProps) {
  const footer = settings?.footer;
  const columns = footer?.columns ?? [];
  const legalLinks = footer?.legalLinks ?? [];

  return (
    <footer className="foot">
      {/* Spine terminus: stem + ground symbol at the spine's x (≥1280 only). */}
      <div aria-hidden="true" className="foot-ground">
        <span className="foot-ground-stem" />
        <span className="ground">
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="container-x">
        <div className="foot-grid grid-12">
          <div className="foot-brand">
            <Link href="/" aria-label="ContractPower, home" className="foot-logo">
              <Image src={logoWhite} alt="ContractPower" width={161} height={59} />
            </Link>
            {footer?.brandDescription ? <p className="foot-desc">{footer.brandDescription}</p> : null}
            {footer?.ctaLabel && footer?.ctaUrl ? (
              <ButtonLink href={footer.ctaUrl} variant="primary" size="md" className="foot-cta">
                {footer.ctaLabel}
              </ButtonLink>
            ) : null}
          </div>

          {columns.length > 0 ? (
            <nav aria-label="Footer" className="foot-cols">
              {columns.map((column) => (
                <div key={column._key} className="foot-col">
                  <p className="t-micro foot-col-title">{column.heading}</p>
                  <ul>
                    {(column.links ?? []).map((link) => (
                      <li key={link._key}>
                        <Link
                          href={link.url ?? "#"}
                          target={link.openInNewTab ? "_blank" : undefined}
                          rel={link.openInNewTab ? "noopener noreferrer" : undefined}
                          className="foot-link"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          ) : null}
        </div>
      </div>

      <div className="foot-band">
        <div aria-hidden="true" className="foot-media">
          <div className="foot-plate">
            <GradedPhoto src={towersPhoto} exposure={0.6} sizes="100vw" position="50% 50%" />
            <svg className="foot-span" viewBox="0 0 2560 1707" aria-hidden="true" focusable="false">
              <path d={SPAN} pathLength={1000} className="foot-span-line" />
              <path d={SPAN} pathLength={1000} className="foot-span-packet" />
            </svg>
          </div>
        </div>
        <div aria-hidden="true" className="foot-scrim" />
        <div className="foot-bar">
          <div className="container-x foot-bar-inner">
            {footer?.bottomText ? <p className="t-caption">{footer.bottomText}</p> : <span />}
            {legalLinks.length > 0 ? (
              <ul className="foot-legal">
                {legalLinks.map((link) => (
                  <li key={link._key}>
                    <Link href={link.url ?? "#"} className="foot-legal-link t-caption">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
