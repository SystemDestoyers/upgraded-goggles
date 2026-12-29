# BYTE ON Frontend — Next.js + 3D + Custom Admin

Next.js 15 App Router, TypeScript, Tailwind CSS 4, Three.js pixel cube,
GSAP ScrollTrigger + Lenis, laravel-echo/pusher-js for Reverb realtime.

- `/en`, `/ar` public site (RTL Arabic), `/admin` CMS dashboard
- Content: Laravel API via `NEXT_PUBLIC_API_URL`, bundled fallback otherwise
- Realtime: `NEXT_PUBLIC_REVERB_*`; polling fallback when unset
- `npm install && npm run dev` · `npm run build` (verified)
