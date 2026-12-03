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
  const navRef = useRef<HTMLElement>(null);

  // While the chapters are being read, flag the page: under 1024px the CSS slides the
  // site header away so the chapter bar takes its place (one bar on a small screen, not two).
  useEffect(() => {
    const tour = navRef.current?.parentElement;
    if (!tour) return;
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = tour.getBoundingClientRect();
      root.toggleAttribute("data-tour-reading", rect.top < 80 && rect.bottom > 140);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      root.removeAttribute("data-tour-reading");
    };
  }, []);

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

  // Fade the edge that has more pills behind it, so a cut-off pill reads as "scroll for more".
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const max = list.scrollWidth - list.clientWidth;
      list.toggleAttribute("data-more-start", list.scrollLeft > 2);
      list.toggleAttribute("data-more-end", list.scrollLeft < max - 2);
    };
    update();
    list.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(list);
    return () => {
      list.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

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
    <nav ref={navRef} className="ft-nav" aria-label={label}>
      <div className="ft-nav-bar">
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
      </div>
    </nav>
  );
}
