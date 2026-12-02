import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpenCheck,
  Bot,
  Compass,
  KeyRound,
  Layers,
  LockKeyhole,
  SearchCheck,
  Users,
  Workflow,
} from "lucide-react";
import { CustomCmsSections } from "@/components/CustomCmsSections";
import { JsonLd } from "@/components/JsonLd";
import { PlatformLogoMarquee } from "@/components/PlatformLogoMarquee";
import { SubtleNetworkBackdrop } from "@/components/SubtleNetworkBackdrop";
import {
  findSection,
  getCustomSections,
  getPageData,
  getSiteSettings,
  getWhatsAppHref,
} from "@/lib/getPageData";
import { resolveIcon } from "@/lib/iconMap";
import { resolveDraftPreview } from "@/lib/previewHelper";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getPageData("for-organisations");
  return buildPageMetadata({
    title: pageData?.title?.replace(/\s*[—|-]\s*The IAM Lab$/i, "") || "For Organisations",
    description:
      pageData?.meta_description ||
      "Enterprise IAM strategy and assessments, identity governance, lifecycle automation with PowerShell & Microsoft Graph, SSO/MFA, PAM, and Agentic AI for IAM.",
    path: "/for-organisations",
    keywords: [
      "Enterprise IAM Consulting",
      "Identity Governance Services",
      "JML Lifecycle Automation",
      "Microsoft Entra ID Implementation",
      "Privileged Access Management Consulting",
    ],
  });
}

const CAPABILITIES = [
  {
    number: "01",
    title: "IAM strategy and assessments",
    summary: "Find the gaps and set priorities.",
    detail:
      "Assess current identity processes, directory architecture, risks, governance maturity, and business requirements to produce a practical, prioritised improvement roadmap.",
    Icon: Compass,
  },
  {
    number: "02",
    title: "Identity governance",
    summary: "Access requests, approvals and reviews.",
    detail:
      "Design structured access request workflows, manager and application-owner approvals, periodic access recertification reviews, role models, and least-privilege oversight.",
    Icon: Users,
  },
  {
    number: "03",
    title: "Lifecycle automation",
    summary: "Joiner, mover and leaver with PowerShell and Microsoft Graph.",
    detail:
      "Automate employee onboarding, role transitions, and timely offboarding across HR triggers, Microsoft Entra ID, Active Directory, and connected business applications.",
    Icon: Workflow,
  },
  {
    number: "04",
    title: "Access management",
    summary: "SSO, MFA, Conditional Access and app onboarding.",
    detail:
      "Standardise authentication using Single Sign-On, risk-based Multi-Factor Authentication, Conditional Access policies, and clean enterprise application onboarding.",
    Icon: LockKeyhole,
  },
  {
    number: "05",
    title: "Privileged access",
    summary: "Control and monitor administrative access.",
    detail:
      "Reduce standing privilege across cloud and hybrid directories through just-in-time role elevation, approval gates, and auditable administrative access workflows.",
    Icon: KeyRound,
  },
  {
    number: "06",
    title: "Agentic AI for IAM",
    summary: "Secure, intelligent identity operations.",
    detail:
      "Introduce controlled, well-governed automation and agentic workflows to improve identity triage, access intelligence, and operational consistency without bypassing oversight.",
    Icon: Bot,
  },
];

const DELIVERY_PRINCIPLES = [
  {
    step: "01",
    title: "Scope around your environment",
    detail: "We start with your existing platforms, operational constraints, and real identity risks.",
    Icon: SearchCheck,
  },
  {
    step: "02",
    title: "Deliver clearly scoped outcomes",
    detail: "Agreed milestones, transparent deliverables, and clean engineering implementation.",
    Icon: Layers,
  },
  {
    step: "03",
    title: "Hand over knowledge that stays",
    detail: "Full operational documentation and runbooks so your internal team can run what we build.",
    Icon: BookOpenCheck,
  },
];

const BUILTIN_ORG_SECTIONS = new Set([
  "hero",
  "capabilities",
  "platforms_band",
  "delivery_model",
  "closing_cta",
]);

