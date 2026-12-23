#!/usr/bin/env node
'use strict';
/**
 * The Stories static site generator (Node.js).
 *
 *   npm run build     ->  dist/  (upload this folder to any web host)
 *
 * Reads the official brochure data and page templates below, the stylesheet and script in src/,
 * and the images in src/assets/. Writes every HTML page, sitemap.xml, robots.txt and
 * .htaccess into dist/, copies the assets, and minifies the CSS and JS.
 */
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

/** Load key=value pairs from .env without overriding existing process.env values. */
function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const rawLine of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}
loadEnv(path.join(__dirname, '.env'));

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'dist');
const A = path.join(SRC, 'assets', 'images');

// ---------- site settings ----------
const SITE = (process.env.SITE_URL || 'https://thestories.propkingrealty.co.in').replace(/\/+$/, '');
const LEADS_API = (process.env.LEADS_API || 'https://api.propkingrealty.co.in').replace(/\/+$/, '');
const PROJECT_KEY = process.env.PROJECT_KEY || 'the-stories-naranpura';
const GTM_ID = process.env.GTM_ID || '';
const GSC_VERIFY = process.env.GSC_VERIFY || '';

const PHONE = process.env.PHONE || '+91 9898 5 5454 2';
const TEL = 'tel:' + PHONE.replace(/[^+\d]/g, '');
const EMAIL = process.env.EMAIL || 'naranpuraofficial@gmail.com';
const MAILTO = 'mailto:' + EMAIL;
const WA_NUM = process.env.WHATSAPP_NUMBER || PHONE.replace(/\D/g, '');
const WA_MSG = process.env.WHATSAPP_MESSAGE || "Hi, I'm interested in The Stories, Naranpura (3 BHK & 4 BHK Duplex).";
const WA = 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(WA_MSG);
const ADDRESS = process.env.ADDRESS || 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar (Naranpura) Sports Complex, Naranpura, Ahmedabad, Gujarat 380063';
const RERA = process.env.RERA || 'RAA17503';
const DEVELOPER = process.env.DEVELOPER || 'Urban Edge Buildcon';
const MAPS = process.env.MAPS_URL || 'https://maps.app.goo.gl/Kha4R12j9wo4GKWB8';
const MAPS_EMBED = process.env.MAPS_EMBED_URL || 'https://www.google.com/maps?q=Shree%20Natvar%20Pushti%20Sadan%20Haveli%2C%20Naranpura%2C%20Ahmedabad%2C%20Gujarat%20380063&t=&z=16&ie=UTF8&iwloc=&output=embed';
const googleMapEmbed = (cls = 'map') => `<figure class="${cls}"><iframe class="map-embed" src="${MAPS_EMBED}" title="Google Maps location of The Stories, Naranpura, Ahmedabad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></figure>`;
const BROCHURE = process.env.BROCHURE_URL || 'https://rebrand.ly/le9fszl';
const PROJECT_VIDEO = process.env.PROJECT_VIDEO_URL || 'https://drive.google.com/file/d/1y-WeSeRMh9ji-Zfjee6DMVnC9l7hmI9T/view';
const SAMPLE_VIDEO = process.env.SAMPLE_VIDEO_URL || 'https://drive.google.com/file/d/1pF7k42j4mvSRER371S5Hu1KOAbdQAlSe/view';

// Social sharing (Open Graph & Twitter/X)
const OG_IMG = SITE + '/assets/images/the-stories-og.jpg';
const OG_ALT = 'The Stories – 26 Exclusive 3 BHK & 4 BHK Duplex Residences in Naranpura, Ahmedabad';
const HOME_OG = [
  'The Stories – 3 BHK Palatial Living & 4 BHK Duplex in Naranpura, Ahmedabad',
  '26 Families – 26 Stories. Pure residential living with only 2 units per floor, personal lift access, 2 allotted car parkings, 3 master bedrooms & separate kitchen concept near Naranpura Sports Complex.',
  '26 exclusive 3 BHK & 4 BHK Duplex residences near Naranpura Sports Complex, Ahmedabad. Personal lift, 2 car parkings & pure residential living.',
];

/** HTML-escape text and attribute values. */
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
const pad2 = (n) => String(n).padStart(2, '0');
const join = (arr, fn) => arr.map(fn).join('');

// ---------- data (from official brochure & project brief) ----------
const HIGHLIGHTS = [
  ['Pure Residence', 'A 100% pure residential project crafted exclusively for 26 discerning families.', 'home'],
  ['Only 2 Units Per Floor', 'Maximum privacy, natural light, and cross-ventilation with just two residences per floor.', 'grid'],
  ['Personal Lift Access', 'Private lift opening directly into your personal foyer for effortless everyday living.', 'building'],
  ['2 Allotted Car Parkings', 'Dedicated two-car parking allotted for every family with smooth cellar and ground access.', 'card'],
  ['3 Master Bedrooms', 'Generously proportioned master bedrooms with standing balconies and walk-in wardrobe space.', 'users'],
  ['Separate Kitchen Concept', 'Thoughtful L-shape kitchen with dedicated wash yard, dining space, and pooja niche.', 'leaf'],
  ['Lifetime Free Electricity', 'Sustainable residential planning featuring lifetime free electricity as highlighted in the brochure.', 'bolt'],
  ['Temples & Derasars Nearby', 'Beside Shree Natvar Pushti Sadan Haveli and close to Jain Derasars & Krishna Temples.', 'temple'],
];

const VALUE = [
  ['26 Families – 26 Stories', ['Low-density living with only 26 exclusive residences.', 'A warm, like-minded neighbourhood in prime Naranpura.'], 'users'],
  ['Prime Naranpura Address', ['Near Veer Savarkar (Naranpura) Sports Complex.', 'Seamless access to 132 Ft Ring Road & S.G. Highway.'], 'pin'],
  ['Architectural Craftsmanship', ['Full-height glass windows and wide airy balconies.', 'Developed by Urban Edge Buildcon (RERA: RAA17503).'], 'shield'],
  ['Limited Inventory', ['Premium residences like this are rare in Naranpura.', 'Early buyers get the best floor and unit choices.'], 'chart'],
];

const SPECS = [
  ['Flooring & Walls', 'grid', [
    'Vitrified tiles in drawing room, dining, kitchen, and all bedrooms',
    'Internal walls finished with putty over mala plaster',
    'External walls finished with double-coat sand-face plaster / texture',
  ]],
  ['Kitchen & Doors', 'home', [
    'Granite-finished platform with SS sink and designer glazed tiles dado up to beam bottom & below platform',
    'Electric points for microwave oven and water purifier',
    'Decorative main entrance door; granite-framed internal doors with enamel-painted flush shutters',
    'Anodized / powder-coated aluminium sliding windows with full glazing',
  ]],
  ['Plumbing, Electrical & Toilets', 'bolt', [
    'Concealed plumbing with standard pipe fittings & premium CP fittings',
    'Common underground water tank & block-wise overhead water tank',
    'Single-phase copper flexible wiring, branded modular switches & centralized MCB distribution board',
    'Toilets with tiles up to lintel level, colour-coordinated sanitary ware & shower',
  ]],
];

const NEARBY = [
  ['Temples & Jain Derasars', 'temple', [
    ['Beside Project', 'Shree Natvar Pushti Sadan Haveli'],
    ['Nearby', 'Shree Shahastraphana Parashwanath Jain Derasar, Simandhar Jain Derasar, Nilkanth Mahadev Temple, Panchdev Mandir'],
  ]],
  ['Sports & Recreation', 'tree', [
    ['Sports Complex', 'Veer Savarkar (Naranpura) Sports Complex'],
    ['Gardens', 'Pragati Nagar Garden & nearby green spaces'],
  ]],
  ['Schools & Education', 'school', [
    ['Nearby Schools', 'Tripada International School, M.B. Patel Gyanjyot High School, Gyanda Girls School'],
  ]],
  ['Connectivity & Roads', 'route', [
    ['Major Roads', '132 Feet Ring Road, Gaurav Path, Pragati Nagar Road, K.K. Nagar Road'],
    ['Transit', 'Chanakyapuri Flyover & S.G. Highway'],
  ]],
  ['Banks & Daily Essentials', 'bag', [
    ['Banking & Post', 'State Bank of India, The Ahmedabad District Co-operative Bank, Abhyudaya Co-op Bank, Dena Bank, IDBI Bank ATM, Ghatlodia Post Office'],
  ]],
];

