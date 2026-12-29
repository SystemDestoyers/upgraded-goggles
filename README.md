# BYTE ON — V3 Full-Stack Website

Modern bilingual (Arabic RTL / English) company website for **BYTE ON**, Jeddah,
Saudi Arabia — Madinah Road, Al Issa'i Center · www.byteon.sa ·
+966 503150506 · info@byteon.sa

> Code. Innovate. Transform. — We build smarter together.

**Branches:** `main` = V1 single-file site · `byteon-brand-v2` = V2 monochrome
design · **`byteon-v3-fullstack` = this version.** (The old V1 `index.html`
still exists on this branch because snapshot pushes cannot delete files;
it is unused by V3 and can be removed in the GitHub UI.)

## Architecture

```
┌────────────────────────────┐        ┌──────────────────────────────┐
│  frontend/  Next.js 15     │  REST  │  backend/  Laravel 12 (PHP)  │
│  · Public site /en /ar     │◄──────►│  · Sanctum admin auth        │
│  · Custom admin /admin     │  API   │  · CMS CRUD API              │
│  · Three.js 3D pixel cube  │        │  · Leads + media upload      │
│  · GSAP + Lenis motion     │◄─WS───►│  · Reverb websockets         │
└────────────────────────────┘ Reverb └──────────────────────────────┘
        ▲ realtime: admin edits broadcast ContentUpdated → public site
          refreshes in place. New leads broadcast LeadCreated → admin
          inbox updates instantly. Polling fallback if Reverb is off.
```

No Filament: the CMS dashboard is a custom Next.js admin (`/admin`) in the
same design system as the public site, talking to the Laravel API.

**Design:** the public frontend follows the V2 website (`byteon-brand-v2`
branch) — black pixel hero with terminal + ticker, paper manifesto and
statements, rounded ink marquee panel, silver facts panel, paper services,
grey capabilities panel, black Selected Work panel, paper process, black
stack panel, paper FAQ, "We build smarter together" poster, and black
contact with the Ahmed Elnakieb chrome-ring card.

## Structure

- `frontend/src/app/[locale]/` — public site (EN/AR, RTL), SEO metadata
- `frontend/src/app/admin/` — CMS dashboard + login (noindex, auth-guarded)
- `frontend/src/components/` — Header, PixelCube (Three.js), Marquee,
  ContactForm, AdminApp, RealtimeContent, SmoothScroll
- `frontend/src/lib/` — `api.ts` content layer, `admin.ts` CMS schema/client,
  `echo.ts` Reverb client, `seo.ts`, `i18n.ts`, `types.ts`
- `frontend/src/content/fallback.ts` — bundled content (mirrors CMS seeders)
  so the site renders with no backend running
- `backend/app/Http/Controllers/Api/` — Auth, Content, AdminCrud (generic
  CRUD registry), Lead, Media
- `backend/app/Events/` — `ContentUpdated`, `LeadCreated` (broadcast)
- `backend/app/Models/`, `database/migrations/`, `database/seeders/`

Content types: settings, pages, sections, services, projects (portfolio),
team, testimonials, FAQs, leads. Translatable fields are JSON columns
`{"en": "...", "ar": "..."}` — adding a language needs no migration.

## Local development

Backend (PHP 8.2+, Composer, MySQL or SQLite, Redis optional):

```bash
cd backend
composer install
cp .env.example .env && php artisan key:generate
php artisan reverb:install        # fills REVERB_* keys in .env
php artisan migrate --seed        # seeds real BYTE ON content
php artisan storage:link
php artisan serve                 # API on http://localhost:8000
php artisan reverb:start          # websockets on :8080 (2nd terminal)
php artisan queue:work            # lead emails (3rd terminal)
```

Seeded admin: `info@byteon.sa` / `password` — **change it immediately.**

Frontend (Node 20+):

```bash
cd frontend
cp .env.example .env.local        # set NEXT_PUBLIC_API_URL + NEXT_PUBLIC_REVERB_*
npm install
npm run dev                       # http://localhost:3000 → /en, /ar, /admin
npm run build                     # production build (verified)
```

Without `NEXT_PUBLIC_API_URL` the frontend uses bundled fallback content —
useful for design work; the admin needs the API.

## Theme colours (CMS-controlled)

Every colour on the site — backgrounds, text, inverse sections, silver
scale, accent dot, borders, buttons, marquee, chrome gradient, selection,
admin status colours, even the 3D cube — is a token controlled from the CMS:

