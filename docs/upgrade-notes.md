# Website upgrade — December 2026

All changes were made in the source (`src/`, `public/`, `scripts/`) and `dist/` was rebuilt from it.
A copy of the original source/config is in `Evok-backup/evok-original-source.zip`.

## Bugs fixed
- Pre-rendered HTML was thrown away and re-rendered on load (visible flash, hero film restarted). Pages now hydrate; if a host serves the wrong page's HTML, the app safely re-renders the right route.
- Every heading was split into one span per character by the "typewriter" effect: line breaks were lost, text was hidden from screen readers/search engines until animated. Headings now keep their markup and use a single soft reveal.
- Floor-plan zoom used CSS scale, so the left/top of the drawing could not be scrolled into view at 200–300%. Zoom is now width-based, fully scrollable, with +/- keys.
- Opening a film in fullscreen left the inline copy playing (two audio tracks). Inline player now stops.
- Toast timer restarted on every app re-render; brochure dialog cleared its own errors on unrelated re-renders. Callbacks are now stable.
- Animated counter re-created its observer on every frame; now runs once and respects reduced motion.
- Route changes smooth-scrolled from the bottom of the previous page; now jump to top instantly.
- Gallery/map/floor-plan filters misused ARIA tab roles with no tab panels; now toggle buttons with `aria-pressed`.
- Sitemap and robots.txt used relative URLs (invalid). Now generated at build time with absolute URLs; /logs excluded and noindexed.
- Unknown URLs on Vercel served the home page with status 200. Now the branded 404 page with a real 404.
- `npm run lint` scanned node_modules (thousands of three.js warnings). Lint now covers project code only: 0 warnings.

## Performance
- hls.js (180 KB gzip) is no longer downloaded on every page; it loads only when a film plays (Safari/iOS use native HLS).
- Hero background film re-encoded 9.7 MB → 3.3 MB (visually identical), attached after first paint, skipped on Data Saver / reduced motion. Hero poster is preloaded on the home page.
- Sample-house MP4s remuxed with fast-start for quicker playback start.
- Removed 38 MB of unused media from another project (`keshvam-evoq-*.mp4`) and duplicate HLS playlists.
- Google Map iframe now lazy-loads.

## UX / UI
- Navigation: Floor Plans and Sample House were not reachable from the header at all. Added a "Project" menu (Overview, Highlights, Floor Plans, Sample House); mobile drawer lists every page.
- Mobile drawer and all dialogs (brochure, gallery viewer, film viewer, plan zoom) share one behaviour: focus moves in and is trapped, Escape closes, focus returns, page scroll locks without layout jump. Gallery viewer supports swipe.
- Unified the leftover navy/blue colours (forms, success panel, scrollbars, overlays) into the warm Artefino palette.
- Site-visit form: clearer "Request received — confirm on WhatsApp" flow instead of implying a confirmed booking.

## Accessibility
- Skip-to-content link, visible gold focus ring on every control, labelled players and dialogs.
- Muted text darkened to meet WCAG AA contrast; footer legal/RERA text contrast fixed.
- Form errors linked to fields (`aria-invalid`, `aria-describedby`, `role="alert"`), autocomplete and numeric keypad on mobile number.
- Text is selectable/copyable again (phone, address, RERA). Image/film save protection kept (right-click and drag on media only).

## SEO & deployment
- Canonical URL and `og:url` per page, absolute OG/Twitter image URLs, `en-IN` language.
- New `deploy/nginx/artefino.conf` (HTTPS, www→apex, clean URLs, real 404, caching), `public/.htaccess` for Hostinger/Apache, updated `vercel.json` with cache/security headers. Removed the leftover "Keshvam Evoq" config and docs.
- Clean file names: `brochure/artefino-thaltej-brochure.pdf`, `videos/furnished-sample-house-N.ts`, `videos/naked-sample-house-N.ts`.

## Needs your input
- **Enquiries are not sent anywhere yet.** Forms save to the visitor's own browser and offer WhatsApp. To receive every lead by email/CRM without a backend, create a free Formspree/Web3Forms form and set `VITE_LEAD_ENDPOINT` (see `.env.example`), then rebuild.
- Site URL is assumed to be `https://artefino.xyz` (from the email domain and old Nginx config). Change `VITE_SITE_URL` if different.

## 3D redesign (15 Dec 2026, replaced by the brand redesign below)

- Dark obsidian + gold theme (tokens in `src/styles/global.css`: `.af-glass`, `.af-orb`, `.af-grid-floor`, `.af-grain`, gold gradient `h1 em` / `h2 em`).
- Home hero: lazy-loaded three.js scene of the nine towers (`src/components/media/hero-scene-3d.jsx`). It pauses off-screen and in hidden tabs and draws a still frame for reduced-motion users.
- Page headers: 3D tilted image stacks per route (`HEADER_VISUALS` in `page-header.jsx`).
- Cards: pointer tilt with glare (`MotionCard` `tilt` prop), depth scroll reveals, blur page transitions.
- Floating glass navbar and translucent mobile drawer.
- Preview-only switches stay off in production: `VITE_HASH_ROUTER=1` (HashRouter, relative base, MP4 without HLS) is only for standalone previews.
- Tested: lint clean; 16 routes at desktop, tablet and mobile with no JS errors, no hydration errors and no horizontal overflow; navigation, plan zoom, gallery lightbox, mobile menu and form flows pass.

## Brand redesign (23 Dec 2026)

- Palette: cream `#FAF2E9`, ink `#0E1C21`, bronze `#755D41`, sage `#A7A89E`. Tokens live in `src/styles/global.css`; add `theme-ink` to any section to flip it to the dark set. Vermilion `#EB5D33` is reserved for the brush mark.
- Type: Jost, self-hosted (`@fontsource-variable/jost`). Google Fonts is no longer requested.
- Home (`src/components/home/`): scroll ascent up the tower, brush manifesto, paint-the-bare-room canvas, room list, moving numbers, amenities slider.
- Smooth scroll: Lenis (`src/components/routing/smooth-scroll.jsx`). Dialogs pause it through `use-modal-behavior.js`.
- Reduced motion: the ascent becomes a plain sequence of photos and the slider scrolls natively.
- three.js is now used only by the 3D Globe tab on the map card.