// Icons for HIGHLIGHTS, in the same order
const HIGHLIGHT_ICONS = ['home', 'grid', 'lift', 'car', 'bed', 'pot', 'bolt', 'temple'];

const PROXIMITY = [
  ['Shree Natvar Pushti Sadan Haveli', 'Beside'],
  ['Veer Savarkar (Naranpura) Sports Complex', 'Walkable'],
  ['5 Temples & Jain Derasars', 'In the vicinity'],
  ['132 Ft Ring Road & Gaurav Path', 'Minutes away'],
  ['Tripada & Gyanjyot Schools', 'Nearby'],
  ['Chanakyapuri Flyover & S.G. Highway', 'Quick access'],
];

/**
 * Floor-plan tabs. `view` is the visible part of the 1600 px wide plan image (x, y, width, height).
 * Each room is [name, size, box]; `box` uses the same image pixels and is highlighted on the plan.
 * If a plan image is replaced, its `view` and boxes must be measured again.
 */
const PLANS = [
  {
    id: 'typical', tab: 'Typical floor', img: 'the-stories-typical-floor-plan', view: [180, 100, 1240, 520],
    title: '2 exclusive units per floor', text: '',
    rooms: [
      ['Personal lift & foyer', '11′-0″ × 10′-0″ personal foyer per unit with dedicated lift access'],
      ['3 BHK palatial units', 'Block A (101–501, 102–702) & Block B (101–701, 102–502)'],
      ['3 master bedrooms', 'Every bedroom paired with attached toilet & standing balcony'],
      ['Separate kitchen concept', '10′-0″ × 13′-0″ L-shape kitchen with 6′-6″ × 7′-5″ wash yard'],
    ],
  },
  {
    id: 'u1', tab: '3 BHK, plan 1', img: 'the-stories-3bhk-unit-plans', view: [165, 222, 500, 466],
    title: '3 BHK palatial living, unit plan 1',
    text: 'Thoughtfully zoned into private and social spaces.',
    rooms: [
      ['Drawing room', '11′-0″ × 18′-0″', [453, 412, 128, 203]],
      ['Balcony', '11′-0″ × 5′-0″', [453, 615, 128, 57]],
      ['Dining', '7′-3″ × 14′-3″', [338, 412, 115, 103]],
      ['Kitchen', '10′-0″ × 13′-0″', [448, 264, 120, 147]],
      ['Wash yard', '6′-6″ × 7′-5″', [567, 239, 78, 82]],
      ['Pooja', '1′-3″ × 5′-0″', [321, 413, 26, 57]],
      ['Bedroom 1', '10′-0″ × 11′-0″', [337, 517, 115, 125]],
      ['Bedroom 2', '11′-0″ × 15′-0″', [208, 473, 129, 168]],
      ['Bedroom 3', '11′-0″ × 13′-0″', [268, 264, 129, 148]],
      ['Personal lift', 'Opens to your foyer', [566, 322, 82, 80]],
    ],
  },
  {
    id: 'u2', tab: '3 BHK, plan 2', img: 'the-stories-3bhk-unit-plans', view: [945, 222, 500, 466],
    title: '3 BHK palatial living, unit plan 2',
    text: 'The mirrored layout, zoned into private and social spaces.',
    rooms: [
      ['Drawing room', '11′-0″ × 18′-0″', [1028, 412, 128, 203]],
      ['Balcony', '11′-0″ × 5′-0″', [1028, 615, 128, 57]],
      ['Dining', '7′-3″ × 14′-3″', [1156, 412, 115, 103]],
      ['Kitchen', '10′-0″ × 13′-0″', [1041, 264, 120, 147]],
      ['Wash yard', '6′-6″ × 7′-5″', [964, 239, 78, 82]],
      ['Pooja', '1′-3″ × 5′-0″', [1262, 413, 26, 57]],
      ['Bedroom 1', '10′-0″ × 11′-0″', [1157, 517, 115, 125]],
      ['Bedroom 2', '11′-0″ × 15′-0″', [1272, 473, 129, 168]],
      ['Bedroom 3', '11′-0″ × 13′-0″', [1212, 264, 129, 148]],
      ['Personal lift', 'Opens to your foyer', [961, 322, 82, 80]],
    ],
  },
  {
    id: 'lower', tab: 'Penthouse, lower', img: 'the-stories-4bhk-duplex-plans', view: [165, 222, 500, 466], whole: 'the-stories-penthouse-lower-plan',
    title: '4 BHK duplex penthouse, lower level',
    text: 'Two levels of elevated living. The lower level holds the social rooms and 2 master bedrooms.',
    rooms: [
      ['Drawing room', '11′-0″ × 18′-0″', [411, 472, 169, 198]],
      ['Kitchen–dining', '16′-0″ × 13′-1″', [396, 264, 170, 207]],
      ['Pooja', '', [538, 412, 42, 58]],
      ['Wash yard', '6′-6″ × 7′-5″', [566, 239, 78, 82]],
      ['Bedroom 1', '11′-0″ × 15′-0″', [206, 473, 129, 168]],
      ['Bedroom 2', '11′-0″ × 13′-0″', [266, 264, 129, 148]],
      ['Personal lift', 'Opens to your foyer', [566, 322, 80, 80]],
    ],
  },
  {
    id: 'upper', tab: 'Penthouse, upper', img: 'the-stories-4bhk-duplex-plans', view: [940, 222, 500, 466], whole: 'the-stories-penthouse-upper-plan',
    title: '4 BHK duplex penthouse, upper level',
    text: 'The upper level adds a lounge, an open terrace and the master suite.',
    rooms: [
      ['Lounge', '21′-4″ × 12′-0″', [1111, 412, 243, 138]],
      ['Open terrace', '14′-6″ × 10′-5″', [1187, 551, 168, 119]],
      ['Bedroom 3', '11′-0″ × 14′-0″', [980, 458, 130, 162]],
      ['Master suite, bedroom 4', '20′-0″ × 13′-0″', [1110, 264, 228, 146]],
      ['Balcony 1', '11′-0″ × 4′-0″', [980, 620, 130, 47]],
      ['Balcony 2', '6′-6″ × 7′-5″', [1340, 239, 78, 82]],
    ],
  },
  {
    id: 'ground', tab: 'Ground floor', img: 'the-stories-ground-floor-plan', view: [170, 130, 1260, 520],
    title: 'Arrival, parking & club amenities',
    text: 'Set on a 12.0 m wide T.R.P Road with dedicated cellar ramp access, Block A & B foyers and 2 allotted car parkings per residence.',
    rooms: [
      ['Indoor games', '32′-0″ × 24′-8″', [597, 183, 205, 126]],
      ['Fitness gym', '32′-0″ × 24′-8″', [802, 183, 205, 126]],
      ['Allotted parking', '2 per residence'],
    ],
  },
];

const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  home: '<path d="M3 11 12 3l9 8M5 10v10h14V10"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  lift: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M8 10v4M16 10v4"/>',
  car: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v3M18 16v3"/>',
  bed: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3H9v6M6 11.5h.01"/>',
  pot: '<path d="M5 9h14v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM3 9h18M9 5h6"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  temple: '<path d="M12 2v3M8 9l4-4 4 4M6 21V12l6-3 6 3v9M3 21h18M10 21v-5h4v5"/>',
};
const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/** Brochure button: opens the lead form first (js/main.js), then opens the official brochure. */
const bro = (label, cls) =>
  `<button type="button" class="${cls}" data-brochure="view" data-file="${e(BROCHURE)}" data-name="The-Stories-Brochure.pdf">${label}</button>`;

/** Form field with its label and, when it is validated, a place for the error message. */
const field = (id, label, control, validated = true) =>
  `<div class="field"><label for="${id}">${label}</label>${control}${validated ? `<small class="err-msg" id="${id}-err"></small>` : ''}</div>`;

