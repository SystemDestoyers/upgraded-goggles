"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { API, tokenStore } from "@/lib/admin";
export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token) throw new Error(data.message ?? "Login failed. Is the Laravel API running?");
      tokenStore.set(data.token);
      router.push("/admin");
    } catch (err) { setError(err instanceof Error ? err.message : "Login failed."); }
    finally { setBusy(false); }
  }
  const input = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3";
  return (
    <main className="grid-bg flex min-h-svh items-center justify-center px-5">
      <form onSubmit={onSubmit} className="metal w-full max-w-md rounded-3xl p-8" aria-label="Admin login">
        <p className="text-2xl font-black tracking-[0.2em]">BYTE ON</p>
        <h1 className="mt-2 text-lg font-bold">CMS Admin</h1>
        <p className="mt-1 text-sm text-white/60">Sign in to edit content. Changes go live realtime.</p>
        <label className="mt-6 grid gap-2 text-sm">Email<input required type="email" name="email" autoComplete="username" className={input} dir="ltr" /></label>
        <label className="mt-4 grid gap-2 text-sm">Password<input required type="password" name="password" autoComplete="current-password" className={input} /></label>
        {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}
        <button disabled={busy} className="mt-6 w-full rounded-full bg-white py-3 font-bold text-black disabled:opacity-60">
          {busy ? "Signing in…" : "Sign in"}
        </button>
        {!API && <p className="mt-4 text-xs text-amber-300">NEXT_PUBLIC_API_URL is not set — start the Laravel backend and set it in frontend/.env.local.</p>}
      </form>
    </main>
  );
}
