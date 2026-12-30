# THE STORIES | NARANPURA — Ahmedabad

> **3 BHK Palatial Living & 4 BHK Duplex Penthouses** · Project by **Urban Edge Buildcon**
> Development Partners: **Nirvanaa Corp**, **Monarch · Creating Aspirations**, **Advaitya Group** · Endorsed by **Urvashi Rautela**
> 26 exclusive units · only 2 units each floor · personal lift with personal foyer · lifetime free electricity · Gujarat RERA: `RAA17503`

- **Call / WhatsApp:** `9898 5 5454 2`
- **Site Address:** Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar Sports Complex, Naranpura, Ahmedabad, Gujarat 380063
- **Google Map:** <https://maps.app.goo.gl/4PN6wxghWXnwdVi28>

## Tech stack

Next.js 16 (App Router, static export to `out/`) · React 19 · Tailwind CSS 4 · Framer Motion · Lenis · Smooothy · three.js (lazy) · oxlint.
Every route is pre-rendered to static HTML at build time (`output: 'export'`).

## Quick start

```bash
npm ci --include=dev
npm run dev       # http://localhost:3000
npm run lint
npm run build     # outputs static export to out/
npm run start
```

Optional build settings live in [`.env.example`](.env.example) (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_LEAD_ENDPOINT`, `NEXT_PUBLIC_LEAD_ACCESS_KEY`).
Deployment reference: [`docs/deployment.md`](docs/deployment.md).

## Project structure

```text
src/
  app/                    Next.js App Router pages, layout.jsx, not-found.jsx
  views/                  Route view components (home, about, floor plans, amenities, ...)
  config/                 Route metadata, icons, SEO builders, site config
  data/stories.data.js    All brochure content (specs, floor plans, highlights, media)
  components/
    brand/                THE STORIES wordmark, three-bar motif, signature
    home/                 7-stage scroll hero, manifesto, paint-the-room, rooms, sliders, credits
    layout/               Navbar, footer (with RERA QR), floating WhatsApp, mobile action bar
    modals/               Brochure enquiry modal (gates PDF download until form submission)
    providers/            ClientShell (navbar, footer, modals, toasts, smooth scroll)
    sections/             Page sections (floor plans, gallery, site visit form, location, FAQs)
    media/                Google Map / Brochure Map card, 3D Earth Globe
    ui/                   Reusable UI primitives (page header, motion, counters, toast)
  services/               Local enquiry storage + optional lead forwarding
  styles/                 Global design tokens, shell, and home styles
  utils/                  Asset URLs, validation, media protection
public/                   Brochure PDF, WebP renders & plans, favicons, robots.txt, sitemap.xml
deploy/nginx/             Production Nginx config
```

## Enquiries

Brochure downloads and site-visit forms validate input, store a copy in the visitor's browser (viewable at `/logs` on that device), trigger the official brochure PDF download upon submission, and offer one-tap WhatsApp confirmation (`9898 5 5454 2`). To also forward enquiries to an inbox or CRM, set `NEXT_PUBLIC_LEAD_ENDPOINT` in `.env` before building.
