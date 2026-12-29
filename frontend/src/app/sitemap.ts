import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return (["en", "ar"] as const).map((locale) => ({
    url: `${SITE_URL}/${locale}`, changeFrequency: "weekly", priority: 1,
    alternates: { languages: { en: `${SITE_URL}/en`, ar: `${SITE_URL}/ar` } },
  }));
}
