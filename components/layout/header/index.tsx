"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import logoWhite from "@/assets/brand/contractpower-logo-white.svg";
import { ArrowIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";
import { BRAND_NAME } from "@/lib/utils/brand";
import { cn } from "@/lib/utils/cn";
import { opensNewTab } from "@/lib/utils/site-links";
import type { NavigationItem } from "@/types/settings";

export interface HeaderProps {
  items: NavigationItem[];
  loginUrl?: string;
  ctaLabel: string;
  ctaUrl: string;
}

/**
 * Header (design-spec §5.1): the mandated Figma logo (unaltered SVG), CMS nav,
 * "Log in" and the demo CTA. Transparent over the hero; a blurred solid layer
 * and a 1px "charge line" (reading progress) fade in on scroll — pure CSS
 * scroll timelines, solid by default where unsupported.
 *
 * A client component (menu state), so it takes only plain props: no Sanity
 * code or settings document reaches the browser.
 */
export function Header({ items, loginUrl, ctaLabel, ctaUrl }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // "Get a demo" opens the HubSpot scheduler in a new tab, like the old site's "Book a walkthrough".
  const ctaTab = opensNewTab(ctaUrl) ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};
  const ctaNote = opensNewTab(ctaUrl) ? <span className="sr-only"> (opens in a new tab)</span> : null;
  const sheetRef = useRef<HTMLDivElement>(null);

  // Mobile sheet: Esc closes (focus back to the toggle), Tab is trapped, the page doesn't scroll behind it.
  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    sheet?.querySelector<HTMLElement>("a, button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !sheet) return;
      const focusables = [toggleRef.current, ...Array.from(sheet.querySelectorAll<HTMLElement>("a, button"))].filter(
        (el): el is HTMLElement => Boolean(el),
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [open]);

  // Close the sheet if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => media.matches && setOpen(false);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const closeOnLink = (event: React.MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  };

  return (
    <header className={cn("site-header theme-island fixed inset-x-0 top-0 z-50", open && "is-open")}>
      {/* Floating rounded bar: logo · links · log in + demo, all inside one pill. */}
      <div className="container-x">
        <div className="nav-pill">
          <Link href="/" aria-label={`${BRAND_NAME} home`} className="nav-logo">
            <Image src={logoWhite} alt="" priority className="h-[34px] w-auto lg:h-[38px]" />
          </Link>

          <nav aria-label="Main" className="site-nav hidden lg:flex">
            <ul className="flex items-center gap-[4px]">
              {items.map((item) => (
                <li key={item._key}>
                  <Link
                    href={item.url ?? "#"}
                    target={item.openInNewTab ? "_blank" : undefined}
                    rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                    className="nav-link t-ui"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            {loginUrl ? (
              <Link href={loginUrl} className="btn btn-quiet btn-sm hidden lg:inline-flex">
                <span>Log in</span>
              </Link>
            ) : null}
            {/* Below 360px the logo, CTA and menu button don't fit one row; the CTA stays in the menu sheet. */}
            <Link href={ctaUrl} {...ctaTab} className={cn("btn btn-primary btn-sm max-[359px]:hidden", open && "max-lg:hidden")}>
              <span>
                {ctaLabel}
                {ctaNote}
              </span>
              <ArrowIcon className="btn-arrow" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="nav-menu-btn lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={sheetRef}
        hidden={!open}
        className="mobile-sheet fixed inset-x-0 bottom-0 top-[calc(var(--header-h)+20px)] overflow-y-auto bg-[var(--night-0)] lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col pb-[32px] pt-[8px]">
          <nav aria-label="Main (mobile)" onClick={closeOnLink}>
            <ul>
              {items.map((item, index) => (
                <li key={item._key} className="mobile-link border-b border-[var(--line-1)]" style={{ ["--i" as string]: index }}>
                  <Link
                    href={item.url ?? "#"}
                    target={item.openInNewTab ? "_blank" : undefined}
                    rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                    className="flex h-[72px] items-center gap-[16px] text-[var(--text-1)]"
                  >
                    <span className="t-micro w-[24px] text-[var(--text-3)]">{String(index + 1).padStart(2, "0")}</span>
                    <span className="t-display-m">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col gap-[12px] pt-[40px]" onClick={closeOnLink}>
            {loginUrl ? (
              <Link href={loginUrl} className="btn btn-secondary btn-lg w-full">
                <span>Log in</span>
              </Link>
            ) : null}
            <Link href={ctaUrl} {...ctaTab} className="btn btn-primary btn-lg w-full">
              <span>
                {ctaLabel}
                {ctaNote}
              </span>
              <ArrowIcon className="btn-arrow" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
