import { Fragment } from "react";

import type { Footer } from "@/types/settings";

import { FooterLink } from "./footer-link";

type CompareFooterContent = NonNullable<NonNullable<Footer["newSite"]>["compare"]>;

/**
 * The Compare page's footer (2026-12-09): the old site's short comparison footer, its words as
 * they were (company line, then Privacy Policy · Terms of Use · the review and trademark note),
 * drawn in our tokens. Chosen by FooterSwitch on /compare.
 */
export function CompareFooter({ content }: { content: CompareFooterContent }) {
  const links = (content.legalLinks ?? []).filter((link) => link.label && link.url);
  return (
    <footer className="foot-cmp theme-island">
      <div className="container-x">
        {content.info ? <p className="foot-cmp-info">{content.info}</p> : null}
        <p className="foot-cmp-note t-caption">
          {links.map((link) => (
            <Fragment key={link._key}>
              <FooterLink label={link.label} url={link.url} newTab={link.openInNewTab} className="foot-cmp-link" />
              {" · "}
            </Fragment>
          ))}
          {content.note}
        </p>
      </div>
    </footer>
  );
}
