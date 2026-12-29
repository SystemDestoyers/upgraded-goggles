import type { SiteContent } from "@/lib/types";
import { DEFAULT_THEME } from "@/lib/theme";
/**
 * Bundled fallback content. Mirrors the Laravel CMS seeders so the site
 * renders fully with no backend running. When NEXT_PUBLIC_API_URL is set,
 * live CMS content replaces this (see lib/api.ts). Keep both in sync when
 * editing copy, or edit only in the CMS once it is deployed.
 */
export const fallbackContent: SiteContent = {
  theme: DEFAULT_THEME,
  settings: {
    phone: "+966 503150506", whatsapp: "https://wa.me/966503150506",
    email: "info@byteon.sa", domain: "www.byteon.sa",
    address: { en: "Madinah Road, Al Issa'i Center, Jeddah, Saudi Arabia",
               ar: "طريق المدينة، مركز العيسائي، جدة، المملكة العربية السعودية" },
    manager: { name: "Ahmed Elnakieb", role: { en: "Technical Manager", ar: "المدير التقني" },
               email: "elnakieb@byteon.sa" },
  },
  services: [
    { slug: "web-applications", title: { en: "Web Applications", ar: "تطبيقات الويب" },
      summary: { en: "Custom platforms, portals and internal tools built around your workflow.", ar: "منصات وبوابات وأدوات داخلية مصممة حول طريقة عملك." },
      features: [{ en: "Dashboards & admin panels", ar: "لوحات تحكم وإدارة" }, { en: "Role-based access", ar: "صلاحيات حسب الدور" }, { en: "Reports & exports", ar: "تقارير وتصدير" }] },
    { slug: "laravel-apis", title: { en: "Laravel Backends & APIs", ar: "أنظمة Laravel وواجهات API" },
      summary: { en: "Secure, documented PHP/Laravel backends that scale with your product.", ar: "أنظمة PHP/Laravel آمنة وموثقة تتوسع مع منتجك." },
      features: [{ en: "REST APIs", ar: "واجهات REST" }, { en: "Queues & caching", ar: "طوابير وتخزين مؤقت" }, { en: "Third-party integrations", ar: "تكاملات خارجية" }] },
    { slug: "ecommerce", title: { en: "E-Commerce", ar: "المتاجر الإلكترونية" },
      summary: { en: "Stores with payments, shipping and inventory that just work.", ar: "متاجر بالدفع والشحن والمخزون تعمل بسلاسة." },
      features: [{ en: "Payment gateways", ar: "بوابات دفع" }, { en: "Orders & inventory", ar: "الطلبات والمخزون" }, { en: "Arabic + English storefronts", ar: "واجهات عربية وإنجليزية" }] },
    { slug: "dashboards", title: { en: "Dashboards & CMS", ar: "لوحات التحكم وإدارة المحتوى" },
      summary: { en: "Edit your whole site yourself — pages, portfolio, SEO — no code.", ar: "عدّل موقعك بالكامل بنفسك — الصفحات والأعمال والسيو — دون برمجة." },
      features: [{ en: "Custom CMS", ar: "نظام إدارة مخصص" }, { en: "Bilingual content", ar: "محتوى بلغتين" }, { en: "Leads inbox", ar: "صندوق العملاء المحتملين" }] },
    { slug: "frontends", title: { en: "Modern Frontends", ar: "واجهات حديثة" },
      summary: { en: "Fast Next.js frontends with 3D, motion and best-in-class SEO.", ar: "واجهات Next.js سريعة مع ثلاثي الأبعاد والحركة وأفضل سيو." },
      features: [{ en: "Three.js 3D", ar: "ثلاثي الأبعاد Three.js" }, { en: "GSAP motion", ar: "حركة GSAP" }, { en: "Core Web Vitals", ar: "مؤشرات الأداء" }] },
    { slug: "support", title: { en: "Support & Maintenance", ar: "الدعم والصيانة" },
      summary: { en: "Updates, backups, monitoring and new features after launch.", ar: "تحديثات ونسخ احتياطي ومراقبة ومزايا جديدة بعد الإطلاق." },
      features: [{ en: "Security updates", ar: "تحديثات أمنية" }, { en: "Backups", ar: "نسخ احتياطي" }, { en: "Feature sprints", ar: "تطوير مستمر" }] },
  ],
  projects: [
    { name: "Fit-i", domain: "fit-i.org", url: "https://fit-i.org", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Lanuching", domain: "lanuching.com", url: "https://lanuching.com", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Finnxa", domain: "finnxa.com", url: "https://finnxa.com", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Qrinsa", domain: "qrinsa.com", url: "https://qrinsa.com", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Alamana", domain: "alamana-eg.net", url: "https://alamana-eg.net", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Rawasi Al Watan", domain: "rawasi-al-watan.com", url: "https://rawasi-al-watan.com", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Abdulaziz Ministreet", domain: "abdulazizministreet.com", url: "https://abdulazizministreet.com", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Azvyra", domain: "azvyra.byteon.cloud", url: "https://azvyra.byteon.cloud", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Geometric Development", domain: "geometric-development.com", url: "https://geometric-development.com", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "LSC Egyptian Energy", domain: "lsc-egyptianenergy.com", url: "https://lsc-egyptianenergy.com", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "Ikomex", domain: "ikomex.net/en", url: "https://ikomex.net/en", category: { en: "Live website", ar: "موقع مباشر" } },
    { name: "WireOps", domain: "wireops.byteon.cloud", url: "https://wireops.byteon.cloud", category: { en: "Live website", ar: "موقع مباشر" } }
  ],
  process: [
    { title: { en: "Discover", ar: "الاكتشاف" }, summary: { en: "Goals, users and scope — agreed before any code.", ar: "الأهداف والمستخدمون والنطاق — نتفق عليها قبل أي برمجة." } },
    { title: { en: "Design", ar: "التصميم" }, summary: { en: "Identity-led UI in Arabic and English, reviewed with you.", ar: "واجهة من هويتك بالعربية والإنجليزية، نراجعها معك." } },
    { title: { en: "Build", ar: "البناء" }, summary: { en: "Laravel backend, Next.js frontend, CMS from day one.", ar: "خلفية Laravel وواجهة Next.js ونظام إدارة من اليوم الأول." } },
    { title: { en: "Launch & Grow", ar: "الإطلاق والنمو" }, summary: { en: "SEO, analytics, support and new features in sprints.", ar: "سيو وتحليلات ودعم ومزايا جديدة على مراحل." } },
  ],
  stack: ["Laravel", "PHP", "Next.js", "React", "TypeScript", "Three.js", "GSAP", "Tailwind CSS", "MySQL", "Redis", "Sanctum", "Reverb", "REST APIs"],
  faqs: [
    { question: { en: "Can I edit the website myself?", ar: "هل أستطيع تعديل الموقع بنفسي؟" },
      answer: { en: "Yes. The custom CMS lets you edit pages, services, portfolio, FAQs and SEO in Arabic and English without touching code.", ar: "نعم. نظام إدارة المحتوى يتيح تعديل الصفحات والخدمات والأعمال والأسئلة والسيو بالعربية والإنجليزية دون برمجة." } },
    { question: { en: "Do you build Arabic and English websites?", ar: "هل تبنون مواقع بالعربية والإنجليزية؟" },
      answer: { en: "Yes — full RTL Arabic and LTR English, with separate SEO metadata and URLs for each language.", ar: "نعم — عربية كاملة باتجاه RTL وإنجليزية LTR، مع بيانات سيو وروابط مستقلة لكل لغة." } },
    { question: { en: "Where is BYTE ON based?", ar: "أين مقر BYTE ON؟" },
      answer: { en: "Jeddah, Saudi Arabia — Madinah Road, Al Issa'i Center.", ar: "جدة، المملكة العربية السعودية — طريق المدينة، مركز العيسائي." } },
    { question: { en: "How do we start a project?", ar: "كيف نبدأ مشروعًا؟" },
      answer: { en: "Send the brief form or message us on WhatsApp at +966 503150506 and we will reply with next steps.", ar: "أرسل نموذج المشروع أو راسلنا واتساب على ‎+966 503150506 وسنرد بالخطوات التالية." } },
  ],
};
