"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { adminFetch } from "@/lib/admin";
import {
  applyTheme, DEFAULT_THEME, isHexColor, sanitizeTheme,
  THEME_PRESETS, THEME_TOKENS, type ThemeColors, type ThemeKey,
} from "@/lib/theme";

/**
 * CMS Theme editor — controls EVERY colour on the site.
 * Tokens are grouped; each gets a colour picker + hex input. Edits preview
 * live on this admin page (applyTheme) and in the preview card; Save writes
 * the `theme` settings record via the Sanctum API, Laravel broadcasts
 * ContentUpdated with the theme, and every open page recolours realtime.
 * Presets are starting points — pick one, tweak, save.
 */
const btn = "rounded-full bg-btn px-5 py-2 text-sm font-bold text-btntext disabled:opacity-50";
const ghost = "rounded-full border border-line px-4 py-2 text-sm font-semibold";
const input = "w-full rounded-lg border border-line bg-main/5 px-3 py-2 font-mono text-sm";

export default function ThemeEditor({ onNotice }: { onNotice: (msg: string) => void }) {
  const [colors, setColors] = useState<ThemeColors>(DEFAULT_THEME);
  const [saved, setSaved] = useState<ThemeColors>(DEFAULT_THEME);
  const [recordId, setRecordId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    const res = await adminFetch("/admin/settings");
    const data = await res.json().catch(() => ({ data: [] }));
    const rec = (Array.isArray(data.data) ? data.data : []).find(
      (r: { key?: string }) => r.key === "theme");
    const theme = sanitizeTheme(rec?.value);
    setColors(theme); setSaved(theme); setRecordId(rec?.id ?? null); setLoaded(true);
    applyTheme(theme);
  }, []);
  useEffect(() => { load(); }, [load]);

  const dirty = useMemo(() => JSON.stringify(colors) !== JSON.stringify(saved), [colors, saved]);
  const groups = useMemo(() => {
    const map = new Map<string, typeof THEME_TOKENS[number][]>();
    for (const token of THEME_TOKENS) map.set(token.group, [...(map.get(token.group) ?? []), token]);
    return [...map.entries()];
  }, []);

  function setColor(key: ThemeKey, value: string) {
    setColors((prev) => {
      const next = { ...prev, [key]: value };
      if (isHexColor(value)) applyTheme(next); // live preview while picking
      return next;
    });
  }
  function applyPreset(preset: ThemeColors) { setColors(preset); applyTheme(preset); }
  function reset() { setColors(saved); applyTheme(saved); }

  async function save() {
    if (!Object.values(colors).every(isHexColor)) {
      onNotice("Every colour must be a valid hex value like #060607."); return;
    }
    setBusy(true);
    try {
      const res = await adminFetch(recordId ? `/admin/settings/${recordId}` : "/admin/settings", {
        method: recordId ? "PUT" : "POST",
        body: JSON.stringify({ key: "theme", value: colors }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(JSON.stringify(data.errors ?? data.message ?? res.status));
      if (data.data?.id) setRecordId(data.data.id);
      setSaved(colors);
      onNotice("Theme saved — every open page recoloured realtime.");
    } catch (err) {
      onNotice(`Theme save failed: ${err instanceof Error ? err.message : "unknown error"}`);
    } finally { setBusy(false); }
  }

  // Live preview uses inline styles from the edited tokens, so it shows
  // exactly what visitors get even before saving.
  const p = colors;
  return (
    <section className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr]" aria-label="Theme colours">
      <div>
        <h2 className="text-2xl font-extrabold">Theme colours</h2>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Every colour on the website is controlled here. Pick a preset or edit
          any token — preview is live, Save publishes realtime to all visitors.
        </p>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Colour presets">
          {THEME_PRESETS.map((preset) => (
            <button key={preset.name} type="button" title={preset.description}
              onClick={() => applyPreset(preset.colors)} className={ghost}>
              <span aria-hidden="true" className="me-2 inline-flex overflow-hidden rounded-full align-middle">
                {[preset.colors.bg, preset.colors.silver, preset.colors.inverseBg, preset.colors.accent].map((c) => (
                  <span key={c} className="h-3.5 w-3.5" style={{ background: c }} />))}
              </span>
              {preset.name}
            </button>))}
        </div>

        {groups.map(([group, tokens]) => (
          <fieldset key={group} className="mt-8">
            <legend className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{group}</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {tokens.map(({ key, label }) => (
                <label key={key} className="grid gap-1.5 text-sm">
                  <span>{label} <span className="font-mono text-xs text-muted">({key})</span></span>
                  <span className="flex items-center gap-2">
                    <input type="color" aria-label={`${label} picker`}
                      value={isHexColor(colors[key]) && colors[key].length === 7 ? colors[key] : "#000000"}
                      onChange={(e) => setColor(key, e.target.value)}
                      className="h-10 w-12 shrink-0 cursor-pointer rounded-lg border border-line bg-transparent p-1" />
                    <input className={input} dir="ltr" value={colors[key]} spellCheck={false}
                      aria-label={`${label} hex`} onChange={(e) => setColor(key, e.target.value)} />
                  </span>
                </label>))}
            </div>
          </fieldset>
        ))}

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className={btn} disabled={busy || !dirty || !loaded} onClick={save}>
            {busy ? "Saving…" : "Save theme — publish realtime"}
          </button>
          <button type="button" className={ghost} disabled={!dirty} onClick={reset}>Undo changes</button>
          <button type="button" className={ghost} onClick={() => applyPreset(DEFAULT_THEME)}>
            Reset to BYTE ON Monochrome
          </button>
        </div>
        {!loaded && <p className="mt-3 text-sm text-muted">Loading current theme from CMS…</p>}
      </div>

      <div aria-label="Theme live preview">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Live preview</p>
        <div className="mt-3 overflow-hidden rounded-3xl border" style={{ borderColor: p.border }}>
          <div className="p-7" style={{ background: p.bg, color: p.text }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: p.textMuted }}>
              BYTE ON — Jeddah
            </p>
            <p className="mt-3 text-5xl font-black leading-none">
              Code.<br />
              <span style={{ color: "transparent", WebkitTextStroke: `2px ${p.text}` }}>Innovate.</span><br />
              Transform<span style={{ color: p.accent }}>.</span>
            </p>
            <div className="mt-6 flex gap-3">
              <span className="rounded-full px-5 py-2.5 text-sm font-bold"
                style={{ background: p.buttonBg, color: p.buttonText }}>Start a project</span>
              <span className="rounded-full border px-5 py-2.5 text-sm font-semibold"
                style={{ borderColor: p.border }}>See services</span>
            </div>
            <div className="mt-6 rounded-2xl border p-4" style={{ background: p.surface, borderColor: p.border }}>
              <p className="font-bold">Surface card</p>
              <p className="text-sm" style={{ color: p.textMuted }}>Muted text on a dark surface.</p>
              <p className="mt-2 text-3xl font-black" style={{
                background: `linear-gradient(115deg, ${p.gradientFrom}, ${p.gradientMid}, ${p.gradientTo})`,
                WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
              }}>Chrome 12</p>
            </div>
          </div>
          <div className="px-7 py-3 font-mono text-xs uppercase tracking-[0.25em]"
            style={{ background: p.marqueeBg, color: p.marqueeText }}>
            Web applications ■ Laravel ■ E-commerce ■
          </div>
          <div className="p-7" style={{ background: p.inverseBg, color: p.inverseText }}>
            <p className="text-2xl font-extrabold">Light section</p>
            <p className="mt-1 text-sm" style={{ color: p.inverseMuted }}>Muted text on light, with a border below.</p>
            <div className="mt-4 rounded-2xl p-4" style={{ background: p.greySection }}>
              <p className="font-bold">Grey section card</p>
            </div>
            <div className="mt-4 flex gap-2" aria-hidden="true">
              {[p.silverLight, p.silver, p.silverMid, p.silverDark].map((c) => (
                <span key={c} className="h-8 flex-1 rounded-lg border" style={{ background: c, borderColor: p.borderInverse }} />))}
            </div>
          </div>
          <div className="p-7" style={{ background: p.silver, color: p.inverseText }}>
            <p className="text-5xl font-black">12</p>
            <p className="text-sm" style={{ color: p.inverseMuted }}>Facts panel (silver)</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">
          Selection, focus rings, admin status colours and the 3D cube use these
          tokens too — nothing on the site has a hard-coded colour.
        </p>
      </div>
    </section>
  );
}