// ---------- images ----------
/** Width and height of a JPEG, read from its SOF marker (no image library needed). */
function jpegSize(file) {
  const b = fs.readFileSync(file);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error('No JPEG size in ' + file);
}
const _sz = {};
const size = (name) => (_sz[name] ||= jpegSize(path.join(A, name)));
const has = (name) => fs.existsSync(path.join(A, name));

/** <picture> with 800w / 1200w / full WebP and a JPEG fallback. */
function pic(base, alt, sizes = '100vw', lazy = true, cls = '') {
  const [w, h] = size(base + '.jpg');
  const full = has(base + '.webp') ? `assets/images/${base}.webp` : `assets/images/${base}.jpg`;
  const parts = [];
  if (has(base + '-800.webp')) parts.push(`assets/images/${base}-800.webp 800w`);
  if (has(base + '-1200.webp')) parts.push(`assets/images/${base}-1200.webp 1200w`);
  parts.push(`${full} ${w}w`);
  const l = lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"';
  const c = cls ? ` class="${cls}"` : '';
  return `<picture><source type="image/webp" srcset="${parts.join(', ')}" sizes="${sizes}">` +
    `<img src="assets/images/${base}.jpg" width="${w}" height="${h}" alt="${e(alt)}"${l}${c}></picture>`;
}

const NAV = [
  ['index.html', 'Home'],
  ['project.html', 'Project'],
  ['floor-plans.html', 'Floor Plans'],
  ['amenities.html', 'Amenities'],
  ['location.html', 'Location'],
  ['gallery.html', 'Gallery'],
  ['contact.html', 'Contact'],
];

// ---------- shared layout ----------
/** Set by minify(): changes with the CSS and JS, so browsers do not keep an old copy after a deploy. */
let assetVersion = '';
function head(page, title, desc, preload = '', robots = 'index, follow, max-image-preview:large') {
  const canon = SITE + '/' + (page === 'index.html' ? '' : page);
  const canonTag = robots.includes('noindex') ? '' : `<link rel="canonical" href="${canon}">\n`;
  const [ogT, ogD, twD] = page === 'index.html' ? HOME_OG : [title, desc, desc];
  const gtm = GTM_ID ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');</script>\n` : '';
  const verify = GSC_VERIFY ? `<meta name="google-site-verification" content="${GSC_VERIFY}">\n` : '';
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="robots" content="${robots}">
${verify}${gtm}<meta name="description" content="${e(desc)}">
<meta name="theme-color" content="#0c4a2e">
${canonTag}<meta property="og:type" content="website">
<meta property="og:locale" content="en_IN">
<meta property="og:site_name" content="The Stories">
<meta property="og:title" content="${e(ogT)}">
<meta property="og:description" content="${e(ogD)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${OG_IMG}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${e(OG_ALT)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${e(ogT)}">
<meta name="twitter:description" content="${e(twD)}">
<meta name="twitter:image" content="${OG_IMG}">
<meta name="twitter:image:alt" content="${e(OG_ALT)}">
<link rel="icon" type="image/png" sizes="48x48" href="assets/icons/favicon.png">
<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="preload" href="assets/fonts/jost.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="css/style.min.css?v=${assetVersion}">
`;
}

const LOGO = `<a href="index.html" class="logo" aria-label="The Stories home"><img src="assets/images/the-stories-logo-dark.png" alt="The Stories" class="stories-logo"></a>`;
const LOGO_LIGHT = `<a href="index.html" class="logo" aria-label="The Stories home"><img src="assets/images/the-stories-logo-light.png" alt="The Stories" class="stories-logo"></a>`;
const ADVAITYA_LOGO = (cls = 'advaitya-logo') => `<img src="assets/images/advaitya-logo.png" alt="Advaitya Projects" class="${cls}" loading="lazy" decoding="async">`;
const SEND_ICON = '<svg class="send-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>';
const CHEVRON_ICON = '<svg class="chev-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>';
const WA_ICON = '<svg class="wa-ic" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.7 2.7 0 0 0 .2-1.6c0-.1-.3-.2-.6-.4z"/></svg>';
const FORM_NOTE = '<p class="fine">By submitting, you agree to be contacted about The Stories. See our <a href="privacy.html">Privacy Policy</a> and <a href="terms.html">Terms &amp; Conditions</a>.</p>';

function header(page) {
  const links = join(NAV, ([h, t]) => `<a href="${h}"${h === page ? ' aria-current="page"' : ''}>${t}</a>`);
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" id="top">
  <div class="wrap">
    <div class="brand-group">
      ${LOGO}
      <span class="brand-sep" aria-hidden="true"></span>
      <a href="project.html" class="header-dev-logo" aria-label="Advaitya Projects">${ADVAITYA_LOGO('header-advaitya')}</a>
    </div>
    <nav id="nav" aria-label="Main">
      ${links}
      <a href="${TEL}" class="nav-tel">${PHONE}</a>
    </nav>
    <a href="contact.html" class="btn sm">Book a site visit</a>
    <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
  </div>
</header>
`;
}

const banner = (title, sub, img, crumbs) => `<section class="banner">
  ${pic(img, '', '100vw', false)}
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">${e(crumbs)}</span></nav>
    <h1>${e(title)}</h1>
    <p class="lead">${e(sub)}</p>
  </div>
</section>
`;

/** `title` is HTML, so it can hold a line break. */
const ctaBand = (title = 'Limited to 26 families.<br>If you wait, you’ll miss it.', text = 'Early buyers always get the best choices. Connect now for a private site visit near Naranpura Sports Complex.') => `<section class="cta">
  <div class="wrap">
    <div><h2>${title}</h2><p>${e(text)}</p></div>
    <div class="row"><a href="contact.html" class="btn gold">Book a site visit</a><a href="${TEL}" class="btn out-white">${ic('phone')} ${PHONE}</a></div>
  </div>
</section>
`;

