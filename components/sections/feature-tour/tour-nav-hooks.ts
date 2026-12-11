"use client";

import { type RefObject, useEffect, useState } from "react";

/**
 * While the chapters are being read, flag the page (`data-tour-reading` on
 * <html>): the CSS slides the site header away so the chapter bar takes its
 * place, one bar at the top of the screen instead of two.
 */
export function useTourReading(navRef: RefObject<HTMLElement | null>) {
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
  }, [navRef]);
}

/** Scroll spy: the chapter crossing a band across the middle of the viewport is "current". */
export function useActiveChapter(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(" ");

  useEffect(() => {
    const chapters = key
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (chapters.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    chapters.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

/**
 * The pill row scrolls sideways only when it can't fit (long CMS labels): fade
 * the edge that has more pills behind it, and keep the current pill in view
 * (scrolls the row, never the page).
 */
export function usePillRow(listRef: RefObject<HTMLOListElement | null>, active: string | null) {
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
  }, [listRef]);

  useEffect(() => {
    const list = listRef.current;
    const pill = active ? list?.querySelector<HTMLElement>(`[data-target="${active}"]`) : null;
    if (!list || !pill || list.scrollWidth <= list.clientWidth) return;
    const offset = pill.getBoundingClientRect().left - list.getBoundingClientRect().left;
    const left = list.scrollLeft + offset - (list.clientWidth - pill.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [listRef, active]);
}

/** Phone chapter list: Esc (focus back to the button) and a tap outside close it. */
export function useDismiss(
  open: boolean,
  close: () => void,
  barRef: RefObject<HTMLElement | null>,
  buttonRef: RefObject<HTMLButtonElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, close, barRef, buttonRef]);
}
