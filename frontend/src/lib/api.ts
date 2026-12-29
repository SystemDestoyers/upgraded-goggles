import { fallbackContent } from "@/content/fallback";
import type { SiteContent } from "@/lib/types";
import { sanitizeTheme } from "@/lib/theme";

/**
 * Content layer. Fetches live content from the Laravel CMS API when
 * NEXT_PUBLIC_API_URL is configured; otherwise (or on any error) returns the
 * bundled fallback so the site always renders. ISR revalidates hourly, so
 * CMS edits appear without a redeploy.
 */
export async function getContent(): Promise<SiteContent> {
  const base = process.env.NEXT_PUBLIC_API_URL;
  if (!base) return fallbackContent;
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/content`, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return fallbackContent;
    const data = (await res.json()) as Partial<SiteContent>;
    return { ...fallbackContent, ...data, theme: sanitizeTheme(data.theme) };
  } catch {
    return fallbackContent;
  }
}