const footer = () => `<footer class="footer">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        ${LOGO_LIGHT}
        <p>Pure residential 3 BHK palatial living &amp; 4 BHK duplex penthouses in Naranpura, Ahmedabad.</p>
      </div>
      <div>
        <h2>Project by</h2>
        ${ADVAITYA_LOGO('advaitya-logo advaitya-logo-light')}
        <p>${e(DEVELOPER)}<br><a href="${TEL}">${PHONE}</a><br><a href="${MAILTO}">${e(EMAIL)}</a><br>${ADDRESS}<br>RERA No.: ${RERA}</p>
        <p><a href="${MAPS}" target="_blank" rel="noopener">Open in Google Maps</a></p>
      </div>
      <div>
        <h2>Explore</h2>
        <ul>${join(NAV.slice(1), ([h, t]) => `<li><a href="${h}">${t}</a></li>`)}<li><a href="sitemap.html">HTML Sitemap</a></li><li><a href="sitemap.xml">XML Sitemap</a></li></ul>
      </div>
      <div>
        <h2>Resources</h2>
        <ul>
          <li>${bro('View official brochure', 'link-btn')}</li>
          <li><a href="#video-modal" data-video="${e(PROJECT_VIDEO)}" data-video-title="The Stories Project Video">Project video</a></li>
          <li><a href="#video-modal" data-video="${e(SAMPLE_VIDEO)}" data-video-title="Sample House Video Tour">Sample house video</a></li>
          <li><a href="privacy.html">Privacy Policy</a></li>
          <li><a href="terms.html">Terms &amp; Conditions</a></li>
        </ul>
      </div>
    </div>
    <p class="foot-end">Images shown are architectural renders and artistic impressions for representation only. RERA No.: ${RERA}. © <span id="year">2026</span> ${e(DEVELOPER)}. All rights reserved.</p>
  </div>
</footer>
<nav class="mobile-bar" aria-label="Quick actions">
  <a href="${TEL}">Call</a>
  <a href="${WA}" target="_blank" rel="noopener">WhatsApp</a>
  <a href="contact.html">Book visit</a>
</nav>
<a class="wa-float" href="${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_ICON}</a>
<div class="modal" id="brochure-modal" role="dialog" aria-modal="true" aria-labelledby="bro-title" hidden>
  <form class="form enquiry-card" id="brochure-form" novalidate data-api="${LEADS_API}" data-project="${PROJECT_KEY}">
    <button type="button" class="modal-close" aria-label="Close">×</button>
    <div class="form-head">
      <p class="form-eyebrow">Official Brochure</p>
      <h2 id="bro-title">Get Your Official Brochure</h2>
    </div>
    ${field('b-name', 'Full Name <span class="req" aria-hidden="true">*</span>', '<input id="b-name" name="fullName" type="text" autocomplete="name" placeholder="e.g. Rajesh Patel" required aria-describedby="b-name-err">')}
    ${field('b-phone', 'Mobile Number <span class="req" aria-hidden="true">*</span>', '<input id="b-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91 815 50 50 650" required aria-describedby="b-phone-err">')}
    <button type="button" class="req-toggle" aria-expanded="false" aria-controls="bro-extra"><span>Show additional requirements</span>${CHEVRON_ICON}</button>
    <div class="extra-fields" id="bro-extra" hidden>
      ${field('b-email', 'Email Address', '<input id="b-email" name="email" type="email" autocomplete="email" placeholder="name@example.com" aria-describedby="b-email-err">')}
      ${field('b-size', 'Unit Preference', `<select id="b-size" name="configuration">
        <option value="">Any (3 BHK or 4 BHK Duplex)</option>
        <option value="3 BHK Palatial Living">3 BHK Palatial Living</option>
        <option value="4 BHK Duplex Penthouse">4 BHK Duplex Penthouse</option>
      </select>`, false)}
      <div class="field field-full"><label for="b-msg">Message / Requirements</label><textarea id="b-msg" name="message" rows="2" maxlength="300" placeholder="3 BHK Palatial Living, 4 BHK Duplex, or brochure questions..."></textarea></div>
    </div>
    <p class="form-note">By clicking <strong>Submit &amp; Open Brochure</strong>, you agree to Advaitya Projects&#x27; <a href="terms.html" class="link-terms">Terms &amp; Conditions</a> and <a href="privacy.html" class="link-privacy">Privacy Policy</a>.</p>
    <div class="form-actions">
      <button type="submit" class="btn btn-gold-pill btn-full">${SEND_ICON} <span>Submit &amp; Open Brochure</span></button>
    </div>
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>
</div>
<div class="modal video-modal" id="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" hidden>
  <div class="video-dialog">
    <div class="video-dialog-head">
      <h2 id="video-modal-title">Video</h2>
      <div class="video-dialog-actions">
        <button type="button" class="video-fs" aria-label="Toggle fullscreen">Fullscreen</button>
        <button type="button" class="video-close" aria-label="Close">×</button>
      </div>
    </div>
    <div class="video-stage" id="video-stage">
      <div class="video-loading" id="video-loading" role="status" aria-live="polite">
        <span class="video-spinner" aria-hidden="true"></span>
        <span>Loading video…</span>
      </div>
      <div class="video-player-wrap" id="video-player-wrap"></div>
      <div class="video-fallback" id="video-fallback" hidden>
        <p id="video-fallback-msg">Unable to load this video right now. Please try again later.</p>
      </div>
    </div>
  </div>
</div>
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" hidden>
  <button type="button" class="lb-close">Close</button>
  <button type="button" class="lb-prev" aria-label="Previous image">‹</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button type="button" class="lb-next" aria-label="Next image">›</button>
</div>
<script src="js/main.min.js?v=${assetVersion}" defer></script>
</body>
</html>
`;

// ---------- structured data ----------
const LABELS = Object.fromEntries([...NAV, ['sitemap.html', 'HTML Sitemap'], ['privacy.html', 'Privacy Policy'], ['terms.html', 'Terms & Conditions']]);
const ORG = {
  '@type': 'Organization',
  '@id': SITE + '/#org',
  name: DEVELOPER,
  telephone: PHONE.trim().replace(/\s+/g, '-'),
  email: EMAIL,
  url: SITE + '/',
  logo: SITE + '/assets/icons/icon-512.png',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar Sports Complex, Naranpura',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    postalCode: '380063',
    addressCountry: 'IN',
  },
};
const WEBSITE = {
  '@type': 'WebSite',
  '@id': SITE + '/#website',
  url: SITE + '/',
  name: 'The Stories',
  inLanguage: 'en-IN',
  publisher: { '@id': SITE + '/#org' },
};

const built = [];
function page(name, title, desc, body, { preload = '', schema = null, robots = 'index, follow, max-image-preview:large', sd = true } = {}) {
  if (!preload) { // preload the banner / hero LCP image
    const m = /<picture><source type="image\/webp" srcset="([^"]+)" sizes="([^"]+)"><img src="[^"]+"[^>]*fetchpriority="high"/.exec(body);
    if (m) preload = `<link rel="preload" as="image" type="image/webp" imagesrcset="${m[1]}" imagesizes="${m[2]}" fetchpriority="high">\n`;
  }
  let s = head(name, title, desc, preload, robots);
  if (sd) {
    const url = SITE + '/' + (name === 'index.html' ? '' : name);
    const graph = [ORG, WEBSITE, {
      '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description: desc,
      isPartOf: { '@id': SITE + '/#website' }, inLanguage: 'en-IN', primaryImageOfPage: OG_IMG,
    }];
    if (name !== 'index.html') {
      graph.push({ '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: LABELS[name] || title.split('|')[0].trim(), item: url },
      ] });
    }
    if (schema) graph.push(...schema);
    s += '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') + '</script>\n';
  }
  s += '</head>\n<body>\n<script>document.documentElement.classList.add("js")</script>\n' + header(name) + '<main id="main">\n' + body + '\n</main>\n' + footer();
  fs.writeFileSync(path.join(OUT, name), s.replaceAll('href="index.html"', 'href="./"'));
  built.push(name);
}

// ---------- shared page parts ----------
const secHead = (title, sub = '') => `<div class="head reveal"><h2>${e(title)}</h2>${sub ? `<p class="lead">${e(sub)}</p>` : ''}</div>`;
const more = (href, label) => `<a class="more" href="${href}">${label} ${ic('arrow')}</a>`;
const table = (rows) => `<dl class="table">${join(rows, ([k, v]) => `<div><dt>${e(k)}</dt><dd>${v}</dd></div>`)}</dl>`;
const phoneLink = `<a href="${TEL}">${PHONE}</a>`;
const emailLink = `<a href="${MAILTO}">${e(EMAIL)}</a>`;

/** Image or text that opens the full picture in the lightbox. Without JavaScript it is a normal link to the image. */
const zoom = (img, caption, group, inner, cls = '', attrs = '') =>
  `<a href="assets/images/${img}.jpg" class="lightbox-link ${cls}" data-group="${group}" data-caption="${e(caption)}"${attrs}>${inner}</a>`;

const photoCard = (img, title, text, href) => `<a class="card reveal" href="${href}">
        <span class="photo">${pic(img, title, '(min-width: 561px) 33vw, 100vw')}</span>
        <h3>${e(title)}</h3><p>${e(text)}</p>
      </a>`;

const galleryCell = ([cat, img, caption], group) => zoom(img, caption, group,
  `<span class="photo">${pic(img, caption, '(min-width: 861px) 33vw, 50vw')}</span><span class="caption">${e(caption)}</span>`,
  `cell${cat === 'plans' ? ' is-plan' : ''}`, ` data-cat="${cat}"`);

const videoCard = (url, title, label, img) => `<a class="video reveal" href="#video-modal" data-video="${e(url)}" data-video-title="${e(title)}">
        <span class="photo">${pic(img, '', '(min-width: 561px) 50vw, 100vw')}<i>${ic('play')}</i></span>
        <h3>${e(title)}</h3><p>${e(label)}</p>
      </a>`;
const videos = (title, sub = '') => `<section class="mist" id="videos">
  <div class="wrap">
    ${secHead(title, sub)}
    <div class="two">
      ${videoCard(PROJECT_VIDEO, 'The Stories project video', 'Watch project film', 'the-stories-exterior-dusk')}
      ${videoCard(SAMPLE_VIDEO, 'Sample house video tour', 'Watch sample house tour', 'the-stories-kitchen-living')}
    </div>
  </div>
</section>
`;