export default async function ForOrganisationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const allowDraft = await resolveDraftPreview(searchParams);
  const [pageData, siteSettings] = await Promise.all([
    getPageData("for-organisations", { allowDraft }),
    getSiteSettings(),
  ]);
  const whatsappHref = getWhatsAppHref(siteSettings.whatsapp_number);

  const heroSec = findSection(pageData, "hero");
  const capsSec = findSection(pageData, "capabilities");
  const platformsSec = findSection(pageData, "platforms_band");
  const deliverySec = findSection(pageData, "delivery_model");
  const closingSec = findSection(pageData, "closing_cta");
  const customSections = getCustomSections(pageData, BUILTIN_ORG_SECTIONS);

  const capabilities =
    Array.isArray(capsSec?.items) && capsSec.items.length > 0
      ? capsSec.items.map((item, idx) => {
          const fallback = CAPABILITIES[idx % CAPABILITIES.length];
          return {
            number: String(item.number || `0${idx + 1}`),
            title: String(item.title || fallback.title),
            summary: String(item.summary || fallback.summary),
            detail: String(item.detail || item.description || fallback.detail),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : CAPABILITIES;

  const deliveryStages =
    Array.isArray(deliverySec?.items) && deliverySec.items.length > 0
      ? deliverySec.items.map((item, idx) => {
          const fallback = DELIVERY_PRINCIPLES[idx % DELIVERY_PRINCIPLES.length];
          return {
            step: String(item.step || `0${idx + 1}`),
            title: String(item.title || fallback.title),
            detail: String(item.detail || item.description || fallback.detail),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : DELIVERY_PRINCIPLES;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Identity and Access Management Consulting",
    provider: { "@id": `${SITE_URL}/#organization` },
    url: `${SITE_URL}/for-organisations`,
    areaServed: ["United Kingdom", "Nigeria", "Worldwide"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Enterprise IAM Capabilities",
      itemListElement: capabilities.map((cap) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: cap.title,
          description: cap.detail,
        },
      })),
    },
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      {allowDraft && pageData?.status === "draft" && (
        <div className="bg-[#D89A43] px-4 py-2 text-center font-mono text-xs font-bold text-[#0B1424] uppercase">
          CMS Draft Preview Active &mdash; Unpublished preview mode
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1424] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={heroSec?.bgImage || "/brand/enterprise-architecture.jpg"}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/92 via-[#0B1424]/75 to-[#14243B]/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D89A43] uppercase">
                {heroSec?.badge || "For Organisations"}
              </p>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {heroSec?.headline ||
                pageData?.hero_headline ||
                "Identity security that your team can run"}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {heroSec?.subheadline ||
                pageData?.hero_subheadline ||
                "Every engagement starts with your environment and your risks, then a clearly scoped plan. We hand over documentation and knowledge so your team can operate what we build."}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={heroSec?.ctaPrimary?.href || "/contact?type=enterprise_consulting"}
                className="inline-flex items-center justify-center border border-[#D89A43] bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
              >
                {heroSec?.ctaPrimary?.label || "Request a Consultation"}
              </Link>
              <a
                href={heroSec?.ctaSecondary?.href || whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-white/25 px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#D89A43]"
              >
                {heroSec?.ctaSecondary?.label || "Message on WhatsApp"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
              {capsSec?.badge || "Enterprise Capabilities"}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
              {capsSec?.headline || "Focused consulting and technical delivery"}
            </h2>
          </div>

          <p className="mt-6 mb-2 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase md:hidden">
            <span>Swipe capabilities</span>
            <span aria-hidden="true">&rarr;</span>
          </p>

          <div className="-mx-5 mt-3 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {capabilities.map((cap) => {
              const CapIcon = cap.Icon;
              return (
                <div
                  key={cap.title}
                  className="flex w-[82%] shrink-0 snap-start flex-col rounded-sm border border-slate-200 bg-white p-7 transition-colors hover:border-[#D89A43] sm:w-[60%] md:w-auto md:shrink"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                      <CapIcon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#B07424]">
                      {cap.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0B1424]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#14243B]">
                    {cap.summary}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#718096]">
                    {cap.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supported Identity Ecosystems — Platforms We Work With (Dark Surface) */}
      <section className="border-b border-white/10 bg-[#0B1424] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              {platformsSec?.headline || "Supported identity ecosystems"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {platformsSec?.subheadline ||
                "Vendor-aware consulting and implementation across cloud directories, IGA platforms, SSO, and privileged access systems."}
            </p>
          </div>
          <PlatformLogoMarquee />
        </div>
      </section>

      {/* Delivery Approach — Subtle Network Backdrop */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-20 sm:py-24">
        <SubtleNetworkBackdrop />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
              {deliverySec?.badge || "How Consulting Works"}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
              {deliverySec?.headline || "Remote consulting scoped around your time zone"}
            </h2>
          </div>

          <p className="mt-6 mb-2 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase md:hidden">
            <span>Swipe stages</span>
            <span aria-hidden="true">&rarr;</span>
          </p>

          <div className="-mx-5 mt-3 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {deliveryStages.map((item) => {
              const StepIcon = item.Icon;
              return (
                <div
                  key={item.step}
                  className="w-[82%] shrink-0 snap-start rounded-sm border border-slate-200 bg-white/95 p-7 shadow-xs sm:w-[60%] md:w-auto md:shrink"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                      <StepIcon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#B07424]">
                      STAGE {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0B1424]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#718096]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-[#14243B] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={closingSec?.bgImage || "/brand/executive-consulting.jpg"}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/92 via-[#14243B]/85 to-[#0B1424]/90" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {closingSec?.headline ||
                "Discuss your IAM priorities with a senior practitioner"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {closingSec?.subheadline ||
                "Tell us what you are solving across Microsoft Entra ID, Active Directory, Okta, SailPoint, Saviynt, or CyberArk."}
            </p>
          </div>
          <Link
            href={closingSec?.ctaPrimary?.href || "/contact?type=enterprise_consulting"}
            className="inline-flex shrink-0 items-center justify-center bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
          >
            {closingSec?.ctaPrimary?.label || "Request a Consultation"}
          </Link>
        </div>
      </section>
    </>
  );
}
