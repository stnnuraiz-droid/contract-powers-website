import Link from "next/link";

import { footerLinkUrl, opensNewTab } from "@/lib/utils/site-links";

interface FooterLinkProps {
  label?: string;
  url?: string;
  newTab?: boolean;
  className: string;
}

/** One footer link; placeholders take the old site's destination (lib/utils/site-links.ts). */
export function FooterLink({ label, url, newTab, className }: FooterLinkProps) {
  const href = footerLinkUrl(label, url);
  const blank = newTab || opensNewTab(href);
  return (
    <Link href={href} target={blank ? "_blank" : undefined} rel={blank ? "noopener noreferrer" : undefined} className={className}>
      {label}
      {blank ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </Link>
  );
}
