import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import RealtimeContent from "@/components/RealtimeContent";
import SmoothScroll from "@/components/SmoothScroll";
import { dir, isLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";
import { getContent } from "@/lib/api";
import { themeStyle } from "@/lib/theme";

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale) : {};
}
export default async function LocaleLayout({ children, params }:
  { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const { theme } = await getContent();
  return (
    <html lang={l} dir={dir(l)} style={themeStyle(theme)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800;900&family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-btn focus:px-4 focus:py-2 focus:text-btntext">Skip to content</a>
        <SmoothScroll />
        <RealtimeContent />
        <Header locale={l} />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
