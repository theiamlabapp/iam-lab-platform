"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Ensures client-side route transitions always start cleanly at the top of the page
 * unless navigating to an explicit URL fragment (#hash). Route loading indicators
 * are handled atomically by Next.js App Router's `loading.tsx` boundary so overlays
 * never get stuck over already-rendered pages.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    if (pathname !== prevPathRef.current) {
      prevPathRef.current = pathname;
      if (typeof window !== "undefined" && !window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    }
  }, [pathname]);

  return null;
}
