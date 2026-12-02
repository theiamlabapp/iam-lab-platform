import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/getPageData";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Notice",
  description:
    "How The IAM Lab collects, handles, and protects personal information submitted via our website.",
  path: "/privacy",
});

export default async function PrivacyPage() {
  const settings = await getSiteSettings();

  return (
    <section className="border-b border-slate-200 bg-[#F7F6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <div className="rounded-sm border border-slate-200 bg-white p-8 shadow-xs sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#B07424] uppercase">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
            Privacy Notice
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#718096]">
            The IAM Lab respects your privacy and handles personal data responsibly across our operations in the United Kingdom, Nigeria, and online worldwide.
          </p>

          <div className="mt-8 space-y-6 border-t border-slate-200 pt-8 text-sm leading-relaxed text-slate-700">
            <div>
              <h2 className="text-base font-bold text-[#0B1424]">1. Information we collect</h2>
              <p className="mt-2">
                When you submit an enquiry via our contact form, we collect your name, email address, phone number (where provided), organisation name, enquiry category, and message solely so our team can respond appropriately.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0B1424]">2. How we use your information</h2>
              <p className="mt-2">
                Submitted details are used to respond to consulting requests, mentorship or programme questions, hiring needs, and partnership enquiries. We do not sell personal information to third parties.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0B1424]">3. Retention and rights</h2>
              <p className="mt-2">
                You may request access to, correction of, or deletion of your submitted contact records at any time by emailing{" "}
                <a
                  href={`mailto:${settings.official_email}`}
                  className="font-semibold text-[#B07424] hover:underline"
                >
                  {settings.official_email}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <Link href="/contact" className="text-xs font-bold text-[#0B1424] uppercase hover:text-[#B07424]">
              &larr; Contact The IAM Lab
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
