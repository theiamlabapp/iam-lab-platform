import type { Metadata } from "next";
import Image from "next/image";
import { Globe, Mail, MessageCircle, Phone } from "lucide-react";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { CustomCmsSections } from "@/components/CustomCmsSections";
import { JsonLd } from "@/components/JsonLd";
import { SocialLinksBar } from "@/components/SocialLinksBar";
import {
  findSection,
  getCustomSections,
  getPageData,
  getSiteSettings,
  getWhatsAppHref,
} from "@/lib/getPageData";
import { resolveDraftPreview } from "@/lib/previewHelper";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getPageData("contact");
  return buildPageMetadata({
    title: pageData?.title?.replace(/\s*[—|-]\s*The IAM Lab$/i, "") || "Contact",
    description:
      pageData?.meta_description ||
      "Send an enquiry to The IAM Lab or connect directly via our official channels. Working internationally from the United Kingdom and Nigeria.",
    path: "/contact",
  });
}

const BUILTIN_CONTACT_SECTIONS = new Set(["hero", "form_intro"]);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const allowDraft = await resolveDraftPreview(searchParams);
  const [pageData, settings] = await Promise.all([
    getPageData("contact", { allowDraft }),
    getSiteSettings(),
  ]);
  const whatsappHref = getWhatsAppHref(settings.whatsapp_number);

  const heroSec = findSection(pageData, "hero");
  const formSec = findSection(pageData, "form_intro");
  const customSections = getCustomSections(pageData, BUILTIN_CONTACT_SECTIONS);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact The IAM Lab",
          url: `${SITE_URL}/contact`,
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      {allowDraft && pageData?.status === "draft" && (
        <div className="bg-[#D89A43] px-4 py-2 text-center font-mono text-xs font-bold text-[#0B1424] uppercase">
          CMS Draft Preview Active &mdash; Unpublished preview mode
        </div>
      )}

      {/* Minimal Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1424] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={heroSec?.bgImage || "/brand/contact-advisory.jpg"}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1424]/92 via-[#0B1424]/84 to-[#14243B]/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D89A43]" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D89A43] uppercase">
              {heroSec?.badge || "Talk To Us"}
            </p>
          </div>
          <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {heroSec?.headline ||
              pageData?.hero_headline ||
              "Start a conversation"}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {heroSec?.subheadline ||
              pageData?.hero_subheadline ||
              "Send an enquiry using the form below or connect with us through our official social channels."}
          </p>
        </div>
      </section>

      {/* Contact Form & Official Channels */}
      <section className="border-b border-slate-200 bg-[#F7F6F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <div id="contact-form" className="scroll-mt-28 lg:col-span-8">
              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
                <div className="mb-8 border-b border-slate-200 pb-6">
                  <span className="font-mono text-xs font-bold tracking-wider text-[#B07424] uppercase">
                    {formSec?.badge || "Enquiry Form"}
                  </span>
                  <h2 className="mt-2 text-2xl font-extrabold text-[#0B1424]">
                    {formSec?.headline || "Send us a message"}
                  </h2>
                </div>

                <Suspense
                  fallback={
                    <div className="py-12 text-center text-sm text-slate-500">
                      Loading form...
                    </div>
                  }
                >
                  <ContactForm
                    recaptchaEnabled={settings.recaptcha_enabled}
                    recaptchaVersion={settings.recaptcha_version}
                    recaptchaSiteKey={settings.recaptcha_site_key}
                  />
                </Suspense>
              </div>
            </div>

            {/* Official Channels & Social Media */}
            <aside className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-4">
              <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#B07424] uppercase">
                Official Channels
              </p>
              <div className="mt-5 space-y-4 text-sm text-[#0B1424]">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-[#718096] uppercase">Email</p>
                    <a
                      href={`mailto:${settings.official_email}`}
                      className="mt-0.5 block font-semibold text-[#0B1424] transition-colors hover:text-[#B07424]"
                    >
                      {settings.official_email}
                    </a>
                  </div>
                </div>

                {settings.phone && (
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] text-[#718096] uppercase">UK Telephone</p>
                      <a
                        href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                        className="mt-0.5 block font-semibold text-[#0B1424] transition-colors hover:text-[#B07424]"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                )}

                {settings.whatsapp_number && (
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] text-[#718096] uppercase">WhatsApp</p>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-semibold text-[#0B1424] transition-colors hover:text-[#B07424]"
                      >
                        {settings.whatsapp_number}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-[#F7F6F2] text-[#B07424]">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-[#718096] uppercase">Presence</p>
                    <p className="mt-0.5 text-sm text-[#718096]">
                      United Kingdom · Nigeria · Online Worldwide
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <SocialLinksBar settings={settings} theme="light" showHeading />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CustomCmsSections sections={customSections} whatsappHref={whatsappHref} />
    </>
  );
}
