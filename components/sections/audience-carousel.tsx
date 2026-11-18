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
 * screens; on desktop all cards fit and the selector just marks the role).
 * Scrolling the track by hand keeps the selector in sync.
 */
export function AudienceCarousel({ selectorLabel, roles, children }: AudienceCarouselProps) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLUListElement>(null);

  const select = (index: number) => {
    const next = (index + roles.length) % roles.length;
    setActive(next);
    const track = trackRef.current;
    const card = track?.children[next] as HTMLElement | undefined;
    if (track && card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (track.scrollWidth <= track.clientWidth) return;
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(Array.from(track.children).indexOf(visible.target));
      },
      { root: track, threshold: 0.6 },
    );
    Array.from(track.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col gap-[32px] lg:flex-row lg:items-start lg:gap-[48px]">
      <div className="flex flex-col gap-[20px] lg:w-[240px] lg:shrink-0">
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
        className="-mx-[var(--site-gutter)] flex snap-x snap-mandatory gap-[24px] overflow-x-auto scroll-px-[var(--site-gutter)] px-[var(--site-gutter)] [scrollbar-width:none] lg:mx-0 lg:overflow-visible lg:px-0"
      >
        {children.map((card, index) => (
          <li key={roles[index]?.key ?? index} className="flex w-[86%] max-w-[304px] shrink-0 snap-start sm:w-[304px]">
            {card}
          </li>
        ))}
      </ul>
    </div>
  );
}
