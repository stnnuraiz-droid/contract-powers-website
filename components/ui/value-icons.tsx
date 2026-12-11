import { Svg } from "@/components/ui/icons";

/**
 * Value icons (2026-12-09): the old site's four value emoji (🎯 🔒 ⚡ 🤝) redrawn in our
 * "Live Line" style (20px, 1.5px stroke, currentColor). Decorative: the title names the value.
 */

interface IconProps {
  className?: string;
}

/** Target with an arrow in the centre: industry depth. */
export function TargetIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="9.25" cy="10.75" r="6.75" />
      <circle cx="9.25" cy="10.75" r="3.25" />
      <path d="m9.25 10.75 7-7M13.5 4v2.5H16M15 2.5V5h2.5" />
    </Svg>
  );
}

/** Padlock: your data is never our product. */
export function LockIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4" y="8.75" width="12" height="8.75" rx="2" />
      <path d="M6.75 8.75V6.25a3.25 3.25 0 0 1 6.5 0v2.5M10 12.25v2" />
    </Svg>
  );
}

/** Lightning bolt: speed. */
export function BoltIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M11.25 2.25 4.5 11.25h5l-.75 6.5 6.75-9h-5l.75-6.5Z" />
    </Svg>
  );
}

/** Two hands meeting: AI supports the team. */
export function HandshakeIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M1.75 6.5h2.5l2.5-1.5h3.5l-3.25 3.1a1.25 1.25 0 0 0 1.7 1.83L11 8.5l4.75 4.25" />
      <path d="M18.25 6.5h-2.5L13.5 5" />
      <path d="M15.75 6.5v6.25l-1.5 1.25M4.25 6.5v6.25l3 2.75a1.1 1.1 0 0 0 1.6-1.5M8.85 14l1.4 1.25a1.1 1.1 0 0 0 1.6-1.5M11.85 13.75l.9.75a1.1 1.1 0 0 0 1.5-1.6l-.85-.75" />
    </Svg>
  );
}
