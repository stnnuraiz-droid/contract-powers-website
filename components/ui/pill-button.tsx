import Link from "next/link";

import { cn } from "@/lib/utils/cn";

import { ArrowIcon } from "./icons";

interface PillButtonProps {
  label: string;
  href: string;
  /**
   * Figma CP02 / Pill Button: Primary = teal fill, Outline = neutral surface +
   * border, Contrast = transparent with a white border (highlighted pricing card).
   */
  variant?: "primary" | "outline" | "contrast";
  className?: string;
}

/**
 * CP02 / Pill Button (Figma 34:95): pill-shaped CTA with the circular
 * arrow affordance. Both variants keep the teal arrow circle.
 */
export function PillButton({ label, href, variant = "primary", className }: PillButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-[var(--space-4)] rounded-[var(--radius-pill)] py-[var(--space-2)] pl-[24px] pr-[var(--space-2)] text-[14px] uppercase leading-none transition-colors",
        variant === "primary" &&
          "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:brightness-110",
        variant === "outline" &&
          "border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] hover:border-[var(--color-accent)]",
        variant === "contrast" &&
          "border border-[var(--color-foreground)] text-[var(--color-foreground)] hover:border-[var(--color-accent)]",
        className,
      )}
    >
      <span>{label}</span>
      <span
        className={cn(
          "flex size-[36px] items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)]",
          "transition-transform group-hover:translate-x-[2px]",
        )}
      >
        <ArrowIcon />
      </span>
    </Link>
  );
}
