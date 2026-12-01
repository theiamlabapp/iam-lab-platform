"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { PlatformLogoMarquee } from "./PlatformLogoMarquee";

interface HomeHeroProps {
  badge?: string;
  headline?: string;
  subheadline?: string;
  bgImage?: string;
  ctaPrimaryLabel?: string;
  ctaPrimaryHref?: string;
  ctaSecondaryLabel?: string;
  ctaSecondaryHref?: string;
}

export function HomeHero({
  badge = "International Identity Security and IAM Education",
  headline = "Secure identities. Automate access. Build skilled IAM professionals.",
  subheadline = "The IAM Lab helps organisations strengthen identity security and access management, and helps professionals develop practical, demonstrable IAM skills. We work online, across borders and time zones.",
  bgImage = "/brand/hero-enterprise.jpg",
  ctaPrimaryLabel = "For Organisations",
  ctaPrimaryHref = "/for-organisations",
  ctaSecondaryLabel = "For Professionals",
  ctaSecondaryHref = "/for-professionals",
}: HomeHeroProps = {}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1424] text-white">
      {/* Midnight architectural backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src={bgImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-48 sm:opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 25%, rgba(216, 154, 67, 0.16) 0%, transparent 48%), linear-gradient(105deg, rgba(11, 20, 36, 0.84) 0%, rgba(11, 20, 36, 0.58) 54%, rgba(11, 20, 36, 0.78) 100%)",
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-30" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-14 lg:px-12 lg:pt-24 lg:pb-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#D89A43] uppercase sm:text-xs">
              {badge}
            </p>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]">
            {headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href={ctaPrimaryHref}
              className="inline-flex items-center justify-center border border-[#D89A43] bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-all hover:bg-[#c58832] hover:border-[#c58832] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              {ctaPrimaryLabel}
            </Link>

            <Link
              href={ctaSecondaryHref}
              className="inline-flex items-center justify-center border border-white/25 bg-[#14243B]/60 px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-all hover:border-[#D89A43] hover:bg-[#14243B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D89A43] sm:text-sm"
            >
              {ctaSecondaryLabel}
            </Link>
          </div>
        </motion.div>

        <PlatformLogoMarquee />
      </div>
    </section>
  );
}

export default HomeHero;
