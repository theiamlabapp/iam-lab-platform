import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Suspense } from "react";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { BackToTopButton } from "@/components/BackToTopButton";
import { NavigationProgress } from "@/components/NavigationProgress";
import { JsonLd } from "@/components/JsonLd";
import { getSiteSettings, getWhatsAppHref } from "@/lib/getPageData";
import { GLOBAL_KEYWORDS, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const revalidate = 60;

const PAGE_TITLE = "The IAM Lab — International Identity Security & IAM Education";
const PAGE_DESCRIPTION =
  "The IAM Lab helps organisations strengthen identity security and automate access management while equipping professionals with practical IAM skills.";
const OG_IMAGE_URL = `${SITE_URL}/brand/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PAGE_TITLE,
    template: "%s | The IAM Lab",
  },
  description: PAGE_DESCRIPTION,
  applicationName: "The IAM Lab",
  keywords: GLOBAL_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: SITE_URL,
    siteName: "The IAM Lab",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "The IAM Lab — Identity & Access Management",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1424",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function FrontendRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const whatsappHref = getWhatsAppHref(settings.whatsapp_number);
  const sameAs = [
    settings.show_linkedin && settings.linkedin_url,
    settings.show_youtube && settings.youtube_url,
    settings.show_facebook && settings.facebook_url,
    settings.show_instagram && settings.instagram_url,
    settings.show_twitter && settings.twitter_url,
    settings.show_tiktok && settings.tiktok_url,
  ].filter((u): u is string => typeof u === "string" && u.startsWith("http"));

  const organizationGraph: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService", "EducationalOrganization"],
        "@id": `${SITE_URL}/#organization`,
        name: settings.company_name || "The IAM Lab",
        url: SITE_URL,
        logo: `${SITE_URL}/brand/the-iam-lab-logo.png`,
        image: OG_IMAGE_URL,
        description: PAGE_DESCRIPTION,
        email: settings.official_email,
        telephone: settings.phone || "+44 7780 292398",
        areaServed: [
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Nigeria" },
          { "@type": "Place", name: "Worldwide" },
        ],
        knowsAbout: [
          "Identity and Access Management",
          "Microsoft Entra ID",
          "Active Directory",
          "Identity Governance and Administration",
          "Privileged Access Management",
          "Joiner Mover Leaver Automation",
          "Microsoft Graph and PowerShell",
          "Okta",
          "SailPoint",
          "Saviynt",
          "CyberArk",
          "Agentic AI for IAM",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: settings.official_email,
            telephone: settings.phone || "+44 7780 292398",
            availableLanguage: ["English"],
            areaServed: ["GB", "NG", "Worldwide"],
          },
        ],
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: settings.company_name || "The IAM Lab",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B1424] text-slate-100 selection:bg-[#d6a15c]/30 selection:text-[#d6a15c]">
        <JsonLd data={organizationGraph} />
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <Navbar
          whatsappHref={whatsappHref}
          navLinks={settings.nav_links}
          ctaLabel={settings.header_cta_label}
          logoSrc={settings.logo_dark_url}
          officialEmail={settings.official_email}
          whatsappDisplay={settings.whatsapp_number}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat href={whatsappHref} />
        <BackToTopButton />
      </body>
    </html>
  );
}