const locationIntro = (group, lead, buttons) => `<section>
  <div class="wrap split">
    ${googleMapEmbed('map reveal')}
    <div class="reveal">
      <h2>Heart of Naranpura</h2>
      <p class="lead">${e(lead)}</p>
      <ul class="proximity">${join(PROXIMITY, ([place, tag]) => `<li><span>${e(place)}</span><b>${tag}</b></li>`)}</ul>
      <div class="row">${buttons}</div>
    </div>
  </div>
</section>
`;

const planPanel = (p, i) => `<div class="plan${i ? '' : ' on'}" role="tabpanel" id="plan-${p.id}" aria-labelledby="tab-${p.id}">
      <div class="sheet">
        <svg viewBox="${p.view.join(' ')}" role="img" aria-label="${e(p.title)}"><image href="assets/images/${p.img}.webp" width="${size(p.img + '.jpg')[0]}" height="${size(p.img + '.jpg')[1]}"/><rect class="room-mark" width="0" height="0"/></svg>
        ${zoom(p.img, p.title, 'plan', 'Enlarge plan', 'btn out')}
        ${p.whole ? zoom(p.whole, p.title + ', whole floor', 'plan', 'Whole-floor plan', 'btn out') : ''}
      </div>
      <div>
        <h2>${e(p.title)}</h2>
        ${p.text ? `<p>${e(p.text)}</p>` : ''}
        <ul class="rooms">${join(p.rooms, ([name, dims, box]) => box
    ? `<li><button type="button" data-room="${box.join(' ')}"><span>${e(name)}</span><b>${e(dims)}</b></button></li>`
    : `<li class="note"><span>${e(name)}</span><b>${e(dims)}</b></li>`)}</ul>
      </div>
    </div>`;

const FORM = `<form class="form enquiry-card" id="enquiry-form" novalidate data-api="${LEADS_API}" data-project="${PROJECT_KEY}">
      <div class="form-head">
        <p class="form-eyebrow">Enquiry Form</p>
        <h2>Book Your Site Visit Today</h2>
      </div>
      ${field('f-name', 'Full Name <span class="req" aria-hidden="true">*</span>', '<input id="f-name" name="fullName" type="text" autocomplete="name" placeholder="e.g. Rajesh Patel" required minlength="2" aria-describedby="f-name-err">')}
      ${field('f-phone', 'Mobile Number <span class="req" aria-hidden="true">*</span>', '<input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91 815 50 50 650" required aria-describedby="f-phone-err">')}
      <button type="button" class="req-toggle" aria-expanded="false" aria-controls="extra-fields"><span>Show additional requirements</span>${CHEVRON_ICON}</button>
      <div class="extra-fields" id="extra-fields" hidden>
        ${field('f-email', 'Email Address', '<input id="f-email" name="email" type="email" autocomplete="email" placeholder="name@example.com" aria-describedby="f-email-err">')}
        ${field('f-budget', 'Budget <span class="req" aria-hidden="true">*</span>', `<select id="f-budget" name="budget" required aria-describedby="f-budget-err">
          <option value="₹90 Lakh" selected>₹90 Lakh</option>
          <option value="₹75 Lakh – ₹90 Lakh">₹75 Lakh – ₹90 Lakh</option>
          <option value="₹90 Lakh – ₹1.10 Cr">₹90 Lakh – ₹1.10 Cr</option>
          <option value="₹1.10 Cr – ₹1.40 Cr">₹1.10 Cr – ₹1.40 Cr</option>
          <option value="₹1.40 Cr+">₹1.40 Cr+</option>
        </select>`)}
        ${field('f-date', 'Preferred Site Visit Date <span class="req" aria-hidden="true">*</span>', '<input id="f-date" name="visitDate" type="date" required aria-describedby="f-date-err">')}
        ${field('f-size', 'Unit Preference <span class="req" aria-hidden="true">*</span>', `<select id="f-size" name="configuration" required aria-describedby="f-size-err">
          <option value="3 BHK" selected>3 BHK</option>
          <option value="3 BHK Palatial Living">3 BHK Palatial Living</option>
          <option value="4 BHK Duplex">4 BHK Duplex</option>
          <option value="4 BHK Duplex Penthouse">4 BHK Duplex Penthouse</option>
        </select>`)}
        <div class="field field-full"><label for="f-msg">Message / Requirements</label><textarea id="f-msg" name="message" rows="2" maxlength="300" placeholder="Garden-facing or road-facing preference, floor preference, or sample house tour questions..."></textarea></div>
      </div>
      <p class="form-note">By clicking <strong>Confirm Site Visit</strong>, you agree to Advaitya Projects&#x27; <a href="terms.html" class="link-terms">Terms &amp; Conditions</a> and <a href="privacy.html" class="link-privacy">Privacy Policy</a>.</p>
      <div class="form-actions">
        <button type="submit" class="btn btn-gold-pill">${SEND_ICON} <span>Confirm Site Visit</span></button>
        <button type="button" class="btn btn-wa-pill" id="wa-submit">${WA_ICON} <span>Send via WhatsApp</span></button>
      </div>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>`;

