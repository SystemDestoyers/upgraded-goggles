import type { Metadata } from "next";
import type { Locale } from "@/lib/types";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.byteon.sa";
const copy = {
  en: { title: "BYTE ON — Programming Company in Jeddah | Code. Innovate. Transform.",
        description: "BYTE ON is a programming company in Jeddah, Saudi Arabia building web applications, Laravel backends, e-commerce and bilingual Arabic/English websites with modern 3D frontends." },
  ar: { title: "BYTE ON — شركة برمجة في جدة | نبرمج. نبتكر. نحوّل",
        description: "BYTE ON شركة برمجة في جدة، المملكة العربية السعودية، تبني تطبيقات الويب وأنظمة Laravel والمتاجر الإلكترونية والمواقع العربية والإنجليزية بواجهات حديثة ثلاثية الأبعاد." },
} as const;
export function pageMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title: c.title, description: c.description,
    keywords: ["BYTE ON","programming company Jeddah","شركة برمجة جدة","Laravel","Next.js","web development Saudi Arabia","تطوير مواقع السعودية"],
    alternates: { canonical: `/${locale}`, languages: { en: "/en", ar: "/ar", "x-default": "/en" } },
    openGraph: { type: "website", url: `${SITE_URL}/${locale}`, siteName: "BYTE ON",
      title: c.title, description: c.description, locale: locale === "ar" ? "ar_SA" : "en_US",
      images: [{ url: "/og.svg", width: 1200, height: 630, alt: "BYTE ON — Code. Innovate. Transform." }] },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: ["/og.svg"] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    icons: { icon: "/favicon.svg" },
  };
}
