import Echo from "laravel-echo";
import Pusher from "pusher-js";

/**
 * Realtime client for Laravel Reverb (Pusher protocol).
 * Configured via NEXT_PUBLIC_REVERB_* env vars; returns null when not
 * configured so callers fall back to polling. Admin private channels are
 * authorized through the Laravel API with the Sanctum bearer token.
 */
declare global { interface Window { Pusher: typeof Pusher } }
let echo: Echo<"reverb"> | null = null;
export function getEcho(token?: string | null): Echo<"reverb"> | null {
  const key = process.env.NEXT_PUBLIC_REVERB_KEY;
  if (!key || typeof window === "undefined") return null;
  if (echo) return echo;
  window.Pusher = Pusher;
  const api = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
  echo = new Echo({
    broadcaster: "reverb",
    key,
    wsHost: process.env.NEXT_PUBLIC_REVERB_HOST ?? "127.0.0.1",
    wsPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT ?? 8080),
    wssPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT ?? 8080),
    forceTLS: (process.env.NEXT_PUBLIC_REVERB_SCHEME ?? "http") === "https",
    enabledTransports: ["ws", "wss"],
    authEndpoint: api ? `${api}/broadcasting/auth` : undefined,
    auth: token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
  });
  return echo;
}
export const realtimeConfigured = () => Boolean(process.env.NEXT_PUBLIC_REVERB_KEY);
