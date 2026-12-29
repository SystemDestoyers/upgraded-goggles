"use client";
import { useState } from "react";
import { messages } from "@/lib/i18n";
import type { Locale, SiteContent } from "@/lib/types";

/** Brief form: posts to the Laravel CMS leads API; WhatsApp/email fallback always visible. */
export default function ContactForm({ locale, settings }: { locale: Locale; settings: SiteContent["settings"] }) {
  const t = messages[locale].form;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [brief, setBrief] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    const text = `${payload.name} — ${payload.type}\n${payload.message}\n${payload.email} ${payload.phone ?? ""}`;
    setBrief(text); setState("sending");
    const base = process.env.NEXT_PUBLIC_API_URL;
    if (!base) { setState("error"); return; }
    try {
      const res = await fetch(`${base.replace(/\/$/, "")}/leads`, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, locale, source: "website-v3" }),
      });
      setState(res.ok ? "sent" : "error");
    } catch { setState("error"); }
  }
  const input = "w-full rounded-xl border border-line bg-main/5 px-4 py-3 text-main placeholder:text-muted";
  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-label={messages[locale].sections.contact}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">{t.name}<input required name="name" autoComplete="name" className={input} /></label>
        <label className="grid gap-2 text-sm">{t.email}<input required type="email" name="email" autoComplete="email" className={input} dir="ltr" /></label>
        <label className="grid gap-2 text-sm">{t.phone}<input name="phone" autoComplete="tel" className={input} dir="ltr" /></label>
        <label className="grid gap-2 text-sm">{t.type}
          <select name="type" className={input}>{t.types.map((x) => <option key={x} className="text-btntext">{x}</option>)}</select>
        </label>
      </div>
      <label className="grid gap-2 text-sm">{t.message}<textarea required name="message" rows={5} className={input} /></label>
      <button disabled={state === "sending"} className="rounded-full bg-btn px-8 py-3.5 font-bold text-btntext transition hover:bg-btnhover disabled:opacity-60">
        {state === "sending" ? t.sending : t.send}
      </button>
      {state === "sent" && <p role="status" className="text-success">{t.sent}</p>}
      <p className="text-sm text-main/60">{t.fallback}{" "}
        <a className="font-semibold text-main underline" target="_blank" rel="noopener noreferrer"
           href={`${settings.whatsapp}?text=${encodeURIComponent(brief || "Hello BYTE ON, I want to start a project.")}`}>{t.whatsapp}</a>
        {" · "}<a className="font-semibold text-main underline" href={`mailto:${settings.email}`}>{settings.email}</a>
      </p>
    </form>
  );
}
