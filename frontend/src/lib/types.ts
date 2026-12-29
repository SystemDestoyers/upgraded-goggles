export type Locale = "en" | "ar";
export interface Localized { en: string; ar: string }
export interface Service { slug: string; title: Localized; summary: Localized; features: Localized[] }
export interface Project { name: string; domain: string; url: string; category: Localized }
export interface Faq { question: Localized; answer: Localized }
import type { ThemeColors } from "@/lib/theme";
export interface SiteContent {
  theme: ThemeColors;
  settings: { phone: string; whatsapp: string; email: string; domain: string;
    address: Localized; manager: { name: string; role: Localized; email: string } };
  services: Service[]; projects: Project[]; faqs: Faq[];
  process: { title: Localized; summary: Localized }[];
  stack: string[];
}
