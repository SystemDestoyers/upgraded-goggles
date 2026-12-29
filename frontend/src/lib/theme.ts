/**
 * BYTE ON theme system — every colour on the site is a token here.
 *
 * Flow: CMS admin (/admin → Theme) edits these tokens → saved as the
 * `theme` record in Laravel `settings` → served by GET /api/v1/content →
 * applied as `--byteon-*` CSS variables on <html> during server render
 * (no flash) → Tailwind utilities + custom CSS read only these variables.
 * On save, Laravel broadcasts ContentUpdated with the new theme and open
 * pages re-apply the variables realtime, no reload.
 *
 * Adding a colour token: add it to THEME_TOKENS + DEFAULT_THEME below,
 * map it in globals.css (@theme inline + :root fallback), seed it in
 * backend DatabaseSeeder, then use the Tailwind utility / var() anywhere.
 * The admin Theme editor picks new tokens up automatically.
 */
export const THEME_TOKENS = [
  { key: "bg", label: "Background (dark sections / hero)", group: "Base" },
  { key: "bgAlt", label: "Background alt (panels, marquee)", group: "Base" },
  { key: "surface", label: "Surface (cards on dark)", group: "Base" },
  { key: "surface2", label: "Surface 2 (raised cards)", group: "Base" },
  { key: "text", label: "Text on dark", group: "Text" },
  { key: "textMuted", label: "Muted text on dark", group: "Text" },
  { key: "inverseBg", label: "Light section background", group: "Inverse" },
  { key: "inverseText", label: "Text on light", group: "Inverse" },
  { key: "inverseMuted", label: "Muted text on light", group: "Inverse" },
  { key: "greySection", label: "Grey section background", group: "Inverse" },
  { key: "accent", label: "Accent (tagline dot)", group: "Brand" },
  { key: "silverLight", label: "Silver — light", group: "Silver scale" },
  { key: "silver", label: "Silver — mid (facts panel)", group: "Silver scale" },
  { key: "silverMid", label: "Silver — grey", group: "Silver scale" },
  { key: "silverDark", label: "Silver — dark / graphite", group: "Silver scale" },
  { key: "border", label: "Border on dark", group: "Lines & buttons" },
  { key: "borderInverse", label: "Border on light", group: "Lines & buttons" },
  { key: "buttonBg", label: "Button background", group: "Lines & buttons" },
  { key: "buttonText", label: "Button text", group: "Lines & buttons" },
  { key: "buttonHoverBg", label: "Button hover background", group: "Lines & buttons" },
  { key: "marqueeBg", label: "Marquee background", group: "Marquee" },
  { key: "marqueeText", label: "Marquee text", group: "Marquee" },
  { key: "gradientFrom", label: "Chrome gradient — from", group: "Chrome gradient" },
  { key: "gradientMid", label: "Chrome gradient — mid", group: "Chrome gradient" },
  { key: "gradientTo", label: "Chrome gradient — to", group: "Chrome gradient" },
  { key: "selectionBg", label: "Text selection background", group: "Misc" },
  { key: "selectionText", label: "Text selection text", group: "Misc" },
  { key: "success", label: "Success (admin/form)", group: "Misc" },
  { key: "warning", label: "Warning (admin)", group: "Misc" },
  { key: "error", label: "Error (admin/form)", group: "Misc" },
] as const;

export type ThemeKey = (typeof THEME_TOKENS)[number]["key"];
export type ThemeColors = Record<ThemeKey, string>;

