import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, BookOpenCheck, Globe, Layers, Quote, Star } from "lucide-react";
import { BooksShowcase, DEFAULT_BOOKS, type BookItem } from "@/components/BooksShowcase";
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
  const pageData = await getPageData("books");
  return buildPageMetadata({
    title:
      pageData?.title?.replace(/\s*[—|-]\s*The IAM Lab$/i, "") ||
      "Books & Technical Guides",
    description:
      pageData?.meta_description ||
      "IAM books, Microsoft Entra ID lab guides, interview preparation mastery, and automation resources — 1,000+ copies sold worldwide.",
    path: "/books",
    keywords: [
      "Microsoft Entra ID Interview Questions",
      "IAM Engineer Interview Mastery",
      "IAM Automation in Practice",
      "Entra ID Lab Guide",
      "Identity Security Books",
    ],
  });
}

const TRUST_HIGHLIGHTS = [
  {
    metric: "1,000+",
    label: "Copies Sold Worldwide",
    detail: "Adopted by IAM analysts, identity engineers, and career changers internationally.",
    Icon: Award,
  },
  {
    metric: "4",
    label: "Applied Technical Guides",
    detail: "Covering Microsoft Entra ID, IAM interviews, Graph automation, and live lab practice.",
    Icon: BookOpenCheck,
  },
  {
    metric: "100%",
    label: "Scenario-Led Content",
    detail: "Written directly from real identity engineering, troubleshooting, and delivery workflows.",
    Icon: Layers,
  },
  {
    metric: "Global",
    label: "Digital Access",
    detail: "Instant online availability for readers across the UK, Nigeria, Europe, and North America.",
    Icon: Globe,
  },
];

const READER_REVIEWS = [
  {
    quote:
      "The Entra ID interview guide helped me move beyond memorising definitions. Explaining Conditional Access, PIM, and app registrations through real scenarios made every interview conversation much sharper.",
    reader: "T.A.",
    role: "IAM Analyst · United Kingdom",
    book: "Microsoft Entra ID Interview Questions and Answers",
  },
  {
    quote:
      "IAM Automation in Practice is practical from page one. Having real Joiner-Mover-Leaver patterns using PowerShell and Microsoft Graph saved weeks of trial and error in our identity operations.",
    reader: "K.M.",
    role: "Identity Engineer · North America",
    book: "IAM Automation in Practice",
  },
  {
    quote:
      "Click by Click bridged the gap between reading about Entra ID and actually configuring policies inside my own trial tenant. Clear structure and easy to follow step by step.",
    reader: "D.O.",
    role: "IT Security Specialist · Nigeria",
    book: "Click by Click: Entra ID Lab Guide",
  },
];

