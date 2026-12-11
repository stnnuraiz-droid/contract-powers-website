"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";

interface AudienceTabsProps {
  /** Accessible name for the tablist (CMS selectorLabel). */
  label?: string;
  roles: { key: string; label: string }[];
  /** Server-rendered cards, one per role, in the same order. */
  children: React.ReactNode[];
}

/** The tabs pattern only applies at tablet widths (design-spec §5.7); elsewhere every card is visible. */
const TABS_QUERY = "(min-width: 768px) and (max-width: 1023px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(TABS_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const getSnapshot = () => window.matchMedia(TABS_QUERY).matches;
const getServerSnapshot = () => false;

/**
 * Audience card layout island. Server-rendered cards are always in the page: a
 * stacked list at 390, a 3-up grid from 1024. Only at 768–1023, once hydrated, it
 * becomes a WAI-ARIA tabs widget (roving tabindex, arrows / Home / End, selection
 * follows focus) showing a single card. Without JS every card stays visible.
 */
export function AudienceTabs({ label, roles, children }: AudienceTabsProps) {
  const isTabs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + roles.length) % roles.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        select(active + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        select(active - 1);
        break;
      case "Home":
        event.preventDefault();
        select(0);
        break;
      case "End":
        event.preventDefault();
        select(roles.length - 1);
        break;
    }
  };

  return (
    <div>
      {isTabs ? (
        <div role="tablist" aria-label={label || "Role"} onKeyDown={onKeyDown} className={roles.length > 3 ? "aud-tablist is-wrapped" : "aud-tablist"}>
          {roles.map((role, index) => {
            const selected = index === active;
            return (
              <button
                key={role.key}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                data-selected={selected}
                onClick={() => setActive(index)}
                className="aud-tab"
              >
                <span aria-hidden="true" className="node node-sm aud-tab-node" />
                <span>{role.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div role={isTabs ? undefined : "list"} className="aud-grid">
        {children.map((card, index) => (
          <div
            key={roles[index]?.key ?? index}
            role={isTabs ? "tabpanel" : "listitem"}
            id={isTabs ? `${baseId}-panel-${index}` : undefined}
            aria-labelledby={isTabs ? `${baseId}-tab-${index}` : undefined}
            hidden={isTabs && index !== active}
            className="aud-panel"
            data-reveal={isTabs ? undefined : ""}
          >
            {card}
          </div>
        ))}
      </div>
    </div>
  );
}
