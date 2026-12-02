import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Notice",
  description:
    "How The IAM Lab uses strictly necessary security and functional cookies.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <section className="border-b border-slate-200 bg-[#F7F6F2] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <div className="rounded-sm border border-slate-200 bg-white p-8 shadow-xs sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#B07424] uppercase">
            Legal &amp; Browser Storage
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1424] sm:text-4xl">
            Cookie Notice
          </h1>

          <div className="mt-8 space-y-6 border-t border-slate-200 pt-8 text-sm leading-relaxed text-slate-700">
            <div>
              <h2 className="text-base font-bold text-[#0B1424]">Essential and security cookies</h2>
              <p className="mt-2">
                This platform uses strictly necessary cookies and anti-spam verification mechanisms (such as Google reCAPTCHA on our enquiry form when enabled) to maintain platform security and reliability.
              </p>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0B1424]">Managing preferences</h2>
              <p className="mt-2">
                You can configure your browser settings to block or clear cookies at any time. Blocking essential security cookies may affect interactive features such as contact form submission verification.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <Link href="/privacy" className="text-xs font-bold text-[#0B1424] uppercase hover:text-[#B07424]">
              Read our Privacy Notice &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
