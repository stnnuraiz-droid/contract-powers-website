"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import logoWhite from "@/assets/brand/contractpower-logo-white.svg";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { PillButton } from "@/components/ui/pill-button";
import { cn } from "@/lib/utils/cn";
import type { NavigationItem } from "@/types/settings";

export interface HeaderProps {
  items: NavigationItem[];
  loginUrl?: string;
  ctaLabel: string;
  ctaUrl: string;
  /** Resolved on the server (app/layout.tsx); null → bundled white wordmark. */
  logo: { src: string; alt: string } | null;
}

/**
 * Transparent header over the hero (Figma 82:144): wordmark left; nav
 * items, LOG IN and the Book-a-demo pill right. Collapses to the menu
 * glyph below lg.
 *
 * A client component (menu state), so it takes only plain, pre-resolved
 * props: no Sanity code or full settings document reaches the browser.
 */
export function Header({ items, loginUrl, ctaLabel, ctaUrl, logo }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Esc closes the mobile menu and returns focus to its toggle.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex w-full max-w-[var(--site-max-width)] items-center justify-between px-[var(--site-gutter)] pt-[28px] lg:pt-[40px]">
        <Link href="/" aria-label="Contract Power — home" className="shrink-0">
          {logo ? (
            <Image
              src={logo.src}
              alt={logo.alt}
              width={161}
              height={59}
              priority
              // Already sized by the Sanity CDN; also keeps SVG logos away from the image optimizer.
              unoptimized
            />
          ) : (
            <Image src={logoWhite} alt="Contract Power" width={161} height={59} priority />
          )}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[32px] lg:flex">
          {items.map((item) => (
            <Link
              key={item._key}
              href={item.url ?? "#"}
              target={item.openInNewTab ? "_blank" : undefined}
              rel={item.openInNewTab ? "noopener noreferrer" : undefined}
              className="text-[length:var(--text-nav)] uppercase leading-[var(--leading-nav)] text-[var(--color-foreground)] transition-colors hover:text-[var(--color-accent)]"
            >
              {item.label}
            </Link>
          ))}
          {loginUrl ? (
            <Link
              href={loginUrl}
              className="text-[length:var(--text-nav)] uppercase leading-[var(--leading-nav)] text-[var(--color-foreground)] transition-colors hover:text-[var(--color-accent)]"
            >
              Log in
            </Link>
          ) : null}
          <PillButton label={ctaLabel} href={ctaUrl} variant="primary" />
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="flex size-[40px] items-center justify-center text-[var(--color-foreground)] lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "mx-[var(--site-gutter)] mt-[12px] rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-background)] p-[var(--space-6)] lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        {/* Any link or the CTA closes the menu (event delegation covers the PillButton too). */}
        <nav
          aria-label="Main (mobile)"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
          className="flex flex-col gap-[var(--space-3)]"
        >
          {items.map((item) => (
            <Link
              key={item._key}
              href={item.url ?? "#"}
              target={item.openInNewTab ? "_blank" : undefined}
              rel={item.openInNewTab ? "noopener noreferrer" : undefined}
              className="flex min-h-[32px] items-center text-[length:var(--text-nav)] uppercase leading-[var(--leading-nav)] text-[var(--color-foreground)]"
            >
              {item.label}
            </Link>
          ))}
          {loginUrl ? (
            <Link
              href={loginUrl}
              className="flex min-h-[32px] items-center text-[length:var(--text-nav)] uppercase leading-[var(--leading-nav)] text-[var(--color-foreground)]"
            >
              Log in
            </Link>
          ) : null}
          <PillButton label={ctaLabel} href={ctaUrl} variant="primary" className="mt-[var(--space-2)] self-start" />
        </nav>
      </div>
    </header>
  );
}
