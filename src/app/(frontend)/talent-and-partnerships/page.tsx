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
import { resolveDraftPreview } from "@/lib/previewHelper";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Talent and Partnerships",
  description:
    "Connect with skilled IAM professionals or partner with The IAM Lab across technology, consulting, and recruitment collaboration.",
};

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
  const customSections = getCustomSections(pageData, BUILTIN_PARTNERS_SECTIONS);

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
            src="/brand/team-collaboration.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-32"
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
            <div className="flex flex-col rounded-sm border border-slate-200 bg-white p-8 sm:p-10">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#B07424] uppercase">
                  01 // Workforce Solutions
                </p>
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0B1424] sm:text-3xl">
                Looking for IAM talent?
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[#718096] sm:text-base">
                We connect trained, capability-focused IAM analysts and engineers with employers and specialist recruiters seeking hands-on experience across Microsoft Entra ID, governance, automation, and access controls.
              </p>
              <div className="mt-8 border-t border-slate-100 pt-6">
                <Link
                  href="/contact?type=enterprise_consulting"
                  className="inline-flex items-center justify-center bg-[#0B1424] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#14243B]"
                >
                  Share a hiring need
                </Link>
              </div>
            </div>

            <div className="flex flex-col rounded-sm border border-[#D89A43]/40 bg-[#FBF7EE] p-8 sm:p-10">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#D89A43]/40 bg-white text-[#B07424]">
                  <Handshake className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#B07424] uppercase">
                  02 // Strategic Collaboration
                </p>
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0B1424] sm:text-3xl">
                Partner with The IAM Lab
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[#718096] sm:text-base">
                We welcome collaboration with identity technology vendors, enterprise consulting firms, recruitment agencies, and organisations looking to co-deliver technical enablement or advisory capability.
              </p>
              <div className="mt-8 border-t border-[#D89A43]/25 pt-6">
                <Link
                  href="/contact?type=enterprise_consulting"
                  className="inline-flex items-center justify-center bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
                >
                  Start a partnership conversation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />
    </>
  );
}
