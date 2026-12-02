import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Bot,
  Compass,
  GraduationCap,
  KeyRound,
  LockKeyhole,
  RefreshCw,
  Scale,
  ShieldCheck,
  Target,
  Users,
  Workflow,
} from "lucide-react";
import { BooksShowcase, DEFAULT_BOOKS, type BookItem } from "@/components/BooksShowcase";
import { CmsIcon } from "@/components/CmsIcon";
import { CustomCmsSections } from "@/components/CustomCmsSections";
import { HomeHero } from "@/components/HomeHero";
import { FadeIn } from "@/components/MotionWrappers";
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
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getPageData("home");
  return buildPageMetadata({
    title:
      pageData?.title ||
      "The IAM Lab — International Identity Security & IAM Education",
    description:
      pageData?.meta_description ||
      "The IAM Lab helps organisations strengthen identity security and automate access management while equipping professionals with practical IAM skills.",
    path: "/",
    useTitleTemplate: false,
  });
}

const SIX_WAYS_WE_WORK = [
  {
    number: "01",
    title: "IAM Consulting and Enterprise Solutions",
    description:
      "IAM strategy, identity governance, access controls, application onboarding and lifecycle management.",
  },
  {
    number: "02",
    title: "Identity Security and Automation",
    description:
      "SSO, MFA, Conditional Access, RBAC, PAM, access reviews and Joiner Mover Leaver automation.",
  },
  {
    number: "03",
    title: "Technical Training and Mentorship",
    description:
      "Hands-on training and projects, one-to-one mentorship, career coaching and interview preparation.",
  },
  {
    number: "04",
    title: "IAM Talent and Workforce Solutions",
    description:
      "Connecting IAM professionals with recruiters and organisations that need specialist identity security talent.",
  },
  {
    number: "05",
    title: "Digital Products and Education",
    description:
      "IAM books, technical guides, automation resources and interview preparation materials.",
  },
  {
    number: "06",
    title: "Strategic Partnerships",
    description:
      "Collaboration with technology vendors, businesses, consulting firms and recruitment partners.",
  },
];

const ORGANISATION_CAPABILITIES = [
  {
    title: "IAM strategy and assessments",
    description: "Find the gaps and set priorities.",
    Icon: Compass,
  },
  {
    title: "Identity governance",
    description: "Access requests, approvals and reviews.",
    Icon: Users,
  },
  {
    title: "Lifecycle automation",
    description: "Joiner, mover and leaver with PowerShell and Microsoft Graph.",
    Icon: Workflow,
  },
  {
    title: "Access management",
    description: "SSO, MFA, Conditional Access and app onboarding.",
    Icon: LockKeyhole,
  },
  {
    title: "Privileged access",
    description: "Control and monitor administrative access.",
    Icon: KeyRound,
  },
  {
    title: "Agentic AI for IAM",
    description: "Secure, intelligent identity operations.",
    Icon: Bot,
  },
];

const PROFESSIONAL_PATHWAYS = [
  {
    audience: "BEGINNERS AND CAREER CHANGERS",
    title: "IAM Analyst Mentorship",
    description:
      "Six weeks, live on Zoom, built around Microsoft Entra ID, practising in your own free trial tenant.",
    ctaLabel: "Ask about the next intake",
    href: "/contact?type=individual_learning",
  },
  {
    audience: "CAREER SUPPORT",
    title: "Coaching and Interview Preparation",
    description:
      "Career pathway consultations, mock interviews and guidance on demonstrating your skills.",
    ctaLabel: "Book a consultation",
    href: "/contact?type=individual_learning",
  },
  {
    audience: "SENIOR ENGINEERS",
    title: "IAM Architect Pathway",
    description:
      "Self-paced through three architecture books, or guided over four weeks from January 2027.",
    ctaLabel: "Request the outline",
    href: "/contact?type=individual_learning",
  },
];

const TALENT_PARTNERS_CARDS = [
  {
    badge: "Workforce Solutions",
    title: "Looking for IAM talent?",
    description:
      "We connect skilled IAM professionals with recruiters and organisations that need specialist identity security talent. Tell us the roles you are hiring for.",
    ctaLabel: "Share a hiring need",
    href: "/contact?type=enterprise_consulting",
  },
  {
    badge: "Strategic Collaboration",
    title: "Partner with The IAM Lab",
    description:
      "We welcome collaboration with technology vendors, businesses, consulting firms and recruitment partners seeking IAM expertise.",
    ctaLabel: "Start a partnership conversation",
    href: "/contact?type=enterprise_consulting",
  },
];

