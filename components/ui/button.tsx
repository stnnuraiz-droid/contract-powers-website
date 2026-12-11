import Link from "next/link";

import { cn } from "@/lib/utils/cn";
import { opensNewTab } from "@/lib/utils/site-links";

import { ArrowIcon } from "./icons";

type Variant = "primary" | "secondary" | "glass";
type Size = "sm" | "md" | "lg";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  /** Open in a new tab; by default links to another site do. */
  external?: boolean;
}

/** Said after the link text by screen readers when it opens a new tab. */
const NewTabNote = () => <span className="sr-only"> (opens in a new tab)</span>;

/** Link styled as a button (design-spec §3.6): radius 8, drawn arrow, one sheen on primary hover. */
export function ButtonLink({ href, children, variant = "primary", size = "md", arrow = true, className, external }: ButtonLinkProps) {
  const newTab = external ?? opensNewTab(href);
  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={cn("btn", `btn-${variant}`, size !== "md" && `btn-${size}`, className)}
    >
      <span>
        {children}
        {newTab ? <NewTabNote /> : null}
      </span>
      {arrow ? <ArrowIcon className="btn-arrow" /> : null}
    </Link>
  );
}

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

/** Text link with growing underline + drawn arrow; links to another site open in a new tab. */
export function TextLink({ href, children, className }: TextLinkProps) {
  const newTab = opensNewTab(href);
  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={cn("link-arrow", className)}
    >
      <span>
        {children}
        {newTab ? <NewTabNote /> : null}
      </span>
      <ArrowIcon />
    </Link>
  );
}
