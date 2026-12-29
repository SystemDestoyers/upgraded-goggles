import type { Metadata } from "next";
import "../globals.css";
export const metadata: Metadata = { title: "BYTE ON CMS", robots: { index: false, follow: false } };
/** Admin root layout (separate from the public [locale] layout). */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-svh bg-ink text-paper">{children}</body>
    </html>
  );
}