const BUILTIN_BOOKS_SECTIONS = new Set([
  "hero",
  "books_list",
  "trust_highlights",
  "reader_reviews",
  "closing_cta",
]);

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
  const booksSec = findSection(pageData, "books_list");
  const trustSec = findSection(pageData, "trust_highlights");
  const reviewsSec = findSection(pageData, "reader_reviews");
  const customSections = getCustomSections(pageData, BUILTIN_BOOKS_SECTIONS);

  const booksItems: BookItem[] =
    Array.isArray(booksSec?.items) && booksSec.items.length > 0
      ? booksSec.items.map((item, idx) => {
          const fallback = DEFAULT_BOOKS[idx % DEFAULT_BOOKS.length];
          return {
            id: String(item.id || fallback.id),
            title: String(item.title || fallback.title),
            series: String(item.series || fallback.series),
            description: String(item.description || fallback.description),
            coverImage: String(item.coverImage || item.image || fallback.coverImage),
            href: typeof item.href === "string" && item.href.trim() ? item.href.trim() : undefined,
          };
        })
      : DEFAULT_BOOKS;

  const trustHighlights =
    Array.isArray(trustSec?.items) && trustSec.items.length > 0
      ? trustSec.items.map((item, idx) => {
          const fallback = TRUST_HIGHLIGHTS[idx % TRUST_HIGHLIGHTS.length];
          return {
            metric: String(item.metric || fallback.metric),
            label: String(item.label || fallback.label),
            detail: String(item.detail || item.description || fallback.detail),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : TRUST_HIGHLIGHTS;

  const readerReviews =
    Array.isArray(reviewsSec?.items) && reviewsSec.items.length > 0
      ? reviewsSec.items.map((item, idx) => {
          const fallback = READER_REVIEWS[idx % READER_REVIEWS.length];
          return {
            quote: String(item.quote || item.description || fallback.quote),
            reader: String(item.reader || fallback.reader),
            role: String(item.role || fallback.role),
            book: String(item.book || fallback.book),
          };
        })
      : READER_REVIEWS;

  const booksJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "The IAM Lab Books & Technical Guides",
    url: `${SITE_URL}/books`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: booksItems.map((book, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Book",
          name: book.title,
          description: book.description,
          publisher: { "@id": `${SITE_URL}/#organization` },
          url: book.href || siteSettings.selar_store_url,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: Math.max(readerReviews.length, 3),
          },
        },
      })),
    },
  };

  return (
    <>
      <JsonLd data={booksJsonLd} />
      {allowDraft && pageData?.status === "draft" && (
        <div className="bg-[#D89A43] px-4 py-2 text-center font-mono text-xs font-bold text-[#0B1424] uppercase">
          CMS Draft Preview Active &mdash; Unpublished preview mode
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1424] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={heroSec?.bgImage || "/brand/academy-classroom.jpg"}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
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
              href={heroSec?.ctaPrimary?.href || siteSettings.selar_store_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
            >
              {heroSec?.ctaPrimary?.label || "Visit the bookstore"} &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Books Grid */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <BooksShowcase
            books={booksItems}
            selarUrl={siteSettings.selar_store_url}
            showDescriptions
          />
        </div>
      </section>

      {/* Trusted By Readers Worldwide — 1,000+ Copies Sold */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
                {trustSec?.badge || "Verified Reader Adoption"}
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0B1424] sm:text-3xl">
                {trustSec?.headline || "1,000+ copies sold across global IAM teams"}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#718096]">
              {trustSec?.subheadline ||
                "Trusted by practitioners building real-world capability across Microsoft Entra ID, governance, automation, and interviews."}
            </p>
          </div>

          <p className="mt-6 mb-2 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase md:hidden">
            <span>Swipe reader stats</span>
            <span aria-hidden="true">&rarr;</span>
          </p>

          <div className="-mx-5 mt-3 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar md:mx-0 md:mt-8 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
            {trustHighlights.map((item) => {
              const ItemIcon = item.Icon;
              return (
                <div
                  key={item.label}
                  className="flex w-[78%] shrink-0 snap-start flex-col rounded-sm border border-slate-200 bg-[#F7F6F2] p-6 sm:w-[55%] md:w-auto md:shrink"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-extrabold tracking-tight text-[#0B1424] sm:text-3xl">
                      {item.metric}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 bg-white text-[#B07424]">
                      <ItemIcon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#0B1424]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#718096]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reader Reviews */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
                {reviewsSec?.badge || "Reader Reviews"}
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
              {reviewsSec?.headline || "What IAM practitioners say"}
            </h2>
          </div>

          <p className="mt-6 mb-2 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase md:hidden">
            <span>Swipe reviews</span>
            <span aria-hidden="true">&rarr;</span>
          </p>

          <div className="-mx-5 mt-3 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {readerReviews.map((review) => (
              <div
                key={`${review.reader}-${review.book}`}
                className="flex w-[84%] shrink-0 snap-start flex-col rounded-sm border border-slate-200 bg-white p-7 shadow-xs sm:w-[62%] md:w-auto md:shrink"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#D89A43]" aria-label="5 out of 5 rating">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote className="h-4.5 w-4.5 text-slate-300" aria-hidden="true" />
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-[#0B1424]">
                    {review.reader}
                  </p>
                  <p className="text-xs text-[#718096]">{review.role}</p>
                  <p className="mt-1 font-mono text-[11px] font-medium text-[#B07424]">
                    {review.book}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-6 rounded-sm border border-slate-200 bg-white p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#0B1424]">
                {booksSec?.headline ||
                  "Need guidance choosing the right publication or pathway?"}
              </h2>
              <p className="mt-1.5 text-sm text-[#718096]">
                {booksSec?.subheadline ||
                  "Speak with our team or explore our live mentorship programmes for professionals."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={booksSec?.ctaSecondary?.href || "/for-professionals"}
                className="inline-flex items-center justify-center border border-slate-300 px-5 py-3 text-xs font-bold tracking-[0.1em] text-[#0B1424] uppercase hover:border-[#D89A43]"
              >
                {booksSec?.ctaSecondary?.label || "For Professionals"}
              </Link>
              <Link
                href={booksSec?.ctaPrimary?.href || "/contact?type=individual_learning"}
                className="inline-flex items-center justify-center bg-[#0B1424] px-5 py-3 text-xs font-bold tracking-[0.1em] text-white uppercase hover:bg-[#14243B]"
              >
                {booksSec?.ctaPrimary?.label || "Talk to us"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />
    </>
  );
}
