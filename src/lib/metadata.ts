import type { Metadata } from "next";
import { company } from "@/data/company";
import { content } from "@/data/content";
import type { Locale } from "@/types";
import { homePath, otherLocale } from "./utils";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function buildMetadata(locale: Locale): Metadata {
  const { title, description } = content[locale].meta;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: homePath(locale),
      languages: { ar: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: company.name.en,
      title,
      description,
      url: homePath(locale),
      locale: locale === "ar" ? "ar_IQ" : "en_US",
      alternateLocale: otherLocale(locale) === "ar" ? "ar_IQ" : "en_US",
      images: [{ url: "/images/brand/og.jpg", width: 1200, height: 630, alt: company.name.en }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/brand/og.jpg"] },
  };
}

export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: company.name.en,
    alternateName: company.name.ar,
    description: content[locale].meta.description,
    url: siteUrl,
    logo: `${siteUrl}/images/brand/logo.webp`,
    image: `${siteUrl}/images/brand/og.jpg`,
    email: company.email,
    telephone: company.phone.href.replace("tel:", ""),
    address: { "@type": "PostalAddress", addressLocality: "Baghdad", addressCountry: "IQ" },
  };
}
