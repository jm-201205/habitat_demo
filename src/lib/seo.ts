import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

const DEFAULT_KEYWORDS = [
  "Habitat for Humanity Zambia",
  "Affordable housing in Zambia",
  "Housing development Zambia",
  "Community development Zambia",
  "Water and sanitation projects Zambia",
  "Volunteer opportunities Zambia",
  "Corporate social responsibility Zambia",
  "Housing partnerships Zambia",
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/hero-housing.jpg",
}: PageSeoOptions): Metadata {
  const fullTitle = title.includes("Habitat for Humanity Zambia")
    ? title
    : `${title} | Habitat for Humanity Zambia`;
  const canonicalUrl = `${SITE_CONFIG.demoBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;

  return {
    title: fullTitle,
    description,
    keywords: [...DEFAULT_KEYWORDS, ...keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: `${SITE_CONFIG.name} (Demonstration)`,
      locale: "en_ZM",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export function buildOrganisationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.officialUrl,
    description: SITE_CONFIG.mission,
    foundingDate: "1984",
    address: {
      "@type": "PostalAddress",
      streetAddress: "488a Twin Palms Road, Kabulonga",
      addressLocality: "Lusaka",
      addressCountry: "ZM",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.contact.phone,
      email: SITE_CONFIG.contact.email,
      contactType: "customer service",
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.demoBaseUrl}${item.path}`,
    })),
  };
}
