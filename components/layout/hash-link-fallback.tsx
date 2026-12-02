"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * CMS links such as "#pricing" point at homepage sections. On other pages
 * (About, Compare…) that anchor does not exist, so a click is sent to the
 * homepage section instead. Anchors that do exist on the page (e.g. #demo)
 * keep working in place.
 */
export function HashLinkFallback() {
  const router = useRouter();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href^='#']") : null;
      const id = link?.getAttribute("href")?.slice(1);
      if (!id || window.location.pathname === "/" || document.getElementById(id)) return;
      event.preventDefault();
      router.push(`/#${id}`);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
