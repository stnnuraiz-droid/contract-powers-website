import Image from "next/image";
import Link from "next/link";

import logoWhite from "@/assets/brand/contractpower-logo-white.svg";
import towersPhoto from "@/assets/photos/towers-sunset.jpg";
import { ButtonLink } from "@/components/ui/button";
import { GradedPhoto } from "@/components/ui/graded-photo";
import { bookingUrl, footerLinkUrl, opensNewTab } from "@/lib/utils/site-links";
import type { Settings } from "@/types/settings";

interface FooterProps {
  settings: Settings | null;
}

interface FooterLinkProps {
  label?: string;
  url?: string;
  newTab?: boolean;
  className: string;
}

/** One footer link; placeholders take the old site's destination (lib/utils/site-links.ts). */
function FooterLink({ label, url, newTab, className }: FooterLinkProps) {
  const href = footerLinkUrl(label, url);
  const blank = newTab || opensNewTab(href);
  return (
    <Link href={href} target={blank ? "_blank" : undefined} rel={blank ? "noopener noreferrer" : undefined} className={className}>
      {label}
      {blank ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </Link>
  );
}

/**
 * Footer: logo, CMS columns and CTA, then a towers photo band that fades in from
 * the top, with the legal bar overlaid on its lower edge. The logo is always the
 * mandated SVG at its native 161×59.
 * With the new-site footer set (the old site's footer, 2026-12-09): its description,
 * email, columns and bottom line; no button, and the legal links sit in a column.
 */
export function Footer({ settings }: FooterProps) {
  const footer = settings?.footer;
  const site = footer?.newSite?.columns?.length ? footer.newSite : undefined;
  const columns = site?.columns ?? footer?.columns ?? [];
  const legalLinks = site ? [] : (footer?.legalLinks ?? []);
  const description = site ? site.description : footer?.brandDescription;
  const bottomText = site ? site.bottomText : footer?.bottomText;

  return (
    <footer className="foot theme-island">
      <div className="container-x">
        <div className="foot-grid grid-12">
          <div className="foot-brand">
            <Link href="/" aria-label="ContractPower, home" className="foot-logo">
              <Image src={logoWhite} alt="ContractPower" width={161} height={59} />
            </Link>
            {description ? <p className="foot-desc">{description}</p> : null}
            {site?.email ? (
              <a href={`mailto:${site.email}`} className="foot-email t-body-s">
                {site.email}
              </a>
            ) : null}
            {!site && footer?.ctaLabel && footer?.ctaUrl ? (
              <ButtonLink href={bookingUrl(footer.ctaUrl)} variant="primary" size="md" className="foot-cta">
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
                        <FooterLink label={link.label} url={link.url} newTab={link.openInNewTab} className="foot-link" />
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
            <GradedPhoto src={towersPhoto} exposure={0.9} sizes="100vw" position="50% 50%" />
          </div>
        </div>
        <div aria-hidden="true" className="foot-scrim" />
        <div className="foot-bar">
          <div className="container-x foot-bar-inner">
            {bottomText ? <p className="t-caption">{bottomText}</p> : <span />}
            {legalLinks.length > 0 ? (
              <ul className="foot-legal">
                {legalLinks.map((link) => (
                  <li key={link._key}>
                    <FooterLink label={link.label} url={link.url} className="foot-legal-link t-caption" />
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
