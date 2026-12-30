import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { ar: siteUrl, en: `${siteUrl}/en` };
  return [
    { url: siteUrl, alternates: { languages } },
    { url: `${siteUrl}/en`, alternates: { languages } },
  ];
}
