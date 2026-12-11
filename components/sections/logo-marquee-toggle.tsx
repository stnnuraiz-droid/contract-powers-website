"use client";

import { useState } from "react";

import { PlayIcon, Svg } from "@/components/ui/icons";

/**
 * Pause / play for the moving logo row (WCAG 2.2.2: motion that starts by
 * itself and lasts over five seconds needs a way to stop it). Sets
 * `data-paused` on the logo row; hidden when reduced motion already stops it.
 */
export function LogoMarqueeToggle() {
  const [paused, setPaused] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={paused}
      aria-label="Pause the moving logos"
      onClick={(event) => {
        const row = event.currentTarget.closest(".logo-row");
        row?.toggleAttribute("data-paused", !paused);
        setPaused(!paused);
      }}
      className="logo-toggle"
    >
      {paused ? (
        <PlayIcon className="h-[12px] w-[12px]" />
      ) : (
        <Svg size={14} strokeWidth={2}>
          <path d="M7 4.5v11M13 4.5v11" />
        </Svg>
      )}
    </button>
  );
}
