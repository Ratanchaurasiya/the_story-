# The Stories Website (Static Site)

Static website for **The Stories** (*26 Families · 26 Stories*) in Naranpura, Ahmedabad, generated with Node.js into `dist/`.

## Structure

```
build.js                 Entry point: renders pages, bundles CSS/JS, writes dist/
serve.js                 Local preview server (same redirects/headers as production)
deploy/                  .htaccess (Apache/cPanel/Hostinger) and nginx-static.conf
src/
├── data/
│   ├── site.js          Settings: URLs, phone, RERA, leads API, GTM, SEO defaults
│   └── content.js       Brochure content: highlights, specs, amenities, gallery, nearby…
├── templates/
│   ├── layout.js        <head>, header, footer, dialogs, structured data
│   ├── components.js    Reusable blocks: banner, CTA band, section head, cards, forms…
│   ├── icons.js         Inline SVG icon set
│   ├── image.js         Responsive <picture> (800w / 1200w / full WebP + JPEG)
│   └── utils.js         HTML escaping and small helpers
├── pages/               One module per page (home, project, floor-plans, …, legal, not-found)
├── css/                 base → components → layout → pages (bundled in that order)
├── js/main.js           Menu, scroll reveal, gallery filter, lightbox, lead forms
├── assets/
│   ├── images/          Renders, floor plans, maps, logo, Open Graph image
│   ├── icons/           Favicon and app icons
│   └── fonts/           Playfair Display + Jost (self-hosted variable WOFF2)
└── site.webmanifest
dist/                    Build output: upload this folder to your web host
```

- **Edit content** in `src/data/`; **edit markup** in `src/pages/` or `src/templates/components.js`.
- **Design tokens** (colours, type scale, spacing, radii, shadows) live at the top of `src/css/base.css`. Dark sections use the `.theme-dark` class, which swaps the text/heading/accent tokens.
- **Typography:** Playfair Display (headings) and Jost (body/UI), weights 400/500/600/700, `font-display: swap`, preloaded.
- **Images:** add a render as `name.jpg` plus `name.webp`, `name-1200.webp` and `name-800.webp` in `src/assets/images/`, then use `pic('name', alt, sizes)`.
- CSS and JS URLs carry a content hash (`style.min.css?v=…`), so the 30-day browser cache refreshes on every deploy.

## Commands

Requires Node.js 20+:

- `npm install` — Install `csso` and `terser` for CSS/JS minification
- `npm run build` — Rebuild `dist/` (11 HTML pages, `sitemap.xml`, `robots.txt`, `.htaccess`, assets)
- `npm run preview` — Preview `dist/` locally at `http://localhost:8080`
- `npm start` — Build and preview

## Design update (December 2026)

- `build.js` holds the page templates and content that produce `dist/`, with `src/css/style.css` and `src/js/main.js`. Edit these three files to change the live site; `src/pages/`, `src/templates/` and `src/data/` are not used by the build.
- Jost is used for all text. Colours are set in `:root` at the top of `src/css/style.css`.
- Floor-plan tabs and room highlights come from `PLANS` in `build.js`. If a plan image is replaced, measure its room boxes again.
- `deploy/.htaccess` was not in the project files at this update. On Apache or Hostinger, keep the `.htaccess` that is already on the server, or put it back in `deploy/` before building.
