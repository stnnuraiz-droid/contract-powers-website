"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  /** e.g. "14 DAYS", "312", "1.38 GW". Values not starting with a digit render static. */
  value: string;
  className?: string;
  durationMs?: number;
}

const LEADING_NUMBER = /^(\d+(?:[.,]\d+)?)(.*)$/;

/**
 * Counts the leading number up once when 40% in view (design-spec §6 #15).
 * The server renders the final value; reduced motion keeps it. Width is held
 * by tabular figures plus an invisible copy of the final value, and screen
 * readers only ever get the final value.
 */
export function CountUp({ value, className, durationMs = 900 }: CountUpProps) {
  const match = LEADING_NUMBER.exec(value.trim());
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!match) return;
    const el = ref.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const target = Number(match[1].replace(",", "."));
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
    const suffix = match[2];
    let raf = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t); // ease-out-expo
          setDisplay(`${(target * eased).toFixed(decimals)}${suffix}`);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        setDisplay(`${(0).toFixed(decimals)}${suffix}`);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once per value
  }, [value]);

  if (!match) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={className} style={{ display: "inline-grid", fontVariantNumeric: "tabular-nums" }}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" style={{ gridArea: "1 / 1" }}>
        {display}
      </span>
      <span aria-hidden="true" style={{ gridArea: "1 / 1", visibility: "hidden" }}>
        {value}
      </span>
    </span>
  );
}
