import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import HeroCube from "@/components/HeroCube";
import JsonLd from "@/components/JsonLd";
import Marquee from "@/components/Marquee";
import { getContent } from "@/lib/api";
import { isLocale, messages } from "@/lib/i18n";
import type { Locale } from "@/lib/types";


export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = messages[locale];
  const c = await getContent();
  const s = c.settings;
  return (
    <>
      <JsonLd locale={locale} content={c} />
      {/* HERO */}
      <section className="grid-bg relative flex min-h-svh flex-col justify-end overflow-hidden pt-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_35%,#ffffff14,transparent_70%)]" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60">{t.hero.kicker}</p>
            <h1 className="mt-5 text-[clamp(3.2rem,10vw,8.5rem)] font-black leading-[0.95] tracking-tight">
              {t.hero.titleA}<br /><span className="chrome">{t.hero.titleB}</span><br />
              {t.hero.titleC}<span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">{t.hero.sub}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.3em] text-white/50">{t.hero.develop}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-full bg-white px-8 py-3.5 font-bold text-black transition hover:bg-silver">{t.hero.cta}</a>
              <a href="#work" className="rounded-full border border-white/35 px-8 py-3.5 font-semibold transition hover:border-white">{t.hero.work}</a>
            </div>
          </div>
          <div className="relative h-[320px] sm:h-[440px] lg:h-[560px]" role="img" aria-label="BYTE ON 3D pixel cube">
            <HeroCube />
          </div>
        </div>
        <div className="relative mt-10"><Marquee items={c.stack} /></div>
      </section>

      {/* STATEMENTS */}
      <section data-statements className="mx-auto max-w-7xl px-5 py-28 sm:px-8" aria-label={t.hero.slogan}>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/50">{t.hero.slogan}</p>
        <div className="mt-8 grid gap-4">
          {t.sections.statements.map((line) => (
            <p key={line} data-statement className="text-[clamp(2rem,6vw,4.5rem)] font-extrabold leading-tight opacity-25">{line}</p>))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8">
        <h2 data-reveal className="text-[clamp(2.4rem,6vw,4.5rem)] font-black">{t.sections.services}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {c.services.map((service, i) => (
            <article key={service.slug} data-reveal className="metal rounded-3xl p-7">
              <p className="font-mono text-xs text-white/45">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-2xl font-bold">{service.title[locale]}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{service.summary[locale]}</p>
              <ul className="mt-5 grid gap-2 text-sm text-white/60">
                {service.features.map((f) => <li key={f.en} className="flex gap-2"><span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-white/60" />{f[locale]}</li>)}
              </ul>
            </article>))}
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="scroll-mt-24 bg-paper py-20 text-black">
        <Marquee big items={[t.sections.work, "BYTE ON"]} />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p data-reveal className="mt-10 text-lg text-black/65">{t.sections.workSub}</p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-black/15 sm:grid-cols-2 lg:grid-cols-3">
            {c.projects.map((p) => (
              <li key={p.domain} className="bg-paper">
                <a href={p.url} target="_blank" rel="noopener noreferrer" data-reveal
                   className="group flex h-full flex-col justify-between gap-10 p-7 transition hover:bg-black hover:text-white"
                   aria-label={`${p.name} — ${t.sections.visit}`}>
                  <span className="font-mono text-xs uppercase tracking-[0.25em] opacity-55">{p.category[locale]}</span>
                  <span>
                    <span className="block text-3xl font-extrabold">{p.name}</span>
                    <span className="mt-2 block font-mono text-sm opacity-60" dir="ltr">{p.domain}</span>
                    <span className="mt-5 inline-block font-semibold underline underline-offset-4">{t.sections.visit} ↗</span>
                  </span>
                </a>
              </li>))}
          </ul>
        </div>
      </section>

      {/* PROCESS + STACK */}
      <section id="process" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8">
        <h2 data-reveal className="text-[clamp(2.4rem,6vw,4.5rem)] font-black">{t.sections.process}</h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {c.process.map((step, i) => (
            <li key={step.title.en} data-reveal className="rounded-3xl border border-white/12 p-7">
              <p className="chrome text-6xl font-black">{i + 1}</p>
              <h3 className="mt-4 text-xl font-bold">{step.title[locale]}</h3>
              <p className="mt-2 leading-relaxed text-white/65">{step.summary[locale]}</p>
            </li>))}
        </ol>
        <h3 data-reveal className="mt-20 font-mono text-xs uppercase tracking-[0.3em] text-white/50">{t.sections.stack}</h3>
        <ul className="mt-6 flex flex-wrap gap-3" aria-label={t.sections.stack}>
          {c.stack.map((tech) => <li key={tech} className="rounded-full border border-white/20 px-5 py-2 font-mono text-sm">{tech}</li>)}
        </ul>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 sm:px-8">
        <h2 data-reveal className="text-[clamp(2.4rem,6vw,4.5rem)] font-black">{t.sections.faq}</h2>
        <div className="mt-10 divide-y divide-white/12 border-y border-white/12">
          {c.faqs.map((f) => (
            <details key={f.question.en} className="group py-6" data-reveal>
              <summary className="cursor-pointer list-none text-xl font-bold marker:hidden">{f.question[locale]}</summary>
              <p className="mt-3 max-w-3xl leading-relaxed text-white/70">{f.answer[locale]}</p>
            </details>))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="grid-bg scroll-mt-24 border-t border-white/12 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="text-[clamp(2.6rem,7vw,5.5rem)] font-black leading-none">{t.sections.contact}</h2>
            <p className="mt-5 max-w-md text-lg text-white/70">{t.sections.contactSub}</p>
            <address className="mt-10 grid gap-3 not-italic text-white/80">
              <span>{s.address[locale]}</span>
              <a href={`tel:${s.phone.replace(/\s/g, "")}`} dir="ltr" className="w-fit font-mono">{s.phone}</a>
              <a href={`mailto:${s.email}`} dir="ltr" className="w-fit font-mono">{s.email}</a>
              <span dir="ltr" className="w-fit font-mono">{s.domain}</span>
            </address>
            <div className="metal mt-10 max-w-md rounded-3xl p-7">
              <p className="text-xl font-extrabold tracking-wide" dir="ltr">{s.manager.name.toUpperCase()}</p>
              <p className="mt-1 text-white/60">{s.manager.role[locale]}</p>
              <a href={`mailto:${s.manager.email}`} dir="ltr" className="mt-4 block font-mono text-sm underline">{s.manager.email}</a>
            </div>
          </div>
          <div data-reveal><ContactForm locale={locale} settings={s} /></div>
        </div>
      </section>

      <footer className="border-t border-white/12 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-white/55 sm:px-8">
          <p className="text-2xl font-black tracking-[0.2em] text-white">BYTE ON</p>
          <p>Code. Innovate. Transform<span className="text-accent">.</span></p>
          <p>© {new Date().getFullYear()} BYTE ON. {t.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}
