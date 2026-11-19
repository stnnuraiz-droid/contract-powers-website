import Link from "next/link";

import { cn } from "@/lib/utils/cn";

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
  /** Opens external links in a new tab. */
  external?: boolean;
}

/** Link styled as a button (design-spec §3.6): radius 8, drawn arrow, one sheen on primary hover. */
export function ButtonLink({ href, children, variant = "primary", size = "md", arrow = true, className, external }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn("btn", `btn-${variant}`, size !== "md" && `btn-${size}`, className)}
    >
      <span>{children}</span>
      {arrow ? <ArrowIcon className="btn-arrow" /> : null}
    </Link>
  );
}

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

/** Text link with growing underline + drawn arrow. */
export function TextLink({ href, children, className }: TextLinkProps) {
  return (
    <Link href={href} className={cn("link-arrow", className)}>
      <span>{children}</span>
      <ArrowIcon />
    </Link>
  );
}
