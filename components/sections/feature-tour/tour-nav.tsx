"use client";

import { useCallback, useId, useRef, useState } from "react";

import { ChevronDownIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

import { useActiveChapter, useDismiss, usePillRow, useTourReading } from "./tour-nav-hooks";

interface TourNavProps {
  items: { id: string; label: string; number: string }[];
  /** Accessible name of the chapter bar. */
  label?: string;
}

/**
 * Sticky chapter bar for the feature tour; while the chapters are read it takes
 * the site header's place at the top of the screen. Plain anchor links (they
 * work without JavaScript); the chapter in view is marked with `aria-current`.
 *
 * The bar sizes itself to the room it has (container queries in feature-tour.css):
 * every chapter by name when they fit; otherwise numbered circles with the
 * current chapter named; on a phone one button naming the current chapter that
 * opens the full list. Nothing is ever cut off.
 */
export function TourNav({ items, label }: TourNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  const active = useActiveChapter(items.map((item) => item.id));
  useTourReading(navRef);
  usePillRow(listRef, active);
  useDismiss(open, close, barRef, buttonRef);

  const current = items.find((item) => item.id === active) ?? items[0];
  if (!current) return null;

  return (
    <nav ref={navRef} className="ft-nav" aria-label={label}>
      <div ref={barRef} className={cn("ft-nav-bar", open && "is-open")}>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
          className="ft-nav-picker"
        >
          <span className="sr-only">Chapter </span>
          <span className="ft-nav-num">{current.number}</span>{" "}
          <span className="ft-nav-picker-label">{current.label}</span>
          <ChevronDownIcon className="ft-nav-chevron" />
        </button>
        <ol id={listId} ref={listRef} className="ft-nav-list">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                data-target={item.id}
                title={item.label}
                aria-current={active === item.id ? "true" : undefined}
                onClick={close}
                className={cn("ft-nav-pill", active === item.id && "is-active")}
              >
                <span className="ft-nav-num">{item.number}</span>{" "}
                <span className="ft-nav-label">{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