const HOW_WE_WORK = [
  {
    title: "Practical first",
    description:
      "Real enterprise scenarios over theory, in consulting and in training.",
    Icon: ShieldCheck,
  },
  {
    title: "Honest about scope",
    description:
      "Clear deliverables and realistic outcomes, agreed before work starts.",
    Icon: Scale,
  },
  {
    title: "Knowledge that stays",
    description:
      "Documentation and handover so your team can run what we build.",
    Icon: GraduationCap,
  },
  {
    title: "Quality service",
    description:
      "Strong relationships and a professional experience for every client and learner.",
    Icon: RefreshCw,
  },
];

const BUILTIN_HOME_SECTIONS = new Set([
  "hero",
  "ways_we_work",
  "for_organisations",
  "for_professionals",
  "books_showcase",
  "talent_partnerships",
  "about_overview",
  "how_we_work",
  "closing_cta",
]);

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const allowDraft = await resolveDraftPreview(searchParams);
  const [pageData, siteSettings] = await Promise.all([
    getPageData("home", { allowDraft }),
    getSiteSettings(),
  ]);

  const whatsappHref = getWhatsAppHref(siteSettings.whatsapp_number);
  const heroSec = findSection(pageData, "hero");
  const waysSec = findSection(pageData, "ways_we_work");
  const orgSec = findSection(pageData, "for_organisations");
  const profSec = findSection(pageData, "for_professionals");
  const booksSec = findSection(pageData, "books_showcase");
  const partnersSec = findSection(pageData, "talent_partnerships");
  const aboutSec = findSection(pageData, "about_overview");
  const howSec = findSection(pageData, "how_we_work");
  const closingSec = findSection(pageData, "closing_cta");
  const customSections = getCustomSections(pageData, BUILTIN_HOME_SECTIONS);

  const waysItems =
    Array.isArray(waysSec?.items) && waysSec.items.length > 0
      ? waysSec.items.map((item, idx) => ({
          number: String(item.number || item.num || `0${idx + 1}`),
          title: String(item.title || SIX_WAYS_WE_WORK[idx]?.title || ""),
          description: String(
            item.description || SIX_WAYS_WE_WORK[idx]?.description || ""
          ),
        }))
      : SIX_WAYS_WE_WORK;

  const orgItems =
    Array.isArray(orgSec?.items) && orgSec.items.length > 0
      ? orgSec.items.map((item, idx) => {
          const fallback =
            ORGANISATION_CAPABILITIES[idx % ORGANISATION_CAPABILITIES.length];
          return {
            title: String(item.title || fallback.title),
            description: String(item.description || fallback.description),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : ORGANISATION_CAPABILITIES;

  const profItems =
    Array.isArray(profSec?.items) && profSec.items.length > 0
      ? profSec.items.map((item, idx) => ({
          audience: String(
            item.audience || PROFESSIONAL_PATHWAYS[idx]?.audience || "PATHWAY"
          ),
          title: String(item.title || PROFESSIONAL_PATHWAYS[idx]?.title || ""),
          description: String(
            item.description || PROFESSIONAL_PATHWAYS[idx]?.description || ""
          ),
          ctaLabel: String(
            item.ctaLabel || PROFESSIONAL_PATHWAYS[idx]?.ctaLabel || "Enquire"
          ),
          href: String(
            item.href || PROFESSIONAL_PATHWAYS[idx]?.href || "/contact?type=individual_learning"
          ),
        }))
      : PROFESSIONAL_PATHWAYS;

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

  const partnerCards =
    Array.isArray(partnersSec?.items) && partnersSec.items.length > 0
      ? partnersSec.items.map((item, idx) => {
          const fallback = TALENT_PARTNERS_CARDS[idx % TALENT_PARTNERS_CARDS.length];
          return {
            badge: String(item.badge || fallback.badge),
            title: String(item.title || fallback.title),
            description: String(item.description || fallback.description),
            ctaLabel: String(item.ctaLabel || fallback.ctaLabel),
            href: String(item.href || fallback.href),
          };
        })
      : TALENT_PARTNERS_CARDS;

  const howItems =
    Array.isArray(howSec?.items) && howSec.items.length > 0
      ? howSec.items.map((item, idx) => {
          const fallback = HOW_WE_WORK[idx % HOW_WE_WORK.length];
          return {
            title: String(item.title || fallback.title),
            description: String(item.description || fallback.description),
            Icon: resolveIcon(item.icon, fallback.Icon),
          };
        })
      : HOW_WE_WORK;

  return (
    <>
      {allowDraft && pageData?.status === "draft" && (
        <div className="bg-[#D89A43] px-4 py-2 text-center font-mono text-xs font-bold text-[#0B1424] uppercase">
          CMS Draft Preview Active &mdash; Unpublished preview mode
        </div>
      )}

      {/* 1. Hero */}
      <HomeHero
        badge={heroSec?.badge || "International Identity Security and IAM Education"}
        headline={
          heroSec?.headline ||
          pageData?.hero_headline ||
          "Secure identities. Automate access. Build skilled IAM professionals."
        }
        subheadline={
          heroSec?.subheadline ||
          pageData?.hero_subheadline ||
          "The IAM Lab helps organisations strengthen identity security and access management, and helps professionals develop practical, demonstrable IAM skills. We work online, across borders and time zones."
        }
        bgImage={heroSec?.bgImage || "/brand/hero-enterprise.jpg"}
        ctaPrimaryLabel={heroSec?.ctaPrimary?.label || "For Organisations"}
        ctaPrimaryHref={heroSec?.ctaPrimary?.href || "/for-organisations"}
        ctaSecondaryLabel={heroSec?.ctaSecondary?.label || "For Professionals"}
        ctaSecondaryHref={heroSec?.ctaSecondary?.href || "/for-professionals"}
      />

      {/* Platforms We Work With — White Surface + Subtle Global Network Backdrop */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-12 sm:py-16">
        <SubtleNetworkBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <PlatformLogoMarquee variant="light" embedded={false} />
        </div>
      </section>

      {/* 2. What We Do — Six Ways We Work */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
                {waysSec?.badge || "What We Do"}
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
              {waysSec?.headline || "Six ways we work"}
            </h2>
          </FadeIn>

          <p className="mt-6 mb-2 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase md:hidden">
            <span>Swipe to explore</span>
            <span aria-hidden="true">&rarr;</span>
          </p>

          <div className="-mx-5 mt-3 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {waysItems.map((item) => (
              <div
                key={item.number}
                className="flex w-[82%] shrink-0 snap-start flex-col rounded-sm border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D89A43] hover:shadow-[0_12px_28px_rgba(11,20,36,0.06)] sm:w-[62%] md:w-auto md:shrink"
              >
                <span className="font-mono text-sm font-bold text-[#B07424]">
                  {item.number}
                </span>
                <h3 className="mt-3 text-xl font-bold leading-snug text-[#0B1424]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#718096]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. For Organisations */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1424] py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={orgSec?.bgImage || "/brand/enterprise-architecture.jpg"}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-45 sm:opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(11, 20, 36, 0.80) 0%, rgba(11, 20, 36, 0.56) 54%, rgba(11, 20, 36, 0.74) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D89A43] uppercase">
                  {orgSec?.badge || "For Organisations"}
                </p>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {orgSec?.headline || "Identity security that your team can run"}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                {orgSec?.subheadline ||
                  "Every engagement starts with your environment and your risks, then a clearly scoped plan. We hand over documentation and knowledge so your team can operate what we build."}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={orgSec?.ctaPrimary?.href || "/contact?type=enterprise_consulting"}
                  className="inline-flex items-center justify-center border border-[#D89A43] bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
                >
                  {orgSec?.ctaPrimary?.label || "Request a Consultation"}
                </Link>
                <Link
                  href={orgSec?.ctaSecondary?.href || "/for-organisations"}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-300 uppercase transition-colors hover:text-[#D89A43]"
                >
                  {orgSec?.ctaSecondary?.label || "Explore Services"} <span>&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="mb-3 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase sm:hidden">
                <span>Swipe capabilities</span>
                <span aria-hidden="true">&rarr;</span>
              </p>

              <div className="-mx-5 flex gap-3.5 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
                {orgItems.map((cap) => {
                  const CapIcon = cap.Icon;
                  return (
                    <div
                      key={cap.title}
                      className="flex w-[80%] shrink-0 snap-start flex-col rounded-sm border border-white/15 bg-[#14243B]/80 p-5 backdrop-blur-xs transition-colors hover:border-[#D89A43]/60 sm:w-auto sm:shrink"
                    >
                      <div className="mb-3.5 flex h-9 w-9 items-center justify-center rounded-sm border border-[#D89A43]/35 bg-[#0B1424] text-[#D89A43]">
                        <CapIcon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-bold text-white">{cap.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {cap.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. For Professionals */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
                {profSec?.badge || "For Professionals"}
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
              {profSec?.headline || "Learn. Practise. Grow."}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#718096] sm:text-lg">
              {profSec?.subheadline ||
                "Practical IAM training built around real enterprise scenarios. Not sure where you fit? Book a career consultation and we will point you to the right pathway."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {profItems.map((path) => (
              <div
                key={path.title}
                className="flex flex-col rounded-sm border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D89A43]"
              >
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#B07424] uppercase">
                  {path.audience}
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-snug text-[#0B1424]">
                  {path.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#718096]">
                  {path.description}
                </p>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={path.href}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-[#0B1424] uppercase transition-colors hover:text-[#B07424]"
                  >
                    <span>{path.ctaLabel}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-7 text-xs leading-relaxed text-[#718096]">
            {String(
              profSec?.summary ||
                "Training builds real capability. It does not guarantee a job, certification or a specific career outcome."
            )}
          </p>
        </div>
      </section>

      {/* 5. Books and Technical Guides */}
      <section className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
                  {booksSec?.badge || "Books and Technical Guides"}
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
                {booksSec?.headline || "Learn from scenarios, not slides"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={booksSec?.ctaSecondary?.href || "/books"}
                className="inline-flex items-center justify-center border border-slate-300 bg-white px-5 py-3 text-xs font-bold tracking-[0.1em] text-[#0B1424] uppercase transition-colors hover:border-[#D89A43]"
              >
                {booksSec?.ctaSecondary?.label || "All Books"}
              </Link>
              <a
                href={booksSec?.ctaPrimary?.href || siteSettings.selar_store_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#0B1424] px-5 py-3 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#14243B]"
              >
                {booksSec?.ctaPrimary?.label || "Visit the bookstore"} &rarr;
              </a>
            </div>
          </div>

          <BooksShowcase books={booksItems} selarUrl={siteSettings.selar_store_url} />
        </div>
      </section>

      {/* 6. Talent and Partnerships */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
              {partnersSec?.badge || "Talent and Partnerships"}
            </p>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
            {partnersSec?.headline || "Let’s work together"}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {partnerCards.map((card, idx) => (
              <div
                key={card.title}
                className={
                  idx % 2 === 0
                    ? "flex flex-col rounded-sm border border-slate-200 bg-white p-8 sm:p-10"
                    : "flex flex-col rounded-sm border border-[#D89A43]/35 bg-[#FBF7EE] p-8 sm:p-10"
                }
              >
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#B07424] uppercase">
                  {card.badge}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-[#0B1424]">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#718096] sm:text-base">
                  {card.description}
                </p>
                <div className="mt-7">
                  <Link
                    href={card.href}
                    className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] uppercase transition-colors ${
                      idx % 2 === 0
                        ? "text-[#0B1424] hover:text-[#B07424]"
                        : "text-[#B07424] hover:text-[#0B1424]"
                    }`}
                  >
                    <span>{card.ctaLabel}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. About The IAM Lab (Mission & Vision with Icons) */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#B07424] uppercase">
                  {aboutSec?.badge || "About The IAM Lab"}
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
                {aboutSec?.headline ||
                  "An identity security company built by practitioners"}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#718096] sm:text-lg">
                {aboutSec?.subheadline ||
                  "The IAM Lab brings together technical IAM expertise, enterprise solutions, practical education and specialist workforce development. We help organisations secure digital identities and automate access management, and we help professionals build careers in Identity and Access Management."}
              </p>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                    <CmsIcon name={aboutSec?.missionIcon} fallback={Target} className="h-4.5 w-4.5" />
                  </div>
                  <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#B07424] uppercase">
                    {String(aboutSec?.missionLabel || "Our Mission")}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#0B1424] sm:text-base">
                  {String(
                    aboutSec?.missionBody ||
                      "To help organisations manage identities and access securely, and to equip IAM professionals with the skills and confidence to grow."
                  )}
                </p>
              </div>

              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                    <CmsIcon name={aboutSec?.visionIcon} fallback={Compass} className="h-4.5 w-4.5" />
                  </div>
                  <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#B07424] uppercase">
                    {String(aboutSec?.visionLabel || "Our Vision")}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#0B1424] sm:text-base">
                  {String(
                    aboutSec?.visionBody ||
                      "To be a trusted international identity security company, recognised for technical excellence, practical innovation and professional development."
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. How We Work — Subtle Network Backdrop + Icons + Where We Work */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-20 sm:py-24">
        <SubtleNetworkBackdrop />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#B07424] uppercase">
              {howSec?.badge || "Operating Principles"}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
              {howSec?.headline || "How we work"}
            </h2>
          </FadeIn>

          <p className="mb-3 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.14em] text-[#718096] uppercase md:hidden">
            <span>Swipe principles</span>
            <span aria-hidden="true">&rarr;</span>
          </p>

          <div className="-mx-5 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:gap-0 md:divide-y md:divide-slate-200 md:overflow-visible md:border md:border-slate-200 md:bg-white/85 md:px-0 md:pb-0 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {howItems.map((principle, idx) => {
              const PrincipleIcon = principle.Icon;
              return (
                <div
                  key={principle.title}
                  className={`w-[80%] shrink-0 snap-start rounded-sm border border-slate-200 bg-white/95 p-7 sm:w-[60%] md:w-auto md:shrink md:rounded-none md:border-0 ${
                    idx % 2 === 1 ? "md:border-l md:border-slate-200 lg:border-l-0" : ""
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                    <PrincipleIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#0B1424]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Where we work — International by design */}
          <div className="relative mt-14 overflow-hidden rounded-sm border border-[#14243B] bg-[#0B1424] px-4 py-6 text-white sm:p-10">
            <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
              <Image
                src={String(howSec?.whereBgImage || "/brand/office-architecture.jpg")}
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
                  {String(howSec?.whereBadge || "Where We Work")}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  {String(howSec?.whereHeadline || "International by design")}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {String(
                    howSec?.whereBody ||
                      "Based in the United Kingdom and Nigeria. Training is delivered live online and digital resources are available worldwide. Consulting is delivered remotely, scoped around your time zone."
                  )}
                </p>
              </div>
              <div className="flex flex-nowrap items-center gap-1 sm:gap-2.5 shrink-0">
                <span className="whitespace-nowrap rounded-[6px] border border-white/20 bg-[#14243B]/90 px-2 py-1 text-[9.5px] font-semibold text-white sm:px-4 sm:py-2 sm:text-xs">
                  {String(howSec?.whereLocation1 || "United Kingdom")}
                </span>
                <span className="whitespace-nowrap rounded-[6px] border border-white/20 bg-[#14243B]/90 px-2 py-1 text-[9.5px] font-semibold text-white sm:px-4 sm:py-2 sm:text-xs">
                  {String(howSec?.whereLocation2 || "Nigeria")}
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-[6px] border border-[#D89A43]/50 bg-[#14243B]/90 px-2 py-1 text-[9.5px] font-semibold text-[#D89A43] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs">
                  <span className="relative flex h-1.5 w-1.5 shrink-0 sm:h-2 sm:w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] sm:h-2 sm:w-2" />
                  </span>
                  <span>{String(howSec?.whereLiveLabel || "Online worldwide")}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />

      {/* 9. Closing Conversation Strip */}
      <section className="relative overflow-hidden bg-[#14243B] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={closingSec?.bgImage || "/brand/executive-consulting.jpg"}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-24"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/92 via-[#14243B]/86 to-[#0B1424]/90" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {closingSec?.headline ||
                "Let’s talk about your identity priorities"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {closingSec?.subheadline ||
                "Wherever you are, organisations, professionals, recruiters and partners are welcome."}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={closingSec?.ctaPrimary?.href || "/contact"}
              className="inline-flex items-center justify-center bg-[#D89A43] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#0B1424] uppercase transition-colors hover:bg-[#c58832]"
            >
              {closingSec?.ctaPrimary?.label || "Talk to us"}
            </Link>
            <a
              href={closingSec?.ctaSecondary?.href || whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-white/30 bg-[#0B1424]/40 px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#D89A43] hover:text-[#D89A43]"
            >
              {closingSec?.ctaSecondary?.label || "Message us on WhatsApp"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
