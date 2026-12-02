import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Handshake, Users } from "lucide-react";
import { CustomCmsSections } from "@/components/CustomCmsSections";
import {
  findSection,
  getCustomSections,
  getPageData,
  getSiteSettings,
  getWhatsAppHref,
} from "@/lib/getPageData";
import { resolveIcon } from "@/lib/iconMap";
import { resolveDraftPreview } from "@/lib/previewHelper";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getPageData("talent-and-partnerships");
  return buildPageMetadata({
    title:
      pageData?.title?.replace(/\s*[—|-]\s*The IAM Lab$/i, "") ||
      "Talent and Partnerships",
    description:
      pageData?.meta_description ||
      "Connect with skilled IAM professionals or partner with The IAM Lab across identity technology, consulting, and specialist workforce recruitment.",
    path: "/talent-and-partnerships",
    keywords: [
      "Hire IAM Talent",
      "Identity Security Recruitment",
      "IAM Vendor Partnerships",
      "IAM Consulting Collaboration",
    ],
  });
}

const DEFAULT_TRACKS = [
  {
    badge: "01 // Workforce Solutions",
    title: "Looking for IAM talent?",
    description:
      "We connect trained, capability-focused IAM analysts and engineers with employers and specialist recruiters seeking hands-on experience across Microsoft Entra ID, governance, automation, and access controls.",
    ctaLabel: "Share a hiring need",
    href: "/contact?type=enterprise_consulting",
    Icon: Users,
  },
  {
    badge: "02 // Strategic Collaboration",
    title: "Partner with The IAM Lab",
    description:
      "We welcome collaboration with identity technology vendors, enterprise consulting firms, recruitment agencies, and organisations looking to co-deliver technical enablement or advisory capability.",
    ctaLabel: "Start a partnership conversation",
    href: "/contact?type=enterprise_consulting",
    Icon: Handshake,
  },
];

const BUILTIN_PARTNERS_SECTIONS = new Set(["hero", "tracks", "closing_cta"]);

export default async function TalentAndPartnershipsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const allowDraft = await resolveDraftPreview(searchParams);
  const [pageData, siteSettings] = await Promise.all([
    getPageData("talent-and-partnerships", { allowDraft }),
    getSiteSettings(),
  ]);
  const whatsappHref = getWhatsAppHref(siteSettings.whatsapp_number);

  const heroSec = findSection(pageData, "hero");
  const tracksSec = findSection(pageData, "tracks");
  const customSections = getCustomSections(pageData, BUILTIN_PARTNERS_SECTIONS);

  const tracks =
    Array.isArray(tracksSec?.items) && tracksSec.items.length > 0
      ? tracksSec.items.map((item, idx) => {
          const fallback = DEFAULT_TRACKS[idx % DEFAULT_TRACKS.length];
          return {
            badge: String(item.badge || fallback.badge),
            title: String(item.title || fallback.title),
            description: String(item.description || fallback.description),
            ctaLabel: String(item.ctaLabel || fallback.ctaLabel),
            href: String(item.href || fallback.href),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : DEFAULT_TRACKS;

  return (
    <>
      {allowDraft && pageData?.status === "draft" && (
        <div className="bg-[#D89A43] px-4 py-2 text-center font-mono text-xs font-bold text-[#0B1424] uppercase">
          CMS Draft Preview Active &mdash; Unpublished preview mode
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1424] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={heroSec?.bgImage || "/brand/team-collaboration.jpg"}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/92 via-[#0B1424]/82 to-[#14243B]/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D89A43] uppercase">
                {heroSec?.badge || "Talent and Partnerships"}
              </p>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {heroSec?.headline ||
                pageData?.hero_headline ||
                "Let’s work together"}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {heroSec?.subheadline ||
                pageData?.hero_subheadline ||
                "Connecting skilled IAM practitioners with hiring teams, and collaborating with technology vendors, consulting firms, and recruitment partners."}
            </p>
          </div>
        </div>
      </section>

      {/* Two Structured Pillars */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {tracks.map((track, idx) => {
              const TrackIcon = track.Icon;
              const isGold = idx % 2 === 1;
              return (
                <div
                  key={track.title}
                  className={
                    isGold
                      ? "flex flex-col rounded-sm border border-[#D89A43]/40 bg-[#FBF7EE] p-8 sm:p-10"
                      : "flex flex-col rounded-sm border border-slate-200 bg-white p-8 sm:p-10"
                  }
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-sm border text-[#B07424] ${
                        isGold ? "border-[#D89A43]/40 bg-white" : "border-slate-200 bg-[#F7F6F2]"
                      }`}
                    >
                      <TrackIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#B07424] uppercase">
                      {track.badge}
                    </p>
                  </div>
                  <h2 className="mt-5 text-2xl font-extrabold text-[#0B1424] sm:text-3xl">
                    {track.title}
                  </h2>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#718096] sm:text-base">
                    {track.description}
                  </p>
                  <div
                    className={`mt-8 border-t pt-6 ${
                      isGold ? "border-[#D89A43]/25" : "border-slate-100"
                    }`}
                  >
                    <Link
                      href={track.href}
                      className={
                        isGold
                          ? "inline-flex items-center justify-center bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
                          : "inline-flex items-center justify-center bg-[#0B1424] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#14243B]"
                      }
                    >
                      {track.ctaLabel}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />
    </>
  );
}
