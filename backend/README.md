# BYTE ON Backend — Laravel API + Realtime

PHP 8.2 / Laravel 12 API. No Filament — the CMS dashboard is the custom
Next.js admin in `../frontend` (`/admin`).

- Auth: Laravel Sanctum bearer tokens, admin-only (`is_admin`)
- CRUD: generic registry in `app/Http/Controllers/Api/AdminCrudController.php`
- Realtime: Laravel Reverb; events `ContentUpdated` (public `content`
  channel) and `LeadCreated` (private `admin.leads`)
- Setup: see root README. Seeded admin `info@byteon.sa` / `password`
  (change immediately).
