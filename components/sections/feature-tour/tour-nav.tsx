"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils/cn";

interface TourNavProps {
  items: { id: string; label: string; number: string }[];
  /** Accessible name of the chapter bar. */
  label?: string;
}

/**
 * Sticky chapter bar for the feature tour. Plain anchor links (they work
 * without JavaScript); the chapter in view is marked with `aria-current` and
 * scrolled into the bar on narrow screens.
 */
export function TourNav({ items, label }: TourNavProps) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const chapters = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => el !== null);
    if (chapters.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      // A band across the middle of the viewport decides which chapter is "current".
      { rootMargin: "-40% 0px -55% 0px" },
    );
    chapters.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  // Keep the current pill visible inside the horizontally scrolling bar (never scrolls the page).
  useEffect(() => {
    const list = listRef.current;
    const pill = active ? list?.querySelector<HTMLElement>(`[data-target="${active}"]`) : null;
    if (!list || !pill) return;
    const offset = pill.getBoundingClientRect().left - list.getBoundingClientRect().left;
    const left = list.scrollLeft + offset - (list.clientWidth - pill.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  return (
    <nav className="ft-nav" aria-label={label}>
      <ol ref={listRef} className="ft-nav-list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-target={item.id}
              aria-current={active === item.id ? "true" : undefined}
              className={cn("ft-nav-pill", active === item.id && "is-active")}
            >
              <span className="ft-nav-num">{item.number}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
