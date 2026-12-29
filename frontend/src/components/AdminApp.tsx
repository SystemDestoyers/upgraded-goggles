"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch, CONTENT_TYPES, tokenStore, type Record_, type TypeDef } from "@/lib/admin";
import { getEcho } from "@/lib/echo";
import ThemeEditor from "@/components/ThemeEditor";

/**
 * Custom CMS dashboard — same design system as the public site.
 * Generic editor driven by CONTENT_TYPES schema (lib/admin.ts):
 * every content type gets list + create + edit (EN/AR fields) + delete.
 * Leads inbox updates realtime via Reverb (polling fallback 30s).
 * Every save broadcasts ContentUpdated -> public site refreshes instantly.
 */
type Lead = Record_ & { name?: string; email?: string; phone?: string; type?: string; message?: string; status?: string; created_at?: string };
const input = "w-full rounded-lg border border-line bg-main/5 px-3 py-2 text-sm";
const btn = "rounded-full bg-btn px-5 py-2 text-sm font-bold text-btntext disabled:opacity-50";
const ghost = "rounded-full border border-line px-4 py-2 text-sm font-semibold";

export default function AdminApp() {
  const router = useRouter();
  const [tab, setTab] = useState<string>("leads");
  const [records, setRecords] = useState<Record_[]>([]);
  const [editing, setEditing] = useState<Record_ | null>(null);
  const [notice, setNotice] = useState("");
  const [live, setLive] = useState(false);
  const [mediaUrl, setMediaUrl] = useState("");
  const def: TypeDef | undefined = CONTENT_TYPES.find((t) => t.type === tab);

  const load = useCallback(async (type: string) => {
    const res = await adminFetch(`/admin/${type}`);
    if (res.status === 401 || res.status === 403) { tokenStore.clear(); router.push("/admin/login"); return; }
    const data = await res.json().catch(() => ({ data: [] }));
    setRecords(Array.isArray(data.data) ? data.data : []);
  }, [router]);

  useEffect(() => { if (!tokenStore.get()) { router.push("/admin/login"); return; } if (tab !== "theme") load(tab); setEditing(null); }, [tab, load, router]);

  // Realtime: new leads + content changes from other admins.
  useEffect(() => {
    const echo = getEcho(tokenStore.get());
    if (!echo) {
      const id = setInterval(() => load(tab), 30_000);
      return () => clearInterval(id);
    }
    setLive(true);
    const leads = echo.private("admin.leads");
    leads.listen(".lead.created", (e: { lead: Lead }) => {
      setNotice(`New lead: ${e.lead.name ?? ""} (${e.lead.email ?? ""})`);
      if (tab === "leads") load("leads");
    });
    const content = echo.channel("content");
    content.listen(".content.updated", () => { if (tab !== "leads") load(tab); });
    return () => { echo.leave("admin.leads"); echo.leave("content"); setLive(false); };
  }, [tab, load]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || !def) return;
    const isNew = !editing.id;
    const res = await adminFetch(`/admin/${def.type}${isNew ? "" : `/${editing.id}`}`, {
      method: isNew ? "POST" : "PUT", body: JSON.stringify(editing),
    });
    if (res.ok) { setNotice("Saved — live on the site now."); setEditing(null); load(def.type); }
    else { const d = await res.json().catch(() => ({})); setNotice(`Save failed: ${JSON.stringify(d.errors ?? d.message ?? res.status)}`); }
  }
  async function remove(id?: number) {
    if (!id || !confirm("Delete this record?")) return;
    await adminFetch(`/admin/${tab}/${id}`, { method: "DELETE" });
    setNotice("Deleted — site updated realtime."); load(tab);
  }
  async function setLeadStatus(lead: Lead, status: string) {
    await adminFetch(`/admin/leads/${lead.id}`, { method: "PUT", body: JSON.stringify({ status }) });
    load("leads");
  }
  async function upload(file: File) {
    const fd = new FormData(); fd.append("file", file);
    const token = tokenStore.get();
    const res = await fetch(`${(process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "")}/admin/media`, {
      method: "POST", headers: token ? { Authorization: `Bearer ${token}` } : {}, body: fd,
    });
    const d = await res.json().catch(() => ({}));
    setMediaUrl(d.url ?? ""); setNotice(res.ok ? "Media uploaded." : "Upload failed.");
  }
  const setField = (key: string, value: unknown) => setEditing((r) => ({ ...(r ?? {}), [key]: value }));
  const loc = (rec: Record_, key: string, lang: string) => {
    const v = rec[key] as Record<string, string> | undefined; return v?.[lang] ?? "";
  };
  const setLoc = (key: string, lang: string, value: string) =>
    setEditing((r) => ({ ...(r ?? {}), [key]: { ...((r?.[key] as object) ?? {}), [lang]: value } }));

  return (
    <div className="mx-auto max-w-7xl px-5 py-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xl font-black tracking-[0.2em]">BYTE ON <span className="text-main/50">CMS</span></p>
          <p className="mt-1 text-xs text-main/55">
            <span aria-hidden="true" className={`me-2 inline-block h-2 w-2 rounded-full ${live ? "bg-success" : "bg-warning"}`} />
            {live ? "Realtime connected (Reverb)" : "Realtime not configured — polling every 30s"}
          </p>
        </div>
        <div className="flex gap-3">
          <a href="/en" className={ghost}>View site</a>
          <button className={ghost} onClick={async () => { await adminFetch("/auth/logout", { method: "POST" }); tokenStore.clear(); router.push("/admin/login"); }}>Log out</button>
        </div>
      </header>
      {notice && <p role="status" className="mt-5 rounded-xl border border-line bg-main/5 px-4 py-3 text-sm">{notice}</p>}
      <nav className="mt-8 flex flex-wrap gap-2" aria-label="Content types">
        {[{ type: "leads", label: "Leads Inbox" }, { type: "theme", label: "Theme Colours" }, ...CONTENT_TYPES, { type: "media", label: "Media" }].map((t) => (
          <button key={t.type} onClick={() => setTab(t.type)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === t.type ? "bg-btn text-btntext" : "border border-line"}`}>
            {t.label}
          </button>))}
      </nav>

      {tab === "leads" && (
        <section className="mt-8 grid gap-4" aria-label="Leads inbox">
          {records.length === 0 && <p className="text-main/60">No leads yet. New brief submissions appear here realtime.</p>}
          {(records as Lead[]).map((lead) => (
            <article key={lead.id} className="metal rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold">{lead.name} <span className="font-normal text-main/55">{lead.email} {lead.phone}</span></h3>
                <label className="text-sm">Status{" "}
                  <select value={lead.status ?? "new"} onChange={(e) => setLeadStatus(lead, e.target.value)} className="rounded-lg bg-main/10 px-2 py-1">
                    {["new", "contacted", "quoted", "won", "lost"].map((s) => <option key={s} className="text-btntext">{s}</option>)}
                  </select>
                </label>
              </div>
              <p className="mt-1 text-xs text-main/50">{lead.type} · {lead.created_at}</p>
              <p className="mt-3 whitespace-pre-wrap text-main/80">{lead.message}</p>
              <div className="mt-4 flex gap-3">
                <a className={ghost} href={`mailto:${lead.email}`}>Reply by email</a>
                {lead.phone && <a className={ghost} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${String(lead.phone).replace(/[^0-9]/g, "")}`}>WhatsApp</a>}
                <button className={ghost} onClick={() => remove(lead.id)}>Delete</button>
              </div>
            </article>))}
        </section>
      )}

      {tab === "theme" && <ThemeEditor onNotice={setNotice} />}

      {tab === "media" && (
        <section className="mt-8" aria-label="Media upload">
          <label className="grid max-w-md gap-3 text-sm">Upload image (max 5 MB)
            <input type="file" accept="image/*" className={input}
              onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
          </label>
          {mediaUrl && <p className="mt-4 break-all font-mono text-sm">{mediaUrl}</p>}
          <p className="mt-3 text-sm text-main/55">Copy the URL into a project image / team photo field.</p>
        </section>
      )}

      {def && (
        <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]" aria-label={def.label}>
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold">{def.label}</h2>
              <button className={btn} onClick={() => setEditing({})}>+ New</button>
            </div>
            <ul className="mt-5 grid gap-2">
              {records.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3">
                  <span className="truncate font-medium">{String(r[def.titleKey] ?? `#${r.id}`)}</span>
                  <span className="flex shrink-0 gap-2">
                    <button className={ghost} onClick={() => setEditing({ ...r })}>Edit</button>
                    <button className={ghost} onClick={() => remove(r.id)}>Delete</button>
                  </span>
                </li>))}
              {records.length === 0 && <li className="text-main/55">Nothing here yet — create the first record.</li>}
            </ul>
          </div>
          {editing && (
            <form onSubmit={save} className="metal h-fit rounded-3xl p-6" aria-label={`Edit ${def.label}`}>
              <h3 className="text-lg font-bold">{editing.id ? "Edit" : "New"} — {def.label}</h3>
              <div className="mt-5 grid gap-4">
                {def.fields.map((f) => {
                  if (f.kind === "localized" || f.kind === "localized-textarea") {
                    const Comp = f.kind === "localized" ? "input" : "textarea";
                    return (
                      <fieldset key={f.key} className="grid gap-3 rounded-xl border border-line p-3">
                        <legend className="px-1 text-sm font-semibold">{f.label}</legend>
                        <label className="grid gap-1 text-xs text-main/60">English
                          <Comp className={input} value={loc(editing, f.key, "en")} onChange={(e) => setLoc(f.key, "en", e.target.value)} /></label>
                        <label className="grid gap-1 text-xs text-main/60">العربية
                          <Comp className={input} dir="rtl" value={loc(editing, f.key, "ar")} onChange={(e) => setLoc(f.key, "ar", e.target.value)} /></label>
                      </fieldset>);
                  }
                  if (f.kind === "toggle") return (
                    <label key={f.key} className="flex items-center gap-3 text-sm">
                      <input type="checkbox" checked={Boolean(editing[f.key] ?? true)}
                        onChange={(e) => setField(f.key, e.target.checked)} /> {f.label}
                    </label>);
                  if (f.kind === "json") return (
                    <label key={f.key} className="grid gap-1 text-sm">{f.label}
                      <textarea rows={10} className={`${input} font-mono`} dir="ltr"
                        defaultValue={JSON.stringify(editing[f.key] ?? {}, null, 2)}
                        onChange={(e) => { try { setField(f.key, JSON.parse(e.target.value)); } catch { /* keep typing */ } }} />
                    </label>);
                  return (
                    <label key={f.key} className="grid gap-1 text-sm">{f.label}
                      <input className={input} type={f.kind === "number" ? "number" : "text"}
                        value={String(editing[f.key] ?? "")}
                        onChange={(e) => setField(f.key, f.kind === "number" ? Number(e.target.value) : e.target.value)} />
                    </label>);
                })}
              </div>
              <div className="mt-6 flex gap-3">
                <button type="submit" className={btn}>Save — publish realtime</button>
                <button type="button" className={ghost} onClick={() => setEditing(null)}>Cancel</button>
              </div>
            </form>
          )}
        </section>
      )}
    </div>
  );
}
