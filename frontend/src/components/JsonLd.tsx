import { SITE_URL } from "@/lib/seo";
import type { Locale, SiteContent } from "@/lib/types";
/** Structured data for search engines and AI answer engines (GEO). */
export default function JsonLd({ locale, content }: { locale: Locale; content: SiteContent }) {
  const org = {
    "@context": "https://schema.org", "@type": "ProfessionalService",
    name: "BYTE ON", slogan: "Code. Innovate. Transform.", url: SITE_URL,
    email: content.settings.email, telephone: content.settings.phone,
    address: { "@type": "PostalAddress", streetAddress: "Madinah Road, Al Issa'i Center",
      addressLocality: "Jeddah", addressCountry: "SA" },
    areaServed: "SA", knowsLanguage: ["ar", "en"],
    makesOffer: content.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title[locale] } })),
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({ "@type": "Question", name: f.question[locale],
      acceptedAnswer: { "@type": "Answer", text: f.answer[locale] } })) };
  const work = { "@context": "https://schema.org", "@type": "ItemList", name: "BYTE ON Selected Work",
    itemListElement: content.projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: p.url })) };
  return <>{[org, faq, work].map((d, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />))}</>;
}
