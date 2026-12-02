import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, GraduationCap, Layers } from "lucide-react";
import { CustomCmsSections } from "@/components/CustomCmsSections";
import { JsonLd } from "@/components/JsonLd";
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
  const pageData = await getPageData("for-professionals");
  return buildPageMetadata({
    title: pageData?.title?.replace(/\s*[—|-]\s*The IAM Lab$/i, "") || "For Professionals",
    description:
      pageData?.meta_description ||
      "Practical IAM training built around real enterprise scenarios: IAM Analyst Mentorship, Coaching and Interview Preparation, and the IAM Architect Pathway.",
    path: "/for-professionals",
    keywords: [
      "IAM Analyst Mentorship",
      "Microsoft Entra ID Training",
      "IAM Interview Preparation",
      "IAM Architect Pathway",
      "Learn Identity and Access Management",
    ],
  });
}

const PATHWAYS = [
  {
    audience: "BEGINNERS AND CAREER CHANGERS",
    title: "IAM Analyst Mentorship",
    duration: "6 weeks · Live on Zoom",
    description:
      "Six weeks, live on Zoom, built around Microsoft Entra ID, practising in your own free trial tenant with hands-on identity security labs.",
    ctaLabel: "Ask about the next intake",
    href: "/contact?type=individual_learning",
    Icon: GraduationCap,
  },
  {
    audience: "CAREER SUPPORT",
    title: "Coaching and Interview Preparation",
    duration: "Focused 1-to-1 support",
    description:
      "Career pathway consultations, mock interviews and practical guidance on demonstrating your IAM capability clearly.",
    ctaLabel: "Book a consultation",
    href: "/contact?type=individual_learning",
    Icon: Briefcase,
  },
  {
    audience: "SENIOR ENGINEERS",
    title: "IAM Architect Pathway",
    duration: "Self-paced books or 4-week guided cohort (Jan 2027)",
    description:
      "Self-paced through three architecture books, or guided over four weeks from January 2027, covering enterprise IAM design decisions.",
    ctaLabel: "Request the outline",
    href: "/contact?type=individual_learning",
    Icon: Layers,
  },
];

const BUILTIN_PROF_SECTIONS = new Set(["hero", "pathways", "closing_cta"]);

export default async function ForProfessionalsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const allowDraft = await resolveDraftPreview(searchParams);
  const [pageData, siteSettings] = await Promise.all([
    getPageData("for-professionals", { allowDraft }),
    getSiteSettings(),
  ]);
  const whatsappHref = getWhatsAppHref(siteSettings.whatsapp_number);

  const heroSec = findSection(pageData, "hero");
  const pathwaysSec = findSection(pageData, "pathways");
  const customSections = getCustomSections(pageData, BUILTIN_PROF_SECTIONS);

  const pathways =
    Array.isArray(pathwaysSec?.items) && pathwaysSec.items.length > 0
      ? pathwaysSec.items.map((item, idx) => {
          const fallback = PATHWAYS[idx % PATHWAYS.length];
          return {
            audience: String(item.audience || fallback.audience || "PATHWAY"),
            title: String(item.title || fallback.title),
            duration: String(item.duration || fallback.duration),
            description: String(item.description || fallback.description),
            ctaLabel: String(item.ctaLabel || fallback.ctaLabel || "Enquire"),
            href: String(item.href || fallback.href || "/contact?type=individual_learning"),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : PATHWAYS;

  const programsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The IAM Lab Professional Pathways",
    url: `${SITE_URL}/for-professionals`,
    itemListElement: pathways.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: p.title,
        description: p.description,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  };

  return (
    <>
      <JsonLd data={programsJsonLd} />
      {allowDraft && pageData?.status === "draft" && (
        <div className="bg-[#D89A43] px-4 py-2 text-center font-mono text-xs font-bold text-[#0B1424] uppercase">
          CMS Draft Preview Active &mdash; Unpublished preview mode
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1424] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={heroSec?.bgImage || "/brand/iam-academy-hero.jpg"}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/92 via-[#0B1424]/78 to-[#14243B]/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D89A43] uppercase">
                {heroSec?.badge || "For Professionals"}
              </p>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {heroSec?.headline || pageData?.hero_headline || "Learn. Practise. Grow."}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {heroSec?.subheadline ||
                pageData?.hero_subheadline ||
                "Practical IAM training built around real enterprise scenarios. Not sure where you fit? Book a career consultation and we will point you to the right pathway."}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={heroSec?.ctaPrimary?.href || "/contact?type=individual_learning"}
                className="inline-flex items-center justify-center bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
              >
                {heroSec?.ctaPrimary?.label || "Book a Career Consultation"}
              </Link>
              <Link
                href={heroSec?.ctaSecondary?.href || "/books"}
                className="inline-flex items-center justify-center border border-white/25 px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#D89A43]"
              >
                {heroSec?.ctaSecondary?.label || "Explore Books & Guides"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
              {pathwaysSec?.badge || "Learning & Mentorship Programmes"}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
              {pathwaysSec?.headline || "Structured pathways for every stage"}
            </h2>
          </div>

          <p className="mt-6 mb-2 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase lg:hidden">
            <span>Swipe pathways</span>
            <span aria-hidden="true">&rarr;</span>
          </p>

          <div className="-mx-5 mt-3 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
            {pathways.map((p) => {
              const PathwayIcon = p.Icon;
              return (
                <div
                  key={p.title}
                  className="flex w-[82%] shrink-0 snap-start flex-col rounded-sm border border-slate-200 bg-white p-8 transition-all hover:border-[#D89A43] sm:w-[60%] lg:w-auto lg:shrink"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                    <PathwayIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#B07424] uppercase">
                    {p.audience}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-[#0B1424]">
                    {p.title}
                  </h3>
                  {p.duration && (
                    <p className="mt-1.5 font-mono text-xs text-slate-500">
                      {p.duration}
                    </p>
                  )}
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#718096]">
                    {p.description}
                  </p>
                  <div className="mt-7 border-t border-slate-100 pt-5">
                    <Link
                      href={p.href}
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-[#0B1424] uppercase transition-colors hover:text-[#B07424]"
                    >
                      <span>{p.ctaLabel}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-sm border border-slate-200 bg-white p-5">
            <p className="text-xs leading-relaxed text-[#718096] sm:text-sm">
              <strong className="font-semibold text-[#0B1424]">Transparency notice:</strong>{" "}
              {String(
                pathwaysSec?.summary ||
                  "Training builds real capability. It does not guarantee a job, certification or a specific career outcome."
              )}
            </p>
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />
    </>
  );
}