1. Admin opens `/admin` → **Theme Colours**: preset palettes (BYTE ON
   Monochrome = V2 default, Silver Light, Graphite Gold, Deep Teal) plus a
   colour picker + hex input per token, with live preview.
2. Save writes the `theme` record in Laravel `settings` (validated: every
   value must be a hex colour) via the Sanctum API.
3. `GET /api/v1/content` serves `theme`; Next.js applies it as `--byteon-*`
   CSS variables on `<html>` during server render (no flash). Tailwind
   utilities map to those variables (`@theme inline` in `globals.css`), and
   no component hard-codes a colour.
4. The save broadcasts `ContentUpdated` **with the theme payload**, so open
   pages recolour realtime without reload. Without a backend, the bundled
   fallback theme (V2 palette, `frontend/src/lib/theme.ts`) is used.

**Add a colour token:** add it to `THEME_TOKENS` + `DEFAULT_THEME` in
`frontend/src/lib/theme.ts`, add the `--byteon-*` fallback + Tailwind mapping
in `frontend/src/app/globals.css`, seed it in `DatabaseSeeder`, then use the
utility/`var()` anywhere. The admin editor picks it up automatically.
**Add a preset:** one entry in `THEME_PRESETS` in `lib/theme.ts`.

## Realtime flow

1. Admin saves in `/admin` → `PUT /api/v1/admin/{type}/{id}` (Sanctum).
2. Laravel busts the content cache and broadcasts `ContentUpdated`
   on the public `content` channel via Reverb.
3. Public site (Echo client) receives it and `router.refresh()`es —
   new content appears with no reload, scroll preserved.
4. Visitor submits the brief → lead saved, `LeadCreated` broadcast on
   private `admin.leads`, admin inbox updates + notification email queued.
5. If Reverb env vars are empty, both sides fall back to 30s polling.

Production realtime needs: `php artisan reverb:start` running (Supervisor),
a queue worker, and TLS termination for `wss://` (set `REVERB_SCHEME=https`,
`NEXT_PUBLIC_REVERB_SCHEME=https`, host = your API domain).

## SEO & GEO

- Per-locale metadata, canonical + `hreflang` (en/ar/x-default), Open Graph,
  Twitter cards, `robots.txt`, `sitemap.xml` with language alternates
- JSON-LD: ProfessionalService (Jeddah address, phone, email, offers),
  FAQPage, ItemList of portfolio projects
- GEO (AI answer engines): `frontend/public/llms.txt` + `ai.txt`, semantic
  HTML, descriptive headings/aria, server-rendered content (SSG + ISR)
- Fast by default: static generation, hourly ISR, lazy 3D, reduced-motion
  support, no layout shift from the cube (fixed-height stage)

## Extending it

- **New content type:** migration + model → one line in
  `AdminCrudController::$types` → one entry in `frontend/src/lib/admin.ts`
  `CONTENT_TYPES` → render it in a section component. Done.
- **New section:** add a component in `frontend/src/components/`, drop it in
  `app/[locale]/page.tsx`, add copy to `messages/en.json` + `ar.json`
  (or manage it as a CMS `sections` record).
- **New language:** add locale to `lib/i18n.ts`, a `messages/{code}.json`,
  and fill the new key in translatable JSON fields via the admin.
- **Blog/news:** reuse the generic CRUD pattern (`posts` type) + a
  `/[locale]/blog/[slug]` route with `generateStaticParams` from the API.

## Deployment sketch

- Frontend: Node host or Vercel-style platform; env `NEXT_PUBLIC_API_URL`,
  `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_REVERB_*`.
- Backend: PHP 8.2+ host (e.g. byteon.cloud) with MySQL + Redis;
  `composer install --no-dev`, `php artisan migrate --seed`,
  `php artisan config:cache route:cache`, Supervisor for
  `reverb:start` + `queue:work`, cron for `schedule:run`.
- Point `www.byteon.sa` at the frontend, `api.byteon.sa` at Laravel.

## Honest limits

- Frontend production build is verified (`npm run build`).
- Backend PHP was authored by hand without a PHP runtime in the build
  environment — run `composer install && php artisan migrate --seed` and
  fix any environment-specific issues on first deploy.
- Testimonials are seeded empty on purpose; add real ones in the admin.
