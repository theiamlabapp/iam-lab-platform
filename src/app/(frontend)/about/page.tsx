import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Cloud,
  Compass,
  GraduationCap,
  HeartPulse,
  RefreshCw,
  Scale,
  ShieldCheck,
  Target,
} from "lucide-react";
import { CustomCmsSections } from "@/components/CustomCmsSections";
import { FadeIn, ImageReveal } from "@/components/MotionWrappers";
import { SubtleNetworkBackdrop } from "@/components/SubtleNetworkBackdrop";
import {
  findSection,
  getCustomSections,
  getPageData,
  getSiteSettings,
  getWhatsAppHref,
  resolveCtaHref,
} from "@/lib/getPageData";
import { resolveIcon } from "@/lib/iconMap";
import { resolveDraftPreview } from "@/lib/previewHelper";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getPageData("about");
  return buildPageMetadata({
    title: pageData?.title?.replace(/\s*[—|-]\s*The IAM Lab$/i, "") || "About Us",
    description:
      pageData?.meta_description ||
      "The IAM Lab is an international identity security company and IAM education provider operating across the United Kingdom, Nigeria, and online worldwide.",
    path: "/about",
  });
}

const PRINCIPLES = [
  {
    id: "practical",
    title: "Practical first",
    description:
      "Real enterprise scenarios over theory, in consulting and in training.",
    Icon: ShieldCheck,
  },
  {
    id: "scope",
    title: "Honest about scope",
    description:
      "Clear deliverables and realistic outcomes, agreed before work starts.",
    Icon: Scale,
  },
  {
    id: "handover",
    title: "Knowledge that stays",
    description:
      "Documentation and handover so your team can run what we build.",
    Icon: GraduationCap,
  },
  {
    id: "quality",
    title: "Quality service",
    description:
      "Strong relationships and a professional experience for every client and learner.",
    Icon: RefreshCw,
  },
] as const;

const TARGET_SECTORS = [
  {
    id: "financial",
    sector: "Financial Services",
    context: "Target Sector",
    focus:
      "Supporting strict access governance, recertification traceability, and segregation of duties controls.",
    Icon: Building2,
  },
  {
    id: "technology",
    sector: "Technology",
    context: "Target Sector",
    focus:
      "Scalable SSO, lifecycle automation, and cloud identity controls for growing technical environments.",
    Icon: Cloud,
  },
  {
    id: "healthcare",
    sector: "Healthcare",
    context: "Target Sector",
    focus:
      "Timely user provisioning, role-aligned access reviews, and accountable governance over sensitive records.",
    Icon: HeartPulse,
  },
  {
    id: "education",
    sector: "Education & Professional Services",
    context: "Target Sector",
    focus:
      "Reducing manual onboarding friction and unifying access management across directories and applications.",
    Icon: Briefcase,
  },
] as const;

