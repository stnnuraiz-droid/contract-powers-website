"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Same-page jump links (`#demo`, `#pricing`, the skip link, the tour chapters).
 *
 * - The target is on this page: scroll to it here. The Next.js router ignores a
 *   click on a link whose hash is already in the address bar (so "Book a demo"
 *   did nothing the second time), and it appended the hash to an existing one
 *   (`/#solutions#demo`). Keyboard activation also moves focus to the target.
 * - The target is not on this page: CMS links such as "#pricing" point at
 *   homepage sections, so on other pages (About, Compare…) the click goes to
 *   the homepage section instead.
 */
export function HashLinkFallback() {
  const router = useRouter();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href*='#']") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      const id = decodeURIComponent(url.hash.slice(1));
      if (!id || url.origin !== window.location.origin) return;

      const samePage = url.pathname === window.location.pathname && url.search === window.location.search;
      const target = samePage ? document.getElementById(id) : null;
      if (target) {
        event.preventDefault();
        jumpTo(target, url.hash, event.detail === 0);
        return;
      }
      if (link.getAttribute("href")?.startsWith("#") && window.location.pathname !== "/") {
        event.preventDefault();
        router.push(`/#${id}`);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}

function jumpTo(target: HTMLElement, hash: string, fromKeyboard: boolean) {
  const next = `${window.location.pathname}${window.location.search}${hash}`;
  // `null` state lets the Next.js router pick up the new address.
  if (window.location.hash === hash) window.history.replaceState(null, "", next);
  else window.history.pushState(null, "", next);
  // Next frame: a menu sheet closing on the same click has restored page scrolling by then.
  // The CSS scroll-behavior (smooth unless reduced motion) and scroll-margin-top apply.
  requestAnimationFrame(() => {
    target.scrollIntoView({ block: "start" });
    // A hidden marker (the #audit anchor) hands focus to its section.
    const focusable = target.getAttribute("aria-hidden") === "true" ? target.closest("section") : target;
    if (fromKeyboard && focusable) {
      if (!focusable.matches("a[href], button, input, select, textarea, summary, [tabindex]")) focusable.setAttribute("tabindex", "-1");
      focusable.focus({ preventScroll: true });
    }
  });
}
