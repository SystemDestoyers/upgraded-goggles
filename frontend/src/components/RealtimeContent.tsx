"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getEcho, realtimeConfigured } from "@/lib/echo";

/**
 * Public-site realtime: when an admin edits content, Laravel broadcasts
 * ContentUpdated and this refreshes the page data in place (no reload,
 * scroll preserved). Fallback: poll-refresh every 30s when the API is
 * configured but Reverb is not.
 */
export default function RealtimeContent() {
  const router = useRouter();
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_API_URL) return; // fallback content mode
    const echo = getEcho();
    if (echo && realtimeConfigured()) {
      const channel = echo.channel("content");
      channel.listen(".content.updated", () => router.refresh());
      return () => { echo.leave("content"); };
    }
    const id = setInterval(() => router.refresh(), 30_000);
    return () => clearInterval(id);
  }, [router]);
  return null;
}
