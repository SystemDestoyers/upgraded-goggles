import en from "@/messages/en.json";
import ar from "@/messages/ar.json";
import type { Locale } from "@/lib/types";
export const locales: Locale[] = ["en", "ar"];
export const isLocale = (v: string): v is Locale => v === "en" || v === "ar";
export const messages = { en, ar } as const;
export const dir = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
