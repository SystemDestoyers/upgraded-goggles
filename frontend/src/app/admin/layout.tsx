import type { Metadata } from "next";
import "../globals.css";
import { DEFAULT_THEME, themeStyle } from "@/lib/theme";
import RealtimeContent from "@/components/RealtimeContent";
export const metadata: Metadata = { title: "BYTE ON CMS", robots: { index: false, follow: false } };
/** Admin root layout (separate from the public [locale] layout). */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" style={themeStyle(DEFAULT_THEME)}>
      <body className="min-h-svh bg-base text-main"><RealtimeContent />{children}</body>
    </html>
  );
}