// ---------- build ----------
function build() {
  fs.mkdirSync(OUT, { recursive: true });

  // ----- HOME -----
  const home = `<section class="hero" aria-label="The Stories">
  ${pic('the-stories-exterior-dusk', 'Evening render of The Stories tower in Naranpura, Ahmedabad', '100vw', false)}
  <div class="wrap">
    <h1>Only 26 families.<br>One quiet address.</h1>
    <p class="lead">Exclusive 3 BHK palatial homes &amp; 4 BHK duplex penthouses near Naranpura Sports Complex, Ahmedabad.</p>
    <div class="row"><a class="btn gold" href="contact.html">Book a site visit</a>${bro('View brochure', 'btn out-white')}</div>
  </div>
</section>
<div class="wrap">
  <dl class="key-facts">
    <div><dt>Exclusive families</dt><dd>26</dd></div>
    <div><dt>Units per floor</dt><dd>Only 2</dd></div>
    <div><dt>Palatial &amp; duplex</dt><dd>3 &amp; 4 BHK</dd></div>
    <div><dt>Allotted parkings</dt><dd>2 cars</dd></div>
  </dl>
</div>

<section>
  <div class="wrap split">
    <div class="reveal">
      <h2>Designed for privacy, luxury &amp; premium family living</h2>
      <p class="lead">With only 26 residences across the entire project, The Stories is crafted for families who value space, serenity and a prime Naranpura address.</p>
      <p>Every residence features a personal lift opening into a private foyer, 3 spacious master bedrooms, a separate L-shape kitchen with wash yard, full-height glass windows and wide airy balconies.</p>
      ${more('project.html', 'Discover the project')}
    </div>
    <figure class="photo reveal">${pic('the-stories-living-room', 'Living and dining room with pooja space and full-height glass windows at The Stories', '(min-width: 861px) 45vw, 100vw')}</figure>
  </div>
</section>

<section class="mist">
  <div class="wrap">
    ${secHead('Every detail, considered', 'Thoughtful luxury, private foyers and premium specifications in every residence.')}
    <div class="cards">
      ${photoCard('the-stories-living-room', 'Personal lift & foyer', '11′-0″ × 10′-0″ private foyer per unit.', 'amenities.html#personal-lift')}
      ${photoCard('the-stories-kitchen-living', 'Separate kitchen', 'L-shape kitchen with 6′-6″ × 7′-5″ wash yard.', 'amenities.html#kitchen-concept')}
      ${photoCard('the-stories-balcony-view', 'Wide airy balcony', '11′-0″ × 5′-0″ balconies with full-height glass.', 'amenities.html#balcony-views')}
    </div>
    <p class="center"><a class="btn out" href="amenities.html">All amenities &amp; specifications</a></p>
  </div>
</section>

<section>
  <div class="wrap">
    ${secHead('Choose your home', '2 exclusive units per floor, with personal lift and foyer access.')}
    <div class="two">
      ${join([
        ['u1', 'the-stories-3bhk-unit-plans', '3 BHK palatial living', '3 master bedrooms, a separate kitchen with wash yard, and a wide balcony.'],
        ['lower', 'the-stories-4bhk-duplex-plans', '4 BHK duplex penthouse', 'Two levels with a lounge, an open terrace and a master suite.'],
      ], ([id, img, t, d]) => `<a class="card plan-card reveal" href="floor-plans.html#plan-${id}">
        <span class="photo">${pic(img, t + ' plans', '(min-width: 561px) 50vw, 100vw')}</span>
        <h3>${t}</h3><p>${d}</p><span class="more">View floor plans ${ic('arrow')}</span>
      </a>`)}
    </div>
  </div>
</section>
` + videos('Watch The Stories', 'See the official project film and the sample house tour.')
  + locationIntro('home-loc', 'One of Ahmedabad’s most established and peaceful residential pockets, close to temples, Jain Derasars, sports complexes and top schools.',
    `<a class="btn" href="location.html">Explore location</a><a class="btn out" href="${MAPS}" target="_blank" rel="noopener">Open in Google Maps</a>`) + `
<section class="mist">
  <div class="wrap">
    ${secHead('A glimpse of The Stories')}
    <div class="gallery">
      ${join([
        ['exterior', 'the-stories-exterior-day', 'Daytime elevation'],
        ['exterior', 'the-stories-facade-luxury', 'Brick & glass facade detail'],
        ['interiors', 'the-stories-master-bedroom', 'Master bedroom with standing balcony'],
        ['interiors', 'the-stories-kitchen-living', 'L-shape kitchen & dining'],
        ['interiors', 'the-stories-balcony-view', 'Wide balcony overlooking avenue'],
        ['interiors', 'the-stories-living-room', 'Living room & pooja'],
      ], (g) => galleryCell(g, 'home'))}
    </div>
    <p class="center"><a class="btn out" href="gallery.html">Open full gallery</a></p>
  </div>
</section>
` + ctaBand();

  const homeSchema = [{
    '@type': 'ApartmentComplex',
    '@id': SITE + '/#project',
    name: 'The Stories',
    description: '26 exclusive 3 BHK Palatial Living and 4 BHK Duplex Penthouses in Naranpura, Ahmedabad with only 2 units per floor, personal lift access, and 2 allotted car parkings.',
    image: SITE + '/assets/images/the-stories-exterior-dusk.jpg',
    url: SITE + '/',
    numberOfAccommodationUnits: 26,
    identifier: 'RERA: ' + RERA,
    containedInPlace: { '@type': 'Place', name: 'Naranpura, Ahmedabad' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar Sports Complex, Naranpura',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '380063',
      addressCountry: 'IN',
    },
    amenityFeature: [
      'Personal Lift with Personal Foyer',
      '2 Allotted Car Parkings',
      'Indoor Games Room',
      'Fitness Gym',
      'Lifetime Free Electricity',
      'Full Height Glass Windows',
      'Separate Kitchen Concept',
    ].map((n) => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
  }];

  page('index.html', 'The Stories | 3 BHK & 4 BHK Duplex in Naranpura, Ahmedabad',
    'The Stories in Naranpura, Ahmedabad: 26 exclusive 3 BHK Palatial & 4 BHK Duplex residences with 2 units per floor, personal lift, 2 car parkings & RERA RAA17503.',
    home, { schema: homeSchema });

  // ----- PROJECT -----
  const glance = [
    ['Project', 'The Stories (26 Families · 26 Stories)'],
    ['Project By', DEVELOPER],
    ['RERA No.', RERA + ' (gujrera.gujarat.gov.in)'],
    ['Configuration', '3 BHK Palatial Living & 4 BHK Duplex Penthouse'],
    ['Total Inventory', '26 Exclusive Pure Residential Units'],
    ['Floor Density', 'Only 2 Exclusive Units Per Floor'],
    ['Lift Access', 'Personal Lift with Personal Foyer'],
    ['Car Parking', '2 Allotted Car Parkings per Residence'],
    ['Approach Road', '12.0 Mt. Wide T.R.P Road'],
    ['Site Address', ADDRESS],
  ];
  const project = banner('About The Stories', 'A pure residential landmark of 26 exclusive homes near Naranpura Sports Complex, Ahmedabad.', 'the-stories-exterior-day', 'Project') + `
<section>
  <div class="wrap split">
    <div class="reveal">
      <h2>More than a landmark. It’s a promise.</h2>
      <p class="lead">Designed for families who want privacy, luxury, and premium living at one of Ahmedabad’s most prime locations.</p>
      <p>With only 2 units per floor and a personal lift opening directly into your foyer, The Stories offers unmatched tranquility. Every 3 BHK home is planned with 3 master bedrooms, a separate L-shape kitchen with wash yard, standing balconies, and full-height glass windows.</p>
      <blockquote>“Some roads lead you outward – to destinations. Others invite you inward – to a quieter world.”</blockquote>
    </div>
    <figure class="photo reveal">${pic('the-stories-facade-luxury', 'Architectural facade detail of The Stories showing brick and glass balconies', '(min-width: 861px) 45vw, 100vw')}</figure>
  </div>
</section>

<section class="mist">
  <div class="wrap side">
    <div class="reveal">
      <h2>Project facts</h2>
      <p class="lead">Verified specifications and project details from the official The Stories brochure.</p>
      <div class="row">${bro('View brochure', 'btn')}<a href="#video-modal" data-video="${e(PROJECT_VIDEO)}" data-video-title="The Stories Project Video" class="btn out">Project video</a></div>
    </div>
    ${table(glance.map(([k, v]) => [k, e(v)]))}
  </div>
</section>

<section>
  <div class="wrap">
    ${secHead('Why The Stories?', 'Pure residential living crafted for 26 families.')}
    <ul class="why">${HIGHLIGHTS.map(([t, d], i) => `<li class="reveal">${ic(HIGHLIGHT_ICONS[i])}<h3>${e(t)}</h3><p>${e(d)}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="mist">
  <div class="wrap">
    ${secHead('Designed for generations')}
    <div class="boxes four">${join(VALUE, ([t, pts]) => `<article class="reveal"><h3>${e(t)}</h3>${join(pts, (x) => `<p>${e(x)}</p>`)}</article>`)}</div>
  </div>
</section>

<section>
  <div class="wrap split">
    <figure class="photo reveal">${pic('the-stories-exterior-dusk', 'The Stories dusk architectural elevation', '(min-width: 861px) 45vw, 100vw')}</figure>
    <div class="reveal">
      ${ADVAITYA_LOGO()}
      <h2>Project by ${e(DEVELOPER)}</h2>
      <p>Visit The Stories site near Veer Savarkar (Naranpura) Sports Complex or connect with our team to experience the sample house and floor plans.</p>
      ${table([['Phone', phoneLink], ['Email', emailLink], ['Site address', ADDRESS], ['RERA', RERA]])}
    </div>
  </div>
</section>
` + ctaBand();
  page('project.html', 'About The Project | The Stories, Naranpura Ahmedabad',
    'Overview of The Stories by Urban Edge Buildcon (RERA RAA17503): 26 pure residential 3 BHK & 4 BHK Duplex units in Naranpura with 2 units per floor & personal lift.', project);

  // ----- FLOOR PLANS -----
  const fp = banner('The Stories plans', 'Only 2 exclusive units per floor with personal lift & foyer access.', 'the-stories-exterior-dusk', 'Floor Plans') + `
<section id="plans">
  <div class="wrap">
    <div class="tabs" role="tablist" aria-label="Plans">${PLANS.map((p, i) => `<button type="button" role="tab" id="tab-${p.id}" aria-controls="plan-${p.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${e(p.tab)}</button>`).join('')}</div>
    ${PLANS.map(planPanel).join('\n    ')}
    <div class="row">${bro('View full brochure', 'btn')}<a href="#video-modal" data-video="${e(SAMPLE_VIDEO)}" data-video-title="Sample House Video Tour" class="btn out">Sample house video</a></div>
  </div>
</section>
` + ctaBand('Want to walk through the sample house?', 'Watch the sample house video or book an in-person site visit with our team.');
  page('floor-plans.html', 'Floor Plans & Unit Layouts | The Stories, Naranpura',
    'Explore 3 BHK Palatial & 4 BHK Duplex Penthouse floor plans, unit dimensions, personal lift foyers, and ground floor parking layout at The Stories, Naranpura.', fp);

  // ----- AMENITIES -----
  const AMEN = [
    ['personal-lift', 'Personal Lift & Personal Foyer', 'the-stories-living-room', 'Every residence enjoys a private lift opening into a personal 11′-0″ × 10′-0″ foyer, ensuring total privacy and exclusivity.', 'building'],
    ['ground-amenities', 'Indoor Games & Fitness Gym', 'the-stories-ground-floor-plan', 'Dedicated ground-floor Indoor Games lounge (32′-0″ × 24′-8″) and fully planned Gym space (32′-0″ × 24′-8″) for residents.', 'cue'],
    ['kitchen-concept', 'Separate L-Shape Kitchen Concept', 'the-stories-kitchen-living', 'Thoughtfully separated L-shape kitchen (10′-0″ × 13′-0″) with granite platform, SS sink, wash yard, and dedicated pooja space.', 'home'],
    ['balcony-views', 'Wide Balconies & Full-Height Glass', 'the-stories-balcony-view', 'Full-height glass windows and wide balconies (11′-0″ × 5′-0″) invite abundant natural daylight and fresh air into every home.', 'leaf'],
    ['master-suites', '3 Master Bedrooms & Walk-In Wardrobes', 'the-stories-master-bedroom', 'Generous bedrooms with dedicated wardrobe space, maximum walk-in comfort, and standing balconies in every bedroom.', 'users'],
    ['parking-power', '2 Allotted Parkings & Free Electricity', 'the-stories-exterior-day', 'Two allotted car parkings for every family plus lifetime free electricity as highlighted in the official brochure.', 'bolt'],
  ];
  const am = banner('Life at The Stories', 'Thoughtful luxury, private foyers, and premium specifications in every residence.', 'the-stories-balcony-view', 'Amenities') + `
<section>
  <div class="wrap amenities">
    ${AMEN.map(([a, t, img, d], i) => `<article class="split reveal${i % 2 ? ' rev' : ''}" id="${a}">
      <figure class="photo${img.includes('plan') ? ' fit' : ''}">${pic(img, t, '(min-width: 861px) 45vw, 100vw')}</figure>
      <div><h2>${e(t)}</h2><p class="lead">${e(d)}</p></div>
    </article>`).join('\n    ')}
  </div>
</section>

<section class="mist" id="specifications">
  <div class="wrap side">
    <div><h2>Built to highest standards</h2><p class="lead">Premium quality materials and finishes across every residence.</p></div>
    <div class="fold">${SPECS.map(([t, , pts], i) => `<details${i ? '' : ' open'}><summary>${e(t)}</summary><ul>${join(pts, (x) => `<li>${e(x)}</li>`)}</ul></details>`).join('')}</div>
  </div>
</section>
` + ctaBand();
  page('amenities.html', 'Amenities & Specifications | The Stories, Naranpura',
    'Amenities & specifications at The Stories, Naranpura: personal lift, 2 car parkings, indoor games, gym, lifetime free electricity, vitrified flooring & granite kitchen.', am);

  // ----- LOCATION -----
  const loc = banner('Naranpura, Ahmedabad', 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar (Naranpura) Sports Complex.', 'the-stories-facade-luxury', 'Location')
    + locationIntro('loc', 'Located at one of Ahmedabad’s most established and peaceful residential pockets, close to temples, Jain Derasars, sports complexes, and top schools.',
      `<a href="${MAPS}" target="_blank" rel="noopener" class="btn">Open in Google Maps</a>`) + `
<section class="mist">
  <div class="wrap">
    ${secHead('Everything around you')}
    <div class="boxes">${join(NEARBY, ([t, , pts]) => `<article class="reveal"><h3>${e(t)}</h3><dl>${join(pts, ([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`)}</dl></article>`)}</div>
  </div>
</section>
` + ctaBand('Visit the Naranpura site', 'Book a site visit and we will share exact Google Maps directions to The Stories.');
  page('location.html', 'Location & Connectivity | The Stories, Naranpura Ahmedabad',
    'The Stories location near Naranpura Sports Complex & Shree Natvar Pushti Sadan Haveli: close to Jain Derasars, Krishna Temple, 132 Ft Ring Road & schools.', loc);

  // ----- GALLERY -----
  const G = [
    ['exterior', 'the-stories-exterior-day', 'Daytime Architectural Elevation'],
    ['exterior', 'the-stories-exterior-dusk', 'Evening Facade View'],
    ['exterior', 'the-stories-facade-luxury', 'Balcony & Brick Facade Detail'],
    ['interiors', 'the-stories-living-room', 'Living Room & Pooja Space'],
    ['interiors', 'the-stories-kitchen-living', 'L-Shape Kitchen & Dining'],
    ['interiors', 'the-stories-balcony-view', 'Wide Balcony Overlooking Avenue'],
    ['interiors', 'the-stories-master-bedroom', 'Master Bedroom with Standing Balcony'],
    ['plans', 'the-stories-ground-floor-plan', 'Ground Floor Plan'],
    ['plans', 'the-stories-typical-floor-plan', 'Typical Floor Plan (2 Units/Floor)'],
    ['plans', 'the-stories-3bhk-unit-plans', '3 BHK Palatial Unit Plans'],
    ['plans', 'the-stories-4bhk-duplex-plans', '4 BHK Duplex Penthouse Plans'],
    ['plans', 'the-stories-penthouse-lower-plan', 'Penthouse Lower Level Plan'],
    ['plans', 'the-stories-penthouse-upper-plan', 'Penthouse Upper Level Plan'],
  ];
  const gal = banner('Gallery & videos', 'Explore architectural renders, interior views, floor plans, and video walkthroughs of The Stories.', 'the-stories-living-room', 'Gallery') + `
<section>
  <div class="wrap">
    <div class="tabs" role="group" aria-label="Filter gallery">
      <button type="button" aria-pressed="true" data-filter="all">All</button>
      <button type="button" aria-pressed="false" data-filter="exterior">Exterior</button>
      <button type="button" aria-pressed="false" data-filter="interiors">Interiors</button>
      <button type="button" aria-pressed="false" data-filter="plans">Floor plans &amp; map</button>
    </div>
    <div class="gallery">
      ${join(G, (g) => galleryCell(g, 'gallery'))}
    </div>
  </div>
</section>
` + videos('Watch The Stories') + ctaBand();
  page('gallery.html', 'Gallery & Video Tours | The Stories, Naranpura',
    'View exterior renders, interior photos, 3 BHK & 4 BHK Duplex floor plans, project video and sample house tour of The Stories in Naranpura, Ahmedabad.', gal);

  // ----- CONTACT -----
  const ct = banner('Contact & site visit', 'Limited to 26 families. Early buyers always get the best choices.', 'the-stories-master-bedroom', 'Contact') + `
<section>
  <div class="wrap split top">
    <div>
      ${ADVAITYA_LOGO()}
      <h2>Visit The Stories</h2>
      ${table([
        ['Call', phoneLink],
        ['Email', emailLink],
        ['Site address', ADDRESS],
        ['Site visits', 'Monday – Sunday, 10:00 AM – 7:00 PM'],
        ['RERA', `${RERA} (gujrera.gujarat.gov.in)`],
        ['Developer', e(DEVELOPER)],
      ])}
      <div class="row">
        <a class="btn" href="${WA}" target="_blank" rel="noopener">${WA_ICON} WhatsApp us</a>
        ${bro('View brochure', 'btn out')}
        <a class="btn out" href="${MAPS}" target="_blank" rel="noopener">Google Maps</a>
      </div>
      ${googleMapEmbed('map contact-map')}
    </div>
    ${FORM}
  </div>
</section>
`;
  page('contact.html', 'Contact & Site Visit | The Stories, Naranpura Ahmedabad',
    `Book a site visit to The Stories near Naranpura Sports Complex, Ahmedabad. Call ${PHONE}, WhatsApp, or submit an enquiry for 3 BHK & 4 BHK Duplex.`, ct);

  // ----- HTML SITEMAP -----
  const sm = banner('HTML Sitemap', 'Browse all pages, floor plans, resources, and legal documents of The Stories.', 'the-stories-exterior-day', 'HTML Sitemap') + `
<section>
  <div class="wrap boxes">
    <div class="box reveal">
      <h3>Main Pages</h3>
      <ul>
        <li><a href="./">Home – The Stories Overview</a></li>
        <li><a href="project.html">About the Project &amp; Highlights</a></li>
        <li><a href="location.html">Naranpura Location &amp; Nearby Landmarks</a></li>
        <li><a href="contact.html">Contact &amp; Book a Site Visit</a></li>
      </ul>
    </div>
    <div class="box reveal">
      <h3>Residences &amp; Plans</h3>
      <ul>
        <li><a href="floor-plans.html">Typical Floor Plan (2 Units Per Floor)</a></li>
        <li><a href="floor-plans.html">3 BHK Palatial Unit Plans</a></li>
        <li><a href="floor-plans.html">4 BHK Duplex Penthouse Plans</a></li>
        <li><a href="amenities.html">Amenities &amp; Construction Specifications</a></li>
      </ul>
    </div>
    <div class="box reveal">
      <h3>Media &amp; Brochure</h3>
      <ul>
        <li><a href="gallery.html">Architectural &amp; Interior Gallery</a></li>
        <li><a href="#video-modal" data-video="${e(PROJECT_VIDEO)}" data-video-title="The Stories Project Video">The Stories Project Video</a></li>
        <li><a href="#video-modal" data-video="${e(SAMPLE_VIDEO)}" data-video-title="Sample House Video Tour">Sample House Video Tour</a></li>
        <li><a href="${BROCHURE}" target="_blank" rel="noopener">Official Brochure</a></li>
        <li><a href="${MAPS}" target="_blank" rel="noopener">Google Maps Directions</a></li>
      </ul>
    </div>
    <div class="box reveal">
      <h3>Legal &amp; Technical</h3>
      <ul>
        <li><a href="privacy.html">Privacy Policy</a></li>
        <li><a href="terms.html">Terms &amp; Conditions</a></li>
        <li><a href="sitemap.xml">XML Sitemap</a></li>
      </ul>
    </div>
  </div>
</section>
` + ctaBand();
  page('sitemap.html', 'HTML Sitemap | The Stories, Naranpura Ahmedabad',
    'Complete HTML sitemap of The Stories website: explore 3 BHK & 4 BHK Duplex floor plans, amenities, Naranpura location, gallery, videos, and contact pages.', sm);

  // ----- LEGAL -----
  const legal = (name, title, desc, body) => page(name, title + ' | The Stories', desc,
    banner(title, 'Last Updated: 22 December 2026', 'the-stories-exterior-day', title) + `<section><div class="wrap prose">${body}</div></section>`);
  legal('privacy.html', 'Privacy Policy', 'Privacy Policy of The Stories website: information collected, usage, security, cookies and third-party links.', `
<p class="lead">At The Stories (${e(DEVELOPER)}), we respect your privacy and are committed to protecting your personal information.</p>
<h2>Information We Collect</h2><p>We may collect your name, phone number, email address and preferences when you submit an inquiry, request a brochure or book a site visit.</p>
<h2>How We Use Your Information</h2><p>Your information is used to:</p>
<ul><li>Respond to your inquiries.</li><li>Share project details, floor plans and brochures.</li><li>Schedule site visits at The Stories, Naranpura.</li><li>Provide updates about availability.</li></ul>
<h2>Information Security</h2><p>We take reasonable measures to protect your personal information and do not sell your personal data to third parties.</p>
<h2>Cookies</h2><p>Our website may use cookies or analytics tools to improve user experience and measure website performance.</p>
<h2>Third-Party Links</h2><p>We are not responsible for the privacy practices of external websites linked from our website (such as video or map links).</p>
<h2>Contact Us</h2><p>For any privacy-related questions, please contact our team at <a href="${TEL}">${PHONE}</a> or <a href="${MAILTO}">${e(EMAIL)}</a>.</p>
<p>The Stories by ${e(DEVELOPER)} – All Rights Reserved.</p>`);

  legal('terms.html', 'Terms & Conditions', 'Terms and Conditions for using The Stories website, including accuracy of information, RERA compliance, inquiries and governing law.', `
<p class="lead">By accessing The Stories website, you agree to the following terms and conditions.</p>
<h2>Website Information</h2><p>All project details, images, videos, floor plans and specifications are provided for general information and presentation purposes only, and do not constitute an offer or contract.</p>
<h2>Accuracy &amp; RERA</h2><p>Project details, dimensions, specifications and availability are subject to official RERA documentation (${RERA}, www.gujrera.gujarat.gov.in) and applicable approvals.</p>
<h2>Inquiries</h2><p>Submitting an inquiry or site-visit request does not guarantee property booking or allotment.</p>
<h2>Intellectual Property</h2><p>All website content, renders, logos, graphics and designs belong to their respective owners. Unauthorized copying or reproduction is prohibited.</p>
<h2>External Links</h2><p>We are not responsible for the content or services provided by third-party websites.</p>
<h2>Limitation of Liability</h2><p>The developer shall not be responsible for temporary website interruptions or reliance on illustrative website content, subject to applicable law.</p>
<h2>Governing Law</h2><p>These terms are governed by the applicable laws of India and Gujarat RERA regulations.</p>
<h2>Contact Us</h2><p>For any questions regarding these terms, please contact our team at <a href="${TEL}">${PHONE}</a> or <a href="${MAILTO}">${e(EMAIL)}</a>.</p>
<p>The Stories by ${e(DEVELOPER)} – All Rights Reserved.</p>`);

  // ----- 404, sitemap.xml, robots.txt -----
  page('404.html', 'Page not found | The Stories', 'This page could not be found.',
    banner('Page not found', 'The page you are looking for has moved. Explore our floor plans, HTML sitemap, or get in touch.', 'the-stories-exterior-dusk', 'Not found') + ctaBand(),
    { robots: 'noindex, follow', sd: false });

  const pages = ['', 'project.html', 'floor-plans.html', 'amenities.html', 'location.html', 'gallery.html', 'contact.html', 'sitemap.html', 'privacy.html', 'terms.html'];
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    join(pages, (p) => `  <url><loc>${SITE}/${p}</loc><lastmod>${today}</lastmod></url>\n`) + '</urlset>\n');
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
}

