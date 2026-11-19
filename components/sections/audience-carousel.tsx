"use client";

import { useEffect, useRef, useState } from "react";

import { ArrowIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

interface AudienceCarouselProps {
  selectorLabel?: string;
  roles: { key: string; label: string }[];
  /** Server-rendered cards, one per role, in the same order. */
  children: React.ReactNode[];
}

/**
 * Role selector + card track (Figma 82:540 / 82:557). Selecting a role or
 * using the arrows scrolls its card into view (a swipeable track on narrow
 * screens and on laptops narrower than ~1366px; from there all three cards fit
 * and the selector just marks the role).
 * Scrolling the track by hand keeps the selector in sync.
 */
export function AudienceCarousel({ selectorLabel, roles, children }: AudienceCarouselProps) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLUListElement>(null);
  // While a button-driven scroll runs, the observer must not override the chosen role
  // (when the track cannot scroll far enough, the last cards are visible together).
  const programmatic = useRef(false);
  const programmaticTimer = useRef<number | undefined>(undefined);

  const select = (index: number) => {
    const next = (index + roles.length) % roles.length;
    setActive(next);
    const track = trackRef.current;
    const card = track?.children[next] as HTMLElement | undefined;
    if (track && card) {
      programmatic.current = true;
      window.clearTimeout(programmaticTimer.current);
      programmaticTimer.current = window.setTimeout(() => {
        programmatic.current = false;
      }, 900);
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (track.scrollWidth <= track.clientWidth) return;
        if (programmatic.current) return;
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(Array.from(track.children).indexOf(visible.target));
      },
      { root: track, threshold: 0.6 },
    );
    Array.from(track.children).forEach((child) => observer.observe(child));
    return () => {
      observer.disconnect();
      window.clearTimeout(programmaticTimer.current);
    };
  }, []);

  return (
    <div className="flex flex-col gap-[32px] lg:flex-row lg:items-start min-[1366px]:gap-[48px]">
      {/* (32px between selector and cards below 1366px, Figma 48px from there.) */}
      {/* Desktop: the selector gives up width first (down to its longest label), then the
          cards (tighter gaps below 1366px keep all three visible on 1280px laptops); only
          below ~1250px do the cards stop fitting and the track scrolls like on phones. */}
      <div className="flex flex-col gap-[20px] lg:min-w-[150px] lg:flex-[0_100_240px]">
        {selectorLabel ? (
          <p className="text-eyebrow text-[var(--color-foreground-muted)]">{selectorLabel}</p>
        ) : null}
        <ul className="flex flex-col gap-[20px]">
          {roles.map((role, index) => (
            <li key={role.key} className="flex flex-col gap-[20px] before:h-px before:bg-[var(--color-border)]">
              <button
                type="button"
                onClick={() => select(index)}
                aria-pressed={active === index}
                className={cn(
                  "min-h-[24px] cursor-pointer whitespace-pre text-left text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] transition-colors hover:text-[var(--color-accent)]",
                  active === index ? "text-[var(--color-accent)]" : "text-[var(--color-foreground-muted)]",
                )}
              >
                {`${String(index + 1).padStart(2, "0")}  ${role.label}`}
              </button>
            </li>
          ))}
        </ul>
        {roles.length > 1 ? (
          <div className="flex gap-[var(--space-3)]">
            <button
              type="button"
              onClick={() => select(active - 1)}
              aria-label="Previous role"
              className="flex size-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-background)] text-[var(--color-accent)] transition-colors hover:bg-[var(--color-border)]"
            >
              <ArrowIcon className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => select(active + 1)}
              aria-label="Next role"
              className="flex size-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-background)] text-[var(--color-accent)] transition-colors hover:bg-[var(--color-border)]"
            >
              <ArrowIcon />
            </button>
          </div>
        ) : null}
      </div>

      <ul
        ref={trackRef}
        className="-mx-[var(--site-gutter)] flex snap-x snap-mandatory gap-[24px] overflow-x-auto lg:max-[1365px]:gap-[16px] scroll-px-[var(--site-gutter)] px-[var(--site-gutter)] [scrollbar-width:none] lg:mx-0 lg:min-w-0 lg:flex-[1_1_960px] lg:scroll-px-0 lg:px-0"
      >
        {children.map((card, index) => (
          <li
            key={roles[index]?.key ?? index}
            className="flex w-[86%] max-w-[304px] shrink-0 snap-start sm:w-[304px] lg:w-auto lg:min-w-[280px] lg:shrink lg:basis-[304px]"
          >
            {card}
          </li>
        ))}
      </ul>
    </div>
  );
}
