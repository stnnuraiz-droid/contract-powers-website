import { cn } from "@/lib/utils/cn";

interface IconProps {
  className?: string;
}

/** Right-pointing arrow (Figma Icon / arrow). Inherits `currentColor`. */
export function ArrowIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 13.1667 11.5"
      fill="none"
      aria-hidden="true"
      className={cn("h-[11.5px] w-[13.17px]", className)}
    >
      <path
        d="M0.75 5.75H12.4167M7.41667 10.75L12.4167 5.75L7.41667 0.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Two-line menu glyph (Figma Icon / menu). Inherits `currentColor`. */
export function MenuIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 19.5 9.5"
      fill="none"
      aria-hidden="true"
      className={cn("h-[9.5px] w-[19.5px]", className)}
    >
      <path
        d="M0.75 0.75H18.75M0.75 8.75H18.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Close (×) glyph for the open mobile menu. */
export function CloseIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={cn("h-[14px] w-[14px]", className)}
    >
      <path
        d="M1 1L13 13M13 1L1 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
