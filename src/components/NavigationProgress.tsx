"use client";

import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const MIN_PRELOADER_MS = 1500;
const FADE_OUT_MS = 300;
const MAX_SAFETY_MS = 6000;

type Phase = "hidden" | "visible" | "fading";

/**
 * Displays a smooth, intentional ~1.5s branded preloader during client-side
 * route transitions and resets scroll cleanly to the top of each new page.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentKey = `${pathname}?${searchParams?.toString() || ""}`;

  const [phase, setPhase] = useState<Phase>("hidden");
  const [runId, setRunId] = useState(0);

  const prevPathRef = useRef(pathname);
  const prevKeyRef = useRef(currentKey);
  const isLoadingRef = useRef(false);
  const startedAtRef = useRef(0);

  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const triggerFadeOut = useCallback(() => {
    clearTimers();
    isLoadingRef.current = false;
    setPhase("fading");

    fadeTimerRef.current = setTimeout(() => {
      fadeTimerRef.current = null;
      setPhase("hidden");
    }, FADE_OUT_MS);
  }, [clearTimers]);

  // Reset scroll cleanly on pathname changes and release the preloader after MIN_PRELOADER_MS
  useEffect(() => {
    if (pathname !== prevPathRef.current) {
      prevPathRef.current = pathname;
      if (typeof window !== "undefined" && !window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    }

    if (currentKey !== prevKeyRef.current) {
      prevKeyRef.current = currentKey;

      if (isLoadingRef.current) {
        if (holdTimerRef.current) {
          clearTimeout(holdTimerRef.current);
        }
        const elapsed = Date.now() - startedAtRef.current;
        const remaining = Math.max(0, MIN_PRELOADER_MS - elapsed);

        holdTimerRef.current = setTimeout(() => {
          holdTimerRef.current = null;
          triggerFadeOut();
        }, remaining);
      }
    }
  }, [pathname, currentKey, triggerFadeOut]);

  useEffect(() => {
    const startNavigation = () => {
      clearTimers();
      isLoadingRef.current = true;
      startedAtRef.current = Date.now();
      setRunId((id) => id + 1);
      setPhase("visible");

      // Fail-safe so the overlay can never stay stuck if a navigation is aborted
      safetyTimerRef.current = setTimeout(() => {
        triggerFadeOut();
      }, MAX_SAFETY_MS);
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
  }, [clearTimers, triggerFadeOut]);

  if (phase === "hidden") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F6F2]/95 backdrop-blur-md transition-opacity duration-300 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center rounded-xl border border-slate-200/90 bg-white px-9 py-7 shadow-2xl">
        <div className="relative mb-4 h-13 w-13 overflow-hidden rounded-[10px] bg-white p-1.5 shadow-sm ring-1 ring-slate-200">
          <Image
            src="/brand/the-iam-lab-logo.png"
            alt="The IAM Lab"
            width={40}
            height={40}
            className="h-full w-full object-contain"
            priority
          />
        </div>
        <div
          className="mb-3.5 h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-[#D89A43]"
          aria-hidden="true"
        />
        <span className="mb-3 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase">
          Loading The IAM Lab...
        </span>
        <div className="h-1 w-36 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
          <div
            key={runId}
            className="iam-preloader-bar h-full w-full rounded-full bg-gradient-to-r from-[#B07424] via-[#D89A43] to-[#B07424]"
          />
        </div>
      </div>
    </div>
  );
}