// ---------- assets, CSS and JS ----------
function copyAssets() {
  fs.cpSync(path.join(SRC, 'assets'), path.join(OUT, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(SRC, 'site.webmanifest'), path.join(OUT, 'site.webmanifest'));
  const htaccess = path.join(ROOT, 'deploy', '.htaccess');
  if (fs.existsSync(htaccess)) fs.copyFileSync(htaccess, path.join(OUT, '.htaccess'));
  else console.warn('deploy/.htaccess is missing: keep the .htaccess that is already on the server');
}

async function minify() {
  fs.mkdirSync(path.join(OUT, 'css'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'js'), { recursive: true });
  const css = fs.readFileSync(path.join(SRC, 'css', 'style.css'), 'utf8');
  const js = fs.readFileSync(path.join(SRC, 'js', 'main.js'), 'utf8');
  let minCss = css, minJs = js;
  try { minCss = require('csso').minify(css).css; } catch { console.warn('csso not installed (npm install): CSS copied unminified'); }
  try { minJs = (await require('terser').minify(js, { compress: true, mangle: true })).code; } catch { console.warn('terser not installed (npm install): JS copied unminified'); }
  fs.writeFileSync(path.join(OUT, 'css', 'style.min.css'), minCss);
  fs.writeFileSync(path.join(OUT, 'js', 'main.min.js'), minJs);
  assetVersion = crypto.createHash('sha256').update(minCss + minJs).digest('hex').slice(0, 10);
  console.log(`css ${css.length} -> ${minCss.length} bytes, js ${js.length} -> ${minJs.length} bytes`);
}

(async () => {
  const t = Date.now();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  copyAssets();
  await minify();
  build();
  console.log(`Built ${built.length} pages into dist/ in ${Date.now() - t} ms`);
})().catch((err) => { console.error(err); process.exit(1); });
