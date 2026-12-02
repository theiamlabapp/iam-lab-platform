import type { Metadata } from "next";

export const SITE_URL = "https://www.theiamlab.com";
export const SITE_NAME = "The IAM Lab";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/brand/og-image.jpg`;

export const GLOBAL_KEYWORDS = [
  "The IAM Lab",
  "Identity and Access Management",
  "IAM Consulting",
  "Identity Security",
  "Microsoft Entra ID Consulting",
  "Identity Governance and Administration",
  "IGA",
  "Privileged Access Management",
  "PAM",
  "Joiner Mover Leaver Automation",
  "Microsoft Graph PowerShell IAM",
  "Okta Consulting",
  "SailPoint Identity Security",
  "Saviynt",
  "CyberArk",
  "IAM Analyst Mentorship",
  "IAM Architect Pathway",
  "IAM Interview Preparation",
  "Agentic AI for IAM",
  "IAM Training UK Nigeria",
];

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  ogImage = DEFAULT_OG_IMAGE,
  useTitleTemplate = true,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  useTitleTemplate?: boolean;
}): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const resolvedImage = ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`;
  const fullTitle = useTitleTemplate ? `${title} | ${SITE_NAME}` : title;

  return {
    title: useTitleTemplate ? title : { absolute: title },
    description,
    keywords: Array.from(new Set([...keywords, ...GLOBAL_KEYWORDS])),
    alternates: {
      canonical: normalizedPath || "/",
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: resolvedImage,
          secureUrl: resolvedImage,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — ${title}`,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [resolvedImage],
    },
  };
}
