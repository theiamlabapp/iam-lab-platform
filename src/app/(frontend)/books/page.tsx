import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BooksShowcase } from "@/components/BooksShowcase";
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
  title: "Books & Technical Guides",
  description:
    "IAM books, technical lab guides, automation resources, and interview preparation materials published by The IAM Lab.",
};

const BUILTIN_BOOKS_SECTIONS = new Set(["hero", "books_list", "closing_cta"]);

export default async function BooksPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const allowDraft = await resolveDraftPreview(searchParams);
  const [pageData, siteSettings] = await Promise.all([
    getPageData("books", { allowDraft }),
    getSiteSettings(),
  ]);
  const whatsappHref = getWhatsAppHref(siteSettings.whatsapp_number);

  const heroSec = findSection(pageData, "hero");
  const customSections = getCustomSections(pageData, BUILTIN_BOOKS_SECTIONS);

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
            src="/brand/academy-classroom.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/92 via-[#0B1424]/82 to-[#14243B]/78" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D89A43] uppercase">
                  {heroSec?.badge || "Books and Technical Guides"}
                </p>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {heroSec?.headline ||
                  pageData?.hero_headline ||
                  "Learn from scenarios, not slides"}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {heroSec?.subheadline ||
                  pageData?.hero_subheadline ||
                  "Digital publications built from practical Identity and Access Management engineering, automation patterns, tenant labs, and technical interviews."}
              </p>
            </div>

            <a
              href={siteSettings.selar_store_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
            >
              Visit the bookstore &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Books Grid */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <BooksShowcase
            selarUrl={siteSettings.selar_store_url}
            showDescriptions
          />

          <div className="mt-14 flex flex-col justify-between gap-6 rounded-sm border border-slate-200 bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#0B1424]">
                Need guidance choosing the right publication or pathway?
              </h2>
              <p className="mt-1.5 text-sm text-[#718096]">
                Speak with our team or explore our live mentorship programmes for professionals.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/for-professionals"
                className="inline-flex items-center justify-center border border-slate-300 px-5 py-3 text-xs font-bold tracking-[0.1em] text-[#0B1424] uppercase hover:border-[#D89A43]"
              >
                For Professionals
              </Link>
              <Link
                href="/contact?type=individual_learning"
                className="inline-flex items-center justify-center bg-[#0B1424] px-5 py-3 text-xs font-bold tracking-[0.1em] text-white uppercase hover:bg-[#14243B]"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />
    </>
  );
}