const BUILTIN_ABOUT_SECTIONS = new Set([
  "hero",
  "mission_vision",
  "leadership_profile",
  "principles_list",
  "industries_sectors",
  "where_we_work",
  "closing_cta",
]);

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const allowDraft = await resolveDraftPreview(searchParams);
  const [pageData, settings] = await Promise.all([
    getPageData("about", { allowDraft }),
    getSiteSettings(),
  ]);

  const whatsappHref = getWhatsAppHref(settings.whatsapp_number);
  const heroSec = findSection(pageData, "hero");
  const missionSec = findSection(pageData, "mission_vision");
  const principlesSec = findSection(pageData, "principles_list");
  const sectorsSec = findSection(pageData, "industries_sectors");
  const whereSec = findSection(pageData, "where_we_work");
  const closingSec = findSection(pageData, "closing_cta");
  const customSections = getCustomSections(pageData, BUILTIN_ABOUT_SECTIONS);

  const principlesList =
    Array.isArray(principlesSec?.items) && principlesSec.items.length > 0
      ? principlesSec.items.map((item, idx) => {
          const fallback = PRINCIPLES[idx % PRINCIPLES.length];
          return {
            id: String(item.id || fallback.id),
            title: String(item.title || fallback.title),
            description: String(item.description || fallback.description),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : PRINCIPLES;

  const sectorsList =
    Array.isArray(sectorsSec?.items) && sectorsSec.items.length > 0
      ? sectorsSec.items.map((item, idx) => {
          const fallback = TARGET_SECTORS[idx % TARGET_SECTORS.length];
          return {
            id: String(item.id || fallback.id),
            sector: String(item.sector || item.title || fallback.sector),
            context: String(item.context || fallback.context),
            focus: String(item.focus || item.description || fallback.focus),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : TARGET_SECTORS;

  return (
    <>
      {allowDraft && pageData?.status === "draft" && (
        <div className="bg-[#D89A43] px-4 py-2 text-center font-mono text-xs font-bold text-[#0B1424] uppercase">
          CMS Draft Preview Active &mdash; Changes below are not yet published publicly
        </div>
      )}

      {/* 1. Architectural Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1424] py-24 sm:py-32 lg:py-36">
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={heroSec?.bgImage || "/brand/office-architecture.jpg"}
            alt="The IAM Lab office architecture and executive boardroom"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/95 via-[#0B1424]/85 to-[#14243B]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.25em] text-[#D89A43] uppercase">
                {heroSec?.badge || "Who We Are"}
              </span>
            </div>

            <h1 className="mt-6 text-[1.9rem] leading-[1.14] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {heroSec?.headline ||
                pageData?.hero_headline ||
                "An identity security company built by practitioners."}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              {heroSec?.subheadline ||
                pageData?.hero_subheadline ||
                "The IAM Lab brings together technical IAM expertise, enterprise solutions, practical education, and specialist workforce development. We help organisations secure digital identities and automate access management, and we help professionals build careers in Identity and Access Management."}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 2. Mission, Vision & Engagement Approach Paired with Standalone Photography */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-6">
              <FadeIn>
                <div className="flex items-center gap-2.5 text-[#B07424]">
                  <Target className="h-4.5 w-4.5" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase">
                    {missionSec?.badge || "Our Mission"}
                  </span>
                </div>
                <h2 className="mt-3 text-[1.65rem] leading-[1.2] font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
                  {missionSec?.headline || "Secure access and capable professionals."}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  {missionSec?.subheadline ||
                    "To help organisations manage digital identities and access more securely and effectively, while equipping IAM professionals with the understanding, practice, and confidence to grow."}
                </p>
              </FadeIn>

              <FadeIn delay={0.08} className="border-t border-slate-300 pt-8">
                <div className="flex items-center gap-2.5 text-[#B07424]">
                  <Compass className="h-4.5 w-4.5" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase">
                    {String(missionSec?.visionLabel || "Our Vision")}
                  </span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  {String(
                    missionSec?.visionBody ||
                      "To become a trusted home for practical identity security expertise and professional IAM development, with strong relevance to organisations and talent across Africa and international markets."
                  )}
                </p>
              </FadeIn>

              <FadeIn delay={0.14} className="border-t border-slate-300 pt-8">
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#B07424] uppercase">
                  {String(missionSec?.approachLabel || "Our Approach to Engagement")}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {String(
                    missionSec?.approachBody ||
                      "We start by understanding the organisation's environment and objectives, then define an appropriate scope, approach, deliverables, and governance. Services are agreed through a consultation or statement of work; technology choices depend on the client's requirements and existing architecture."
                  )}
                </p>
              </FadeIn>
            </div>

            <ImageReveal delay={0.14} className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-slate-300 bg-white shadow-lg">
                <Image
                  src={missionSec?.bgImage || "/brand/team-collaboration.jpg"}
                  alt="The IAM Lab identity architects discussing governance designs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 3. What Guides Our Work (Subtle Network Pattern Behind White Surface) */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-24 sm:py-32">
        <SubtleNetworkBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn className="mx-auto mb-16 max-w-2xl text-center">
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#B07424] uppercase">
              {principlesSec?.badge || "What Guides Our Work"}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
              {principlesSec?.headline || "Four principles that guide every engagement."}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 divide-y divide-slate-200 border-t border-b border-slate-200 bg-white/85 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {principlesList.map((p) => {
              const PrincipleIcon = p.Icon;
              return (
                <div key={p.id} className="p-8 lg:px-7">
                  <div className="flex h-10 w-10 items-center justify-center border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                    <PrincipleIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#0B1424]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Industries & Target Markets */}
      <section className="border-b border-white/10 bg-[#0B1424] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.25em] text-[#D89A43] uppercase">
                {sectorsSec?.badge || "Industries & Markets"}
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {sectorsSec?.headline || "Organisations our advisory services are built to support."}
            </h2>
            <p className="mt-3 text-base text-slate-300">
              {sectorsSec?.subheadline ||
                "Designed for teams across financial services, technology, healthcare, education, and professional services seeking structured identity control."}
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 divide-y divide-white/10 border-t border-b border-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
            {sectorsList.map((sec, idx) => {
              const SectorIcon = sec.Icon;
              return (
                <div
                  key={sec.id}
                  className={`p-8 sm:p-10 ${
                    idx >= 2 ? "md:border-t md:border-white/10" : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-[#D89A43]">
                    <SectorIcon className="h-4.5 w-4.5" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-bold tracking-wider uppercase">
                      {sec.context}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-white">
                    {sec.sector}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {sec.focus}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Where We Work — International by Design */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-sm border border-[#14243B] bg-[#0B1424] px-4 py-6 text-white sm:p-10">
            <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
              <Image
                src={whereSec?.bgImage || "/brand/office-architecture.jpg"}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center opacity-22"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/95 via-[#0B1424]/85 to-[#14243B]/80" />
            </div>
            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#D89A43] uppercase">
                  {whereSec?.badge || "Where We Work"}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  {whereSec?.headline || "International by design"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {whereSec?.subheadline ||
                    "Based in the United Kingdom and Nigeria. Training is delivered live online and digital resources are available worldwide. Consulting is delivered remotely, scoped around your time zone."}
                </p>
              </div>
              <div className="flex flex-nowrap items-center gap-1 sm:gap-2.5 shrink-0">
                <span className="whitespace-nowrap rounded-[6px] border border-white/20 bg-[#14243B] px-2 py-1 text-[9.5px] font-semibold text-white sm:px-4 sm:py-2 sm:text-xs">
                  {String(whereSec?.location1 || "United Kingdom")}
                </span>
                <span className="whitespace-nowrap rounded-[6px] border border-white/20 bg-[#14243B] px-2 py-1 text-[9.5px] font-semibold text-white sm:px-4 sm:py-2 sm:text-xs">
                  {String(whereSec?.location2 || "Nigeria")}
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-[6px] border border-[#D89A43]/50 bg-[#14243B] px-2 py-1 text-[9.5px] font-semibold text-[#D89A43] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs">
                  <span className="relative flex h-1.5 w-1.5 shrink-0 sm:h-2 sm:w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] sm:h-2 sm:w-2" />
                  </span>
                  <span>{String(whereSec?.liveLabel || "Online worldwide")}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />

      {/* Closing CTA — Desktop Same-Line Button Alignment */}
      <section className="bg-[#F7F6F2] py-20 text-center sm:py-24">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-3xl font-extrabold text-[#0B1424] sm:text-4xl">
            {closingSec?.headline || "Let’s discuss your identity priorities."}
          </h2>
          <p className="mt-4 text-base text-slate-600">
            {closingSec?.subheadline ||
              "Speak with our team or explore how our scoped services can support your organisation."}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-nowrap sm:items-center">
            {(() => {
              const primaryLabel = closingSec?.ctaPrimary?.label || "Talk to us";
              const primaryHref = resolveCtaHref(
                closingSec?.ctaPrimary?.href,
                primaryLabel,
                whatsappHref,
                "/contact"
              );
              const isExternal = primaryHref.startsWith("http");
              return (
                <a
                  href={primaryHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap bg-[#0B1424] px-7 py-3.5 text-xs font-bold tracking-[0.13em] text-white uppercase transition-colors hover:bg-[#14243B]"
                >
                  {primaryLabel} &rarr;
                </a>
              );
            })()}
            <Link
              href={closingSec?.ctaSecondary?.href || "/for-organisations"}
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap border border-slate-300 bg-white px-7 py-3.5 text-xs font-bold tracking-wider text-[#0B1424] uppercase transition-colors hover:border-[#D89A43]"
            >
              {closingSec?.ctaSecondary?.label || "For Organisations"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
