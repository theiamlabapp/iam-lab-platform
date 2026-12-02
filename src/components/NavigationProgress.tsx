"use client";

import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentKey = `${pathname}?${searchParams?.toString() || ""}`;

  const [visible, setVisible] = useState(false);
  const [prevKey, setPrevKey] = useState(currentKey);
  const prevPathRef = useRef(pathname);
  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  if (currentKey !== prevKey) {
    setPrevKey(currentKey);
    if (visible) {
      setVisible(false);
    }
  }

  // Always reset scroll to top cleanly when navigating to a new page (unless navigating to a #hash)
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

  useEffect(() => {
    clearTimers();
  }, [currentKey]);

  useEffect(() => {
    const startNavigation = () => {
      clearTimers();

      delayTimerRef.current = setTimeout(() => {
        setVisible(true);

        // Prevent hanging indefinitely if route transition is cancelled
        safetyTimerRef.current = setTimeout(() => {
          clearTimers();
          setVisible(false);
        }, 8000);
      }, 60);
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("#")
      ) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        const currentUrl = new URL(window.location.href);
        if (dest.pathname === currentUrl.pathname && dest.search === currentUrl.search) {
          return;
        }
        startNavigation();
      } catch {
        // ignore invalid URLs
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1424]/35 backdrop-blur-[2px]"
    >
      <div className="flex flex-col items-center rounded-xl border border-slate-200/80 bg-white px-8 py-6 shadow-2xl">
        <div className="relative mb-4 h-12 w-12 overflow-hidden rounded-[10px] bg-white p-1.5 shadow-sm ring-1 ring-slate-200">
          <Image
            src="/brand/the-iam-lab-logo.png"
            alt="The IAM Lab"
            width={36}
            height={36}
            className="h-full w-full object-contain"
            priority
          />
        </div>
        <div
          className="mb-3 h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-[#D89A43]"
          aria-hidden="true"
        />
        <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase">
          Loading...
        </span>
      </div>
    </div>
  );
}
