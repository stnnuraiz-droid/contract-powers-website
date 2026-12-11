"use client";

import { usePathname } from "next/navigation";

import { COMPARE_PATH } from "@/constants/site-links";

interface FooterSwitchProps {
  standard: React.ReactNode;
  compare?: React.ReactNode;
}

/**
 * Picks the footer for the current page: the Compare page closes with the old site's short
 * comparison footer, every other page (and the 404) with the site footer. Both footers are
 * server-rendered; only this choice runs in the browser, so the footer stays in the layout.
 */
export function FooterSwitch({ standard, compare }: FooterSwitchProps) {
  const pathname = usePathname();
  return <>{compare && pathname === COMPARE_PATH ? compare : standard}</>;
}
