/**
 * Admin API client for the custom CMS dashboard (/admin).
 * Token auth via Laravel Sanctum; token kept in localStorage.
 * Content types mirror backend AdminCrudController::$types — adding a
 * type = add it here + in the backend registry.
 */
export const API = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
export const tokenStore = {
  get: () => (typeof window === "undefined" ? null : localStorage.getItem("byteon_admin_token")),
  set: (t: string) => localStorage.setItem("byteon_admin_token", t),
  clear: () => localStorage.removeItem("byteon_admin_token"),
};
export async function adminFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const token = tokenStore.get();
  return fetch(`${API}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(init.headers ?? {}) },
  });
}
export interface FieldDef { key: string; label: string; kind: "text" | "textarea" | "number" | "toggle" | "localized" | "localized-textarea" | "json" }
export interface TypeDef { type: string; label: string; titleKey: string; fields: FieldDef[] }
const L = (key: string, label: string): FieldDef => ({ key, label, kind: "localized" });
const LA = (key: string, label: string): FieldDef => ({ key, label, kind: "localized-textarea" });
const T = (key: string, label: string): FieldDef => ({ key, label, kind: "text" });
const tail: FieldDef[] = [
  { key: "sort_order", label: "Sort order", kind: "number" },
  { key: "is_active", label: "Active", kind: "toggle" },
];
export const CONTENT_TYPES: TypeDef[] = [
  { type: "services", label: "Services", titleKey: "slug", fields: [T("slug", "Slug"), L("title", "Title"), LA("summary", "Summary"), T("icon", "Icon"), ...tail] },
  { type: "projects", label: "Projects", titleKey: "name", fields: [T("name", "Name"), T("domain", "Domain"), T("url", "URL"), L("category", "Category"), LA("description", "Description"), T("image", "Image path"), ...tail] },
  { type: "team", label: "Team", titleKey: "name", fields: [T("name", "Name"), L("role", "Role"), T("email", "Email"), T("photo", "Photo path"), LA("bio", "Bio"), ...tail] },
  { type: "testimonials", label: "Testimonials", titleKey: "author", fields: [T("author", "Author"), L("role", "Role"), LA("quote", "Quote"), { key: "rating", label: "Rating 1-5", kind: "number" }, ...tail] },
  { type: "faqs", label: "FAQs", titleKey: "id", fields: [L("question", "Question"), LA("answer", "Answer"), ...tail] },
  { type: "pages", label: "Pages & SEO", titleKey: "slug", fields: [T("slug", "Slug"), L("title", "Title"), L("seo_title", "SEO title"), LA("seo_description", "SEO description"), { key: "is_active", label: "Active", kind: "toggle" }] },
  { type: "sections", label: "Sections", titleKey: "key", fields: [{ key: "page_id", label: "Page ID", kind: "number" }, T("key", "Key"), L("heading", "Heading"), LA("body", "Body"), ...tail] },
  { type: "settings", label: "Settings", titleKey: "key", fields: [T("key", "Key"), { key: "value", label: "Value (JSON)", kind: "json" }] },
];
export type Record_ = Record<string, unknown> & { id?: number };
