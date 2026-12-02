import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/getPageData";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Refund Policy",
  description:
    "Scope terms, digital publication terms, and training refund policy for The IAM Lab.",
  path: "/terms",
});

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <section className="border-b border-slate-200 bg-[#F7F6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <div className="rounded-sm border border-slate-200 bg-white p-8 shadow-xs sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#B07424] uppercase">
            Legal &amp; Engagement Terms
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
            Terms and Refund Policy
          </h1>

          <div className="mt-8 space-y-6 border-t border-slate-200 pt-8 text-sm leading-relaxed text-slate-700">
            <div>
              <h2 className="text-base font-bold text-[#0B1424]">1. Consulting engagements</h2>
              <p className="mt-2">
                All enterprise IAM consulting and implementation engagements operate under an agreed written scope detailing deliverables, milestones, and commercial terms prior to commencement.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0B1424]">2. Training and mentorship programmes</h2>
              <p className="mt-2">
                Training builds practical capability through structured instruction and hands-on lab scenarios. Participation does not guarantee employment, certification, or specific career outcomes. Any cancellation or transfer request prior to cohort start is handled according to the enrolment terms shared at booking.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0B1424]">3. Books and digital guides</h2>
              <p className="mt-2">
                Digital books and guides distributed via our official bookstore are delivered immediately upon purchase and are non-refundable once downloaded or accessed, except where defective or required by applicable law. For assistance, email{" "}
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
            <Link href="/books" className="text-xs font-bold text-[#0B1424] uppercase hover:text-[#B07424]">
              &larr; Explore Books
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
