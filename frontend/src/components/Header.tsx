import Link from "next/link";
import { messages } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default function Header({ locale }: { locale: Locale }) {
  const t = messages[locale].nav;
  const other: Locale = locale === "en" ? "ar" : "en";
  const links = [["#services", t.services], ["#work", t.work], ["#process", t.process], ["#faq", t.faq]] as const;
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-3" aria-label="BYTE ON home">
          <span aria-hidden="true" className="grid grid-cols-3 gap-[3px]">
            {[1,0,1,1,1,0,1,0,1].map((on, i) => (
              <span key={i} className={`h-[7px] w-[7px] ${on ? "bg-white" : "bg-white/25"}`} />))}
          </span>
          <span className="text-lg font-extrabold tracking-[0.22em]">BYTE ON</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Primary">
          {links.map(([href, label]) => <a key={href} href={href} className="opacity-80 transition hover:opacity-100">{label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={`/${other}`} hrefLang={other} className="rounded-full border border-white/40 px-4 py-1.5 text-sm font-semibold">
            {other === "ar" ? "عربي" : "EN"}
          </Link>
          <a href="#contact" className="hidden rounded-full bg-white px-5 py-2 text-sm font-bold text-black sm:block">{t.contact}</a>
        </div>
      </div>
    </header>
  );
}
