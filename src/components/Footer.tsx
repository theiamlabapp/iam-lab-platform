import Link from "next/link";
import { getSiteSettings, getWhatsAppHref } from "@/lib/getPageData";
import { BrandLogo } from "./BrandLogo";
import { CopyrightYear } from "./CopyrightYear";
import { SocialLinksBar } from "./SocialLinksBar";

const EXPLORE_FALLBACK = [
  { label: "For Organisations", href: "/for-organisations" },
  { label: "For Professionals", href: "/for-professionals" },
  { label: "Books", href: "/books" },
  { label: "Talent and Partnerships", href: "/talent-and-partnerships" },
  { label: "About", href: "/about" },
];

export async function Footer() {
  const settings = await getSiteSettings();
  const whatsappHref = getWhatsAppHref(settings.whatsapp_number);
  const exploreLinks =
    Array.isArray(settings.nav_links) && settings.nav_links.length > 0
      ? settings.nav_links.filter((l) => l.visible !== false && l.href && l.label)
      : EXPLORE_FALLBACK;

  return (
    <footer className="border-t border-white/10 bg-[#0B1424] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Logo, Tagline & Social Icons */}
          <div className="space-y-4 lg:col-span-4">
            <Link
              href="/"
              aria-label="The IAM Lab"
              className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D89A43]"
            >
              <BrandLogo
                variant="light"
                surface="plain"
                srcOverride={settings.logo_light_url}
                className="w-[104px] sm:w-[116px]"
              />
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              {settings.tagline || "Identity security, automation and IAM education."}
            </p>

            <SocialLinksBar settings={settings} theme="dark" />
          </div>

          {/* Column 2: Explore */}
          <div className="space-y-3 lg:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D89A43] uppercase">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm">
              {exploreLinks.map((nav) => (
                <li key={nav.href}>
                  <Link href={nav.href} className="text-slate-300 transition-colors hover:text-white">
                    {nav.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-3 lg:col-span-3">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D89A43] uppercase">
              Contact
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${settings.official_email}`}
                  className="font-medium text-[#D89A43] transition-colors hover:text-[#ebd0a3]"
                >
                  {settings.official_email}
                </a>
              </li>
              {settings.phone && (
                <li>
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    UK Tel: {settings.phone}
                  </a>
                </li>
              )}
              {settings.whatsapp_number && (
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    WhatsApp: {settings.whatsapp_number}
                  </a>
                </li>
              )}
              <li className="text-xs leading-relaxed text-slate-400">
                United Kingdom · Nigeria · Online Worldwide
              </li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="space-y-3 lg:col-span-2">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D89A43] uppercase">
              Legal
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="text-slate-300 transition-colors hover:text-white">
                  Privacy Notice
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-300 transition-colors hover:text-white">
                  Terms and Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-slate-300 transition-colors hover:text-white">
                  Cookie Notice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p className="text-center sm:text-left">
            Copyright <CopyrightYear /> {settings.company_name || "The IAM Lab"}.{" "}
            {settings.footer_copyright_suffix ||
              "Working internationally from the United Kingdom and Nigeria."}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <span>
              Powered by{" "}
              <a
                href="https://mujteknify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D89A43] transition-colors hover:text-[#ebd0a3]"
              >
                MUJTEKNIFY
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
