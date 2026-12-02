"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface PlatformBrand {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
}

const PLATFORMS: PlatformBrand[] = [
  {
    id: "entra-id",
    name: "Microsoft Entra ID",
    category: "Cloud Identity & Conditional Access",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="9" height="9" fill="#F25022" />
        <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
        <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
        <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
      </svg>
    ),
  },
  {
    id: "active-directory",
    name: "Active Directory",
    category: "Hybrid Enterprise Directory",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true">
        <rect x="9" y="2.5" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.8" />
        <rect x="2.5" y="16" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.8" />
        <rect x="15.5" y="16" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7.5V12M12 12H5.5V16M12 12H18.5V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "okta",
    name: "Okta",
    category: "Workforce SSO & Lifecycle",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="#60A5FA" strokeWidth="3.5" />
      </svg>
    ),
  },
  {
    id: "sailpoint",
    name: "SailPoint",
    category: "Identity Security & IGA",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M12 3L19.5 17H4.5L12 3Z" stroke="#D89A43" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 20H18.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "saviynt",
    name: "Saviynt",
    category: "Converged Identity Governance",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
        <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" stroke="#34D399" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2.6" fill="#D89A43" />
      </svg>
    ),
  },
  {
    id: "cyberark",
    name: "CyberArk",
    category: "Privileged Access Management",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="2.5" stroke="#93C5FD" strokeWidth="1.8" />
        <circle cx="10" cy="12" r="2.2" stroke="#D89A43" strokeWidth="1.8" />
        <path d="M12.2 12H16.5M15 12V14.2" stroke="#D89A43" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

function PlatformTile({
  item,
  variant = "dark",
}: {
  item: PlatformBrand;
  variant?: "dark" | "light";
}) {
  const isLight = variant === "light";

  return (
    <div
      className={
        isLight
          ? "flex shrink-0 items-center gap-3 rounded-sm border border-slate-200 bg-[#F7F6F2]/95 px-4 py-3 text-left shadow-xs transition-colors hover:border-[#D89A43] hover:bg-white"
          : "flex shrink-0 items-center gap-3 rounded-sm border border-white/12 bg-[#111D30]/90 px-4 py-3 text-left transition-colors hover:border-[#D89A43]/60 hover:bg-[#16253C]"
      }
    >
      <span
        className={
          isLight
            ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-[#0B1424]"
            : "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-[#0B1424]"
        }
      >
        {item.icon}
      </span>
      <div className="min-w-0">
        <p
          className={
            isLight
              ? "whitespace-nowrap text-sm font-semibold tracking-tight text-[#0B1424]"
              : "whitespace-nowrap text-sm font-semibold tracking-tight text-white"
          }
        >
          {item.name}
        </p>
        <p
          className={
            isLight
              ? "whitespace-nowrap font-mono text-[10px] tracking-[0.06em] text-[#718096]"
              : "whitespace-nowrap font-mono text-[10px] tracking-[0.06em] text-slate-400"
          }
        >
          {item.category}
        </p>
      </div>
    </div>
  );
}

export function PlatformLogoMarquee({
  variant = "dark",
  embedded = true,
}: {
  variant?: "dark" | "light";
  embedded?: boolean;
} = {}) {
  const shouldReduceMotion = useReducedMotion();
  const isLight = variant === "light";
  const scrollRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const container = scrollRef.current;
    const firstSet = firstSetRef.current;
    if (!container || !firstSet) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current) {
        const setWidth = firstSet.offsetWidth;
        if (setWidth > 0) {
          let next = container.scrollLeft + speedPxPerSec * dt;
          if (next >= setWidth) {
            next -= setWidth;
          }
          container.scrollLeft = next;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [shouldReduceMotion]);

  const pauseTemporarily = (ms = 1400) => {
    pausedRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, ms);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const container = scrollRef.current;
    if (!container) return;
    draggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = container.scrollLeft;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !scrollRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    const setWidth = firstSetRef.current?.offsetWidth || 0;
    let target = dragStartScrollRef.current - dx;
    if (setWidth > 0) {
      if (target < 0) {
        target += setWidth;
        dragStartScrollRef.current += setWidth;
      } else if (target >= setWidth) {
        target -= setWidth;
        dragStartScrollRef.current -= setWidth;
      }
    }
    scrollRef.current.scrollLeft = target;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    pauseTemporarily(1200);
  };

  const handleScrollWrap = () => {
    if (shouldReduceMotion) return;
    const container = scrollRef.current;
    const firstSet = firstSetRef.current;
    if (!container || !firstSet) return;
    const setWidth = firstSet.offsetWidth;
    if (setWidth > 0 && container.scrollLeft >= setWidth) {
      container.scrollLeft -= setWidth;
    }
  };

  return (
    <div
      className={
        embedded
          ? "mx-auto mt-10 max-w-7xl border-t border-white/10 pt-8 sm:mt-14 sm:pt-10"
          : "mx-auto max-w-7xl"
      }
    >
      <div className="mb-5 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {!embedded && (
            <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
          )}
          <p
            className={
              isLight
                ? "font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase"
                : "font-mono text-[11px] font-semibold tracking-[0.22em] text-[#D89A43] uppercase"
            }
          >
            Platforms We Work With
          </p>
        </div>
        <p className={isLight ? "text-xs text-[#718096]" : "text-xs text-slate-400"}>
          Enterprise identity directories, IGA, SSO, lifecycle automation &amp; PAM ecosystems
        </p>
      </div>

      {shouldReduceMotion ? (
        <div
          className="flex gap-3 overflow-x-auto pb-1 no-scrollbar touch-pan-x"
          aria-label="Platforms we work with"
        >
          {PLATFORMS.map((platform) => (
            <PlatformTile key={platform.id} item={platform} variant={variant} />
          ))}
        </div>
      ) : (
        <div className="relative" aria-label="Platforms we work with">
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r sm:w-14 ${
              isLight ? "from-white to-transparent" : "from-[#0B1424] to-transparent"
            }`}
            aria-hidden="true"
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l sm:w-14 ${
              isLight ? "from-white to-transparent" : "from-[#0B1424] to-transparent"
            }`}
            aria-hidden="true"
          />

          <div
            ref={scrollRef}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
              draggingRef.current = false;
            }}
            onTouchStart={() => {
              pausedRef.current = true;
            }}
            onTouchEnd={() => pauseTemporarily(1600)}
            onWheel={() => pauseTemporarily(1400)}
            onScroll={handleScrollWrap}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="flex overflow-x-auto py-1 no-scrollbar select-none touch-pan-x cursor-grab active:cursor-grabbing"
          >
            <div ref={firstSetRef} className="flex shrink-0 items-center gap-3 pr-3">
              {PLATFORMS.map((platform) => (
                <PlatformTile key={platform.id} item={platform} variant={variant} />
              ))}
            </div>
            <div className="flex shrink-0 items-center gap-3 pr-3" aria-hidden="true">
              {PLATFORMS.map((platform) => (
                <PlatformTile key={`${platform.id}-dup`} item={platform} variant={variant} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
