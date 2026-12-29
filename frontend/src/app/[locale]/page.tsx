import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import HeroCube from "@/components/HeroCube";
import JsonLd from "@/components/JsonLd";
import Marquee from "@/components/Marquee";
import { getContent } from "@/lib/api";
import { isLocale, messages } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

/**
 * Homepage — design aligned to the V2 website (byteon-brand-v2):
 * black pixel hero with terminal + ticker, paper manifesto/statements,
 * rounded ink marquee panel, silver facts panel, paper services,
 * grey capabilities panel, black Selected Work panel, paper process,
 * black stack panel, paper FAQ, "We build smarter together" poster,
 * black contact with Ahmed Elnakieb chrome-ring card.
 * Every colour is a CMS theme token (lib/theme.ts) — no hard-coded colours.
 */
const pad = "px-5 sm:px-8 lg:px-14";
const wrap = `mx-auto w-full max-w-7xl ${pad}`;
const kicker = "font-mono text-xs uppercase tracking-[0.3em]";
const h2 = "text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-[1.02] tracking-tight";
const Bracket = ({ children }: { children: React.ReactNode }) => (
  <span className="whitespace-nowrap"><span aria-hidden="true" className="opacity-40">[</span>{children}<span aria-hidden="true" className="opacity-40">]</span></span>
);
const PixelCluster = ({ className = "" }: { className?: string }) => (
  <div aria-hidden="true" className={`pointer-events-none grid grid-cols-4 gap-1 ${className}`}>
    {[3,1,0,2,1,0,3,1,0,2,1,0].map((o, i) => (
      <span key={i} className="h-3 w-3 bg-silver" style={{ opacity: [0, .18, .45, .85][o] }} />
    ))}
  </div>
);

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

      {/* HERO — black, pixel identity, terminal, ticker (V2) */}
      <section id="top" className="grid-bg relative flex min-h-svh flex-col justify-end overflow-hidden bg-base pt-28 text-main">
        <div className="diagonal-streak pointer-events-none absolute inset-0" aria-hidden="true" />
        <PixelCluster className="absolute start-6 top-24 opacity-70" />
        <PixelCluster className="absolute bottom-40 end-8 opacity-50" />
        <p aria-hidden="true" dir="ltr" className="pointer-events-none absolute end-8 top-28 hidden text-end font-mono text-sm leading-relaxed text-muted/50 blur-[1px] lg:block">
          {t.hero.code1}<br />{t.hero.code2}
        </p>
        <div className={`relative grid items-center gap-6 ${wrap} lg:grid-cols-[1.15fr_0.85fr]`}>
          <div>
            <p className={`${kicker} text-muted`}>{t.hero.kicker}</p>
            <h1 className="mt-5 text-[clamp(3.2rem,10vw,8.5rem)] font-black leading-[0.95] tracking-tight">
              {t.hero.titleA}<br /><span className="outline-word">{t.hero.titleB}</span><br />
              {t.hero.titleC}<span className="text-accent">.</span>
              <span aria-hidden="true" className="cursor-blink ms-2 inline-block h-[0.72em] w-[0.09em] bg-silver align-baseline" />
            </h1>
            <p className="mt-6 max-w-xl text-lg text-main/75">{t.hero.sub}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.3em] text-muted">{t.hero.develop}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-full bg-btn px-8 py-3.5 font-bold text-btntext transition hover:bg-btnhover">{t.hero.cta} →</a>
              <a href="#services" className="rounded-full border border-line px-8 py-3.5 font-semibold transition hover:border-silver">{t.hero.seeServices}</a>
            </div>
            <div className="metal mt-10 max-w-md rounded-2xl p-5 font-mono text-sm" dir="ltr">
              <p className="text-xs uppercase tracking-[0.25em] text-muted">{t.hero.terminalTitle}</p>
              <div className="mt-3 grid gap-1 text-main/85">
                {t.hero.terminalLines.map((line) => <p key={line}>{line}</p>)}
              </div>
            </div>
          </div>
          <div className="relative h-[320px] sm:h-[440px] lg:h-[560px]" role="img" aria-label="BYTE ON 3D pixel cube">
            <HeroCube />
          </div>
        </div>
        <div className="relative mt-10"><Marquee items={t.hero.ticker} /></div>
      </section>

      {/* MANIFESTO — paper (V2) */}
      <section className="bg-inverse py-24 text-inversetext">
        <div className={wrap}>
          <p data-reveal className={`${kicker} text-inversemuted`}>{t.sections.whoKicker}</p>
          <h2 data-reveal className={`${h2} mt-6 max-w-5xl`}>{t.sections.whoTitle}</h2>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-inversemuted md:grid-cols-3">
            {t.sections.whoBody.map((p) => <p key={p} data-reveal>{p}</p>)}
          </div>
        </div>
      </section>

      {/* STATEMENTS — paper, pinned lines light up (V2) */}
      <section data-statements className="bg-inverse pb-28 text-inversetext" aria-label={t.sections.statementsKicker}>
        <div className={wrap}>
          <p className={`${kicker} text-inversemuted`}>{t.sections.statementsKicker}</p>
          <div className="mt-8 grid gap-4">
            {t.sections.statementLines.map((line) => (
              <p key={line} data-statement className="text-[clamp(2rem,6vw,4.5rem)] font-extrabold leading-tight opacity-25">{line}</p>))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS MARQUEE PANEL — ink, rounded (V2) */}
      <section className="panel bg-marquee py-20 text-marqueetext" aria-label={t.sections.areasKicker}>
        <p className={`${kicker} ${pad} text-marqueetext/60`}>{t.sections.areasKicker}</p>
        <div className="mt-8"><Marquee big items={t.sections.areas} /></div>
        <p data-reveal className={`mt-10 max-w-2xl text-lg text-marqueetext/75 ${pad}`}>{t.sections.areasNote}</p>
      </section>

      {/* FACTS — silver panel (V2) */}
      <section className="panel mt-4 bg-silver py-20 text-inversetext" aria-label={t.sections.factsKicker}>
        <div className={pad}>
          <p data-reveal className={`${kicker} text-inversemuted`}>{t.sections.factsKicker}</p>
          <h2 data-reveal className={`${h2} mt-5 max-w-4xl`}>{t.sections.factsTitle}</h2>
          <dl className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.sections.facts.map(([num, label]) => (
              <div key={label} data-reveal className="border-t-2 border-inversetext/25 pt-5">
                <dt className="order-2 mt-2 block text-base font-medium text-inversemuted">{label}</dt>
                <dd className="text-7xl font-black leading-none">{num}</dd>
              </div>))}
          </dl>
        </div>
      </section>

      {/* SERVICES — paper, numbered accordion (V2) */}
      <section id="services" className="scroll-mt-24 bg-inverse py-24 text-inversetext">
        <div className={wrap}>
          <p data-reveal className={`${kicker} text-inversemuted`}>{t.sections.servicesKicker}</p>
          <h2 data-reveal className={`${h2} mt-5`}>{t.sections.servicesTitleA} <Bracket>{t.sections.servicesTitleB}</Bracket></h2>
          <p data-reveal className="mt-5 max-w-2xl text-lg text-inversemuted">{t.sections.servicesSub}</p>
          <div className="mt-12 divide-y divide-lineinverse border-y border-lineinverse">
            {c.services.map((service, i) => (
              <details key={service.slug} data-reveal className="group py-6">
                <summary className="flex cursor-pointer list-none items-baseline gap-5 marker:hidden">
                  <span className="font-mono text-sm text-inversemuted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-2xl font-extrabold sm:text-3xl">{service.title[locale]}</span>
                  <span aria-hidden="true" className="text-2xl font-light transition group-open:rotate-45">+</span>
                </summary>
                <div className="mt-4 grid gap-4 ps-12 md:grid-cols-2">
                  <p className="leading-relaxed text-inversemuted">{service.summary[locale]}</p>
                  <ul className="grid gap-2 text-sm text-inversemuted">
                    {service.features.map((f) => (
                      <li key={f.en} className="flex gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-silvermid" />{f[locale]}
                      </li>))}
                  </ul>
                </div>
              </details>))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES — grey panel (V2 "What we build") */}
      <section id="build" className="panel scroll-mt-24 bg-greysection py-24 text-inversetext">
        <div className={pad}>
          <p data-reveal className={`${kicker} text-inversemuted`}>{t.sections.buildKicker}</p>
          <h2 data-reveal className={`${h2} mt-5`}>{t.sections.buildTitleA} <Bracket>{t.sections.buildTitleB}</Bracket></h2>
          <p data-reveal className="mt-5 max-w-2xl text-lg text-inversemuted">{t.sections.buildSub}</p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {t.sections.capabilities.map(([title, body], i) => (
              <article key={title} data-reveal className="rounded-3xl bg-inverse p-8 shadow-sm">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-inversemuted">
                  {t.sections.buildTitleB} — {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-3xl font-extrabold">{title}</h3>
                <p className="mt-3 leading-relaxed text-inversemuted">{body}</p>
              </article>))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK — black panel, oversized marquee (V2) */}
      <section id="work" className="panel mt-4 scroll-mt-24 bg-base py-24 text-main">
        <p className={`${kicker} ${pad} text-muted`}>{t.sections.workKicker}</p>
        <div className="mt-6"><Marquee big items={[t.sections.work, "BYTE ON"]} /></div>
        <div className={pad}>
          <h2 data-reveal className={`${h2} mt-12`}>{t.sections.workTitleA} <Bracket>{t.sections.workTitleB}</Bracket></h2>
          <p data-reveal className="mt-5 max-w-2xl text-lg text-muted">{t.sections.workSub}</p>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-2 lg:grid-cols-3">
            {c.projects.map((p, i) => (
              <li key={p.domain} className="bg-base">
                <a href={p.url} target="_blank" rel="noopener noreferrer" data-reveal
                   className="group flex h-full flex-col justify-between gap-10 bg-surface p-7 transition hover:bg-inverse hover:text-inversetext"
                   aria-label={`${p.name} — ${t.sections.visit}`}>
                  <span className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] opacity-60">
                    <span>{p.category[locale]}</span>
                    <span>{String(i + 1).padStart(2, "0")} / {c.projects.length}</span>
                  </span>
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

      {/* PROCESS — paper (V2) */}
      <section id="process" className="scroll-mt-24 bg-inverse py-24 text-inversetext">
        <div className={wrap}>
          <p data-reveal className={`${kicker} text-inversemuted`}>{t.sections.processKicker}</p>
          <h2 data-reveal className={`${h2} mt-5`}>{t.sections.processTitleA} <Bracket>{t.sections.processTitleB}</Bracket></h2>
          <p data-reveal className="mt-5 max-w-2xl text-lg text-inversemuted">{t.sections.processSub}</p>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {c.process.map((step, i) => (
              <li key={step.title.en} data-reveal className="rounded-3xl border border-lineinverse p-7">
                <p className="chrome text-6xl font-black">{i + 1}</p>
                <h3 className="mt-4 text-xl font-bold">{step.title[locale]}</h3>
                <p className="mt-2 leading-relaxed text-inversemuted">{step.summary[locale]}</p>
              </li>))}
          </ol>
        </div>
      </section>

      {/* STACK — black panel mosaic (V2) */}
      <section id="stack" className="panel scroll-mt-24 bg-base py-24 text-main">
        <div className={pad}>
          <p data-reveal className={`${kicker} text-muted`}>{t.sections.stackKicker}</p>
          <h2 data-reveal className={`${h2} mt-5`}>{t.sections.stackTitleA} <Bracket>{t.sections.stackTitleB}</Bracket></h2>
          <p data-reveal className="mt-5 max-w-2xl text-lg text-muted">{t.sections.stackSub}</p>
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-3 lg:grid-cols-4" aria-label={t.sections.stack}>
            {c.stack.map((tech, i) => (
              <li key={tech} data-reveal className={`flex min-h-28 flex-col justify-between p-5 ${i % 5 === 0 ? "bg-surface2" : "bg-surface"}`}>
                <span aria-hidden="true" className="h-2 w-2 bg-silver" style={{ opacity: 0.35 + (i % 4) * 0.2 }} />
                <span className="font-mono text-base font-semibold">{tech}</span>
              </li>))}
          </ul>
        </div>
      </section>

      {/* FAQ — paper, numbered (V2) */}
      <section id="faq" className="scroll-mt-24 bg-inverse py-24 text-inversetext">
        <div className={wrap}>
          <p data-reveal className={`${kicker} text-inversemuted`}>{t.sections.faqKicker}</p>
          <h2 data-reveal className={`${h2} mt-5`}>{t.sections.faqTitleA} <Bracket>{t.sections.faqTitleB}</Bracket></h2>
          <p data-reveal className="mt-5 max-w-2xl text-lg text-inversemuted">{t.sections.faqSub}</p>
          <div className="mt-12 divide-y divide-lineinverse border-y border-lineinverse">
            {c.faqs.map((f, i) => (
              <details key={f.question.en} className="group py-6" data-reveal>
                <summary className="flex cursor-pointer list-none items-baseline gap-5 marker:hidden">
                  <span className="font-mono text-sm text-inversemuted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-xl font-bold">{f.question[locale]}</span>
                  <span aria-hidden="true" className="text-2xl font-light transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl ps-12 leading-relaxed text-inversemuted">{f.answer[locale]}</p>
              </details>))}
          </div>
        </div>
      </section>

      {/* POSTER — We build smarter together (V2) */}
      <section className="tile-bg relative overflow-hidden border-y border-line bg-base py-28 text-main" aria-label={t.hero.slogan}>
        <div className="diagonal-streak pointer-events-none absolute inset-0" aria-hidden="true" />
        <PixelCluster className="absolute end-8 top-10 opacity-60" />
        <div className={`relative ${wrap}`}>
          <h2 data-reveal className="text-[clamp(3rem,9vw,7.5rem)] font-black uppercase leading-[0.95] tracking-tight">
            {t.sections.posterA}<br /><span className="chrome">{t.sections.posterB}</span><br />{t.sections.posterC}
          </h2>
          <p data-reveal className="mt-8 max-w-xl text-lg text-muted">{t.sections.posterSub}</p>
          <ul className="mt-14 grid gap-6 border-t border-line pt-8 font-mono text-xs uppercase tracking-[0.25em] text-muted sm:grid-cols-2 lg:grid-cols-4">
            {t.sections.statements.map((line) => <li key={line} data-reveal>{line}</li>)}
          </ul>
        </div>
      </section>

      {/* CONTACT — black, Ahmed chrome-ring card (V2) */}
      <section id="contact" className="grid-bg scroll-mt-24 bg-base py-24 text-main">
        <div className={`grid gap-14 lg:grid-cols-2 ${wrap}`}>
          <div data-reveal>
            <p className={`${kicker} text-muted`}>{t.sections.contactKicker}</p>
            <h2 className="mt-5 text-[clamp(2.6rem,7vw,5.5rem)] font-black leading-none">
              {t.sections.contactTitleA}<br />{t.sections.contactTitleB} <span className="chrome">{t.sections.contactOn}</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-muted">{t.sections.contactSub}</p>
            <address className="mt-10 grid gap-3 not-italic text-main/85">
              <span>{s.address[locale]}</span>
              <a href={`tel:${s.phone.replace(/\s/g, "")}`} dir="ltr" className="w-fit font-mono">{s.phone}</a>
              <a href={`mailto:${s.email}`} dir="ltr" className="w-fit font-mono">{s.email}</a>
              <span dir="ltr" className="w-fit font-mono">{s.domain}</span>
            </address>
            <div className="mt-10 flex max-w-md items-center gap-6">
              <div aria-hidden="true" className="chrome-ring grid h-28 w-28 shrink-0 place-items-center rounded-full p-[3px]">
                <div className="grid h-full w-full place-items-center rounded-full bg-base">
                  <span className="grid grid-cols-3 gap-[3px]">
                    {[1,0,1,1,1,0,1,0,1].map((on, i) => (
                      <span key={i} className={`h-2 w-2 ${on ? "bg-main" : "bg-main/25"}`} />))}
                  </span>
                </div>
              </div>
              <div className="metal flex-1 rounded-3xl p-6">
                <p className="text-xl font-extrabold tracking-wide" dir="ltr">{s.manager.name.toUpperCase()}</p>
                <p className="mt-1 text-muted">{s.manager.role[locale]}</p>
                <a href={`mailto:${s.manager.email}`} dir="ltr" className="mt-3 block font-mono text-sm underline">{s.manager.email}</a>
                <p dir="ltr" className="mt-1 font-mono text-sm text-muted">{s.phone}</p>
              </div>
            </div>
          </div>
          <div data-reveal><ContactForm locale={locale} settings={s} /></div>
        </div>
      </section>

      <footer className="border-t border-line bg-base py-10 text-main">
        <div className={`flex flex-wrap items-center justify-between gap-4 text-sm text-muted ${wrap}`}>
          <p className="text-2xl font-black tracking-[0.2em] text-main">BYTE ON</p>
          <p>{t.hero.develop}</p>
          <p>Code. Innovate. Transform<span className="text-accent">.</span></p>
          <p>© {new Date().getFullYear()} BYTE ON. {t.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}