/** Default = the V2 (byteon-brand-v2) monochrome palette. */
export const DEFAULT_THEME: ThemeColors = {
  bg: "#060607", bgAlt: "#101013", surface: "#17171b", surface2: "#26262c",
  text: "#f5f5f2", textMuted: "#a9a9ae",
  inverseBg: "#ffffff", inverseText: "#101013", inverseMuted: "#5c5c60",
  greySection: "#e9e9e6", accent: "#ff3a17",
  silverLight: "#f4f4f6", silver: "#c9c9d1", silverMid: "#8e8e97", silverDark: "#3c3c42",
  border: "#33333b", borderInverse: "#d9d9d4",
  buttonBg: "#f5f5f2", buttonText: "#060607", buttonHoverBg: "#c9c9d1",
  marqueeBg: "#101013", marqueeText: "#f5f5f2",
  gradientFrom: "#f4f4f6", gradientMid: "#b9b9c1", gradientTo: "#8e8e97",
  selectionBg: "#f5f5f2", selectionText: "#060607",
  success: "#34d399", warning: "#fbbf24", error: "#fca5a5",
};

export interface ThemePreset { name: string; description: string; colors: ThemeColors }
const preset = (name: string, description: string, over: Partial<ThemeColors>): ThemePreset =>
  ({ name, description, colors: { ...DEFAULT_THEME, ...over } });

export const THEME_PRESETS: ThemePreset[] = [
  preset("BYTE ON Monochrome", "The V2 brand palette — black, white, metallic silver, red dot.", {}),
  preset("Silver Light", "Light-first inversion — silver/paper base, graphite text.", {
    bg: "#f4f4f6", bgAlt: "#e9e9e6", surface: "#ffffff", surface2: "#dcdce1",
    text: "#101013", textMuted: "#5c5c60", inverseBg: "#101013", inverseText: "#f5f5f2",
    inverseMuted: "#a9a9ae", greySection: "#101013", border: "#d9d9d4", borderInverse: "#33333b",
    buttonBg: "#101013", buttonText: "#f5f5f2", buttonHoverBg: "#3c3c42",
    marqueeBg: "#101013", selectionBg: "#101013", selectionText: "#f5f5f2",
  }),
  preset("Graphite Gold", "Monochrome base with a muted gold accent and warm silvers.", {
    accent: "#c9a227", silver: "#d6c9a8", silverLight: "#f6f1e3", silverMid: "#a89a7c",
    gradientFrom: "#f6f1e3", gradientMid: "#d6c9a8", gradientTo: "#a89a7c",
    buttonHoverBg: "#d6c9a8",
  }),
  preset("Deep Teal", "Near-black teal base, pale mint silver, coral accent dot.", {
    bg: "#04100f", bgAlt: "#07201d", surface: "#0a2a26", surface2: "#123832",
    text: "#eef7f4", textMuted: "#9db8b2", silver: "#b7d3cc", silverLight: "#eef7f4",
    silverMid: "#7fa39a", silverDark: "#2c4a44", border: "#1d403a",
    gradientFrom: "#eef7f4", gradientMid: "#b7d3cc", gradientTo: "#7fa39a",
    marqueeBg: "#07201d", buttonHoverBg: "#b7d3cc",
  }),
];

const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
export const isHexColor = (v: unknown): v is string => typeof v === "string" && HEX.test(v.trim());

/** Merge untrusted CMS theme data over defaults, keeping only valid hex tokens. */
export function sanitizeTheme(input: unknown): ThemeColors {
  const out = { ...DEFAULT_THEME };
  if (input && typeof input === "object") {
    for (const { key } of THEME_TOKENS) {
      const v = (input as Record<string, unknown>)[key];
      if (isHexColor(v)) out[key] = v.trim();
    }
  }
  return out;
}

const cssVar = (key: ThemeKey) => `--byteon-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;

/** Inline style object for <html> — applied during SSR so there is no flash. */
export function themeStyle(theme: ThemeColors): React.CSSProperties {
  const style: Record<string, string> = {};
  for (const { key } of THEME_TOKENS) style[cssVar(key)] = theme[key];
  return style as React.CSSProperties;
}

/** Apply a theme to the live document (realtime updates + admin preview). */
export function applyTheme(theme: ThemeColors) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const { key } of THEME_TOKENS) root.style.setProperty(cssVar(key), theme[key]);
  window.dispatchEvent(new CustomEvent<ThemeColors>("byteon:theme", { detail: theme }));
}
