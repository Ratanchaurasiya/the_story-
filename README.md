# ARTEFINO | THALTEJ — Ahmedabad

> **Premium 4 BHK Pure Residential Community** by SHELADIA | PUSHP
> 43,200 Sq. Ft. podium · 40+ club-class amenities · only 165 residences · just 2 homes per floor

- **Call / WhatsApp:** `+91 63582 26905`
- **Email:** `info@artefino.xyz`
- **Google Map:** <https://maps.app.goo.gl/FMYxy6SSgab3Qa979>
- **Location Video:** <https://youtu.be/WS9Aj7ZNOD8>

## Tech stack

React 19 · React Router 7 · Vite 8 (Rolldown) · Tailwind CSS 4 · Framer Motion · Lenis · Smooothy · hls.js (lazy) · three.js (lazy).
Every route is pre-rendered to static HTML at build time and hydrated in the browser.

## Quick start

```bash
npm ci --include=dev
npm run dev       # http://localhost:5173
npm run lint
npm run build     # outputs dist/
npm run preview
```

Optional build settings live in [`.env.example`](.env.example) (site URL, enquiry forwarding endpoint).
Deployment for Nginx, Apache/Hostinger and Vercel: [`docs/deployment.md`](docs/deployment.md).

## Project structure

```
src/
  app.jsx                 App shell (layout, router, global modals, toasts)
  main.jsx                Browser entry (hydrates pre-rendered HTML)
  entry-prerender.jsx     SSR entry used by scripts/prerender.mjs
  config/                 Route titles/descriptions, site config
  data/artefino.data.js   All project content (copy, specs, plans, media paths)
  pages/                  One component per route
  components/
    brand/                Wordmark, brush stroke and signature (SVG)
    home/                 Home page story (tower ascent, paint-the-room, rooms, sliders)
    layout/               Navbar, footer, floating WhatsApp, mobile action bar
    sections/             Page sections (floor plans, gallery, site visit form, ...)
    media/                Video player (HLS), video lightbox, map card, 3D globe
    modals/               Brochure enquiry dialog
    ui/                   Reusable UI primitives (page header, motion, counters, toast)
  hooks/                  Document meta, in-view video, shared modal behaviour
  services/               Local enquiry storage + optional lead forwarding
  utils/                  Asset URLs, validation, media protection
public/                   Images, films (MP4 + HLS), brochure, .htaccess
scripts/prerender.mjs     Pre-renders every route, writes sitemap.xml + robots.txt
deploy/nginx/             Production Nginx config
```

## Enquiries

Site-visit and brochure forms validate input, store a copy in the visitor's browser (viewable at
`/logs` on that device) and offer one-tap WhatsApp confirmation to the sales desk. To also receive
every enquiry by email/CRM, set `VITE_LEAD_ENDPOINT` before building (see `.env.example`).
