import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'src');
const A = path.join(SRC, 'assets', 'images');

// ---------- site settings ----------
export const SITE = (process.env.SITE_URL || 'https://thestories.propkingrealty.co.in').replace(/\/+$/, '');
export const LEADS_API = (process.env.LEADS_API || 'https://api.propkingrealty.co.in').replace(/\/+$/, '');
export const PROJECT_KEY = process.env.PROJECT_KEY || 'the-stories-naranpura';
export const GTM_ID = process.env.GTM_ID || '';
export const GSC_VERIFY = process.env.GSC_VERIFY || '';

export const PHONE = process.env.PHONE || '+91 9898 5 5454 2';
export const TEL = 'tel:' + PHONE.replace(/[^+\d]/g, '');
export const EMAIL = process.env.EMAIL || 'naranpuraofficial@gmail.com';
export const MAILTO = 'mailto:' + EMAIL;
export const WA_NUM = process.env.WHATSAPP_NUMBER || PHONE.replace(/\D/g, '');
export const WA_MSG = process.env.WHATSAPP_MESSAGE || "Hi, I'm interested in The Stories, Naranpura (3 BHK & 4 BHK Duplex).";
export const WA = 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(WA_MSG);
export const ADDRESS = process.env.ADDRESS || 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar (Naranpura) Sports Complex, Naranpura, Ahmedabad, Gujarat 380063';
export const RERA = process.env.RERA || 'RAA17503';
export const DEVELOPER = process.env.DEVELOPER || 'Urban Edge Buildcon';
export const MAPS = process.env.MAPS_URL || 'https://maps.app.goo.gl/Kha4R12j9wo4GKWB8';
export const MAPS_EMBED = process.env.MAPS_EMBED_URL || 'https://www.google.com/maps?q=Shree%20Natvar%20Pushti%20Sadan%20Haveli%2C%20Naranpura%2C%20Ahmedabad%2C%20Gujarat%20380063&t=&z=16&ie=UTF8&iwloc=&output=embed';
export const BROCHURE = process.env.BROCHURE_URL || 'https://rebrand.ly/le9fszl';
export const PROJECT_VIDEO = process.env.PROJECT_VIDEO_URL || 'https://drive.google.com/file/d/1y-WeSeRMh9ji-Zfjee6DMVnC9l7hmI9T/view';
export const SAMPLE_VIDEO = process.env.SAMPLE_VIDEO_URL || 'https://drive.google.com/file/d/1pF7k42j4mvSRER371S5Hu1KOAbdQAlSe/view';

export const OG_IMG = SITE + '/assets/images/the-stories-og.jpg';
export const OG_ALT = 'The Stories – 26 Exclusive 3 BHK & 4 BHK Duplex Residences in Naranpura, Ahmedabad';
export const HOME_OG = [
  'The Stories – 3 BHK Palatial Living & 4 BHK Duplex in Naranpura, Ahmedabad',
  '26 Families – 26 Stories. Pure residential living with only 2 units per floor, personal lift access, 2 allotted car parkings, 3 master bedrooms & separate kitchen concept near Naranpura Sports Complex.',
  '26 exclusive 3 BHK & 4 BHK Duplex residences near Naranpura Sports Complex, Ahmedabad. Personal lift, 2 car parkings & pure residential living.',
];

export const assetVersion = (() => {
  try {
    const css = fs.readFileSync(path.join(SRC, 'css', 'style.css'), 'utf8');
    const js = fs.readFileSync(path.join(SRC, 'js', 'main.js'), 'utf8');
    return crypto.createHash('sha256').update(css + js).digest('hex').slice(0, 8);
  } catch {
    return '1';
  }
})();

export const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
export const join = (arr, fn) => arr.map(fn).join('');

// ---------- data ----------
export const HIGHLIGHTS = [
  ['Pure Residence', 'A 100% pure residential project crafted exclusively for 26 discerning families.', 'home'],
  ['Only 2 Units Per Floor', 'Maximum privacy, natural light, and cross-ventilation with just two residences per floor.', 'grid'],
  ['Personal Lift Access', 'Private lift opening directly into your personal foyer for effortless everyday living.', 'building'],
  ['2 Allotted Car Parkings', 'Dedicated two-car parking allotted for every family with smooth cellar and ground access.', 'card'],
  ['3 Master Bedrooms', 'Generously proportioned master bedrooms with standing balconies and walk-in wardrobe space.', 'users'],
  ['Separate Kitchen Concept', 'Thoughtful L-shape kitchen with dedicated wash yard, dining space, and pooja niche.', 'leaf'],
  ['Lifetime Free Electricity', 'Sustainable residential planning featuring lifetime free electricity as highlighted in the brochure.', 'bolt'],
  ['Temples & Derasars Nearby', 'Beside Shree Natvar Pushti Sadan Haveli and close to Jain Derasars & Krishna Temples.', 'temple'],
];

export const HIGHLIGHT_ICONS = ['home', 'grid', 'lift', 'car', 'bed', 'pot', 'bolt', 'temple'];

export const VALUE = [
  ['26 Families – 26 Stories', ['Low-density living with only 26 exclusive residences.', 'A warm, like-minded neighbourhood in prime Naranpura.'], 'users'],
  ['Prime Naranpura Address', ['Near Veer Savarkar (Naranpura) Sports Complex.', 'Seamless access to 132 Ft Ring Road & S.G. Highway.'], 'pin'],
  ['Architectural Craftsmanship', ['Full-height glass windows and wide airy balconies.', 'Developed by Urban Edge Buildcon (RERA: RAA17503).'], 'shield'],
  ['Limited Inventory', ['Premium residences like this are rare in Naranpura.', 'Early buyers get the best floor and unit choices.'], 'chart'],
];

export const SPECS = [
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

export const NEARBY = [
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

export const PROXIMITY = [
  ['Shree Natvar Pushti Sadan Haveli', 'Beside'],
  ['Veer Savarkar (Naranpura) Sports Complex', 'Walkable'],
  ['5 Temples & Jain Derasars', 'In the vicinity'],
  ['132 Ft Ring Road & Gaurav Path', 'Minutes away'],
  ['Tripada & Gyanjyot Schools', 'Nearby'],
  ['Chanakyapuri Flyover & S.G. Highway', 'Quick access'],
];

export const PLANS = [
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

export const ICONS = {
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
export const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

export const bro = (label, cls) =>
  `<button type="button" class="${cls}" data-brochure="view" data-file="${e(BROCHURE)}" data-name="The-Stories-Brochure.pdf">${label}</button>`;

export const field = (id, label, control, validated = true) =>
  `<div class="field"><label for="${id}">${label}</label>${control}${validated ? `<small class="err-msg" id="${id}-err"></small>` : ''}</div>`;

// ---------- images ----------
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
export const size = (name) => (_sz[name] ||= jpegSize(path.join(A, name)));
export const has = (name) => fs.existsSync(path.join(A, name));

export function pic(base, alt, sizes = '100vw', lazy = true, cls = '') {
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

export const NAV = [
  ['index.html', 'Home'],
  ['project.html', 'Project'],
  ['floor-plans.html', 'Floor Plans'],
  ['amenities.html', 'Amenities'],
  ['location.html', 'Location'],
  ['gallery.html', 'Gallery'],
  ['contact.html', 'Contact'],
];

export const LOGO = `<a href="./" class="logo" aria-label="The Stories home"><img src="assets/images/the-stories-logo-dark.png" alt="The Stories" class="stories-logo"></a>`;
export const LOGO_LIGHT = `<a href="./" class="logo" aria-label="The Stories home"><img src="assets/images/the-stories-logo-light.png" alt="The Stories" class="stories-logo"></a>`;
export const ADVAITYA_LOGO = (cls = 'advaitya-logo') => `<img src="assets/images/advaitya-logo.png" alt="Advaitya Projects" class="${cls}" loading="lazy" decoding="async">`;
export const SEND_ICON = '<svg class="send-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>';
export const CHEVRON_ICON = '<svg class="chev-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>';
export const WA_ICON = '<svg class="wa-ic" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.7 2.7 0 0 0 .2-1.6c0-.1-.3-.2-.6-.4z"/></svg>';

export function headerInnerHtml(page) {
  const links = join(NAV, ([h, t]) => `<a href="${h === 'index.html' ? './' : h}"${h === page ? ' aria-current="page"' : ''}>${t}</a>`);
  return `<div class="wrap">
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
  </div>`;
}

export function footerHtml() {
  return `<footer class="footer">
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
</div>`;
}

// ---------- structured data & metadata ----------
export const LABELS = Object.fromEntries([...NAV, ['sitemap.html', 'HTML Sitemap'], ['privacy.html', 'Privacy Policy'], ['terms.html', 'Terms & Conditions']]);
export const ORG = {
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
export const WEBSITE = {
  '@type': 'WebSite',
  '@id': SITE + '/#website',
  url: SITE + '/',
  name: 'The Stories',
  inLanguage: 'en-IN',
  publisher: { '@id': SITE + '/#org' },
};

export function schemaJson(page, title, desc, schema = null) {
  const url = SITE + '/' + (page === 'index.html' ? '' : page);
  const graph = [ORG, WEBSITE, {
    '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description: desc,
    isPartOf: { '@id': SITE + '/#website' }, inLanguage: 'en-IN', primaryImageOfPage: OG_IMG,
  }];
  if (page !== 'index.html') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: LABELS[page] || title.split('|')[0].trim(), item: url },
      ],
    });
  }
  if (schema) graph.push(...schema);
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export function buildMetadata(page, title, desc, robots = 'index, follow, max-image-preview:large') {
  const canon = SITE + '/' + (page === 'index.html' ? '' : page);
  const [ogT, ogD, twD] = page === 'index.html' ? HOME_OG : [title, desc, desc];
  const noindex = robots.includes('noindex');
  return {
    title,
    description: desc,
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large' },
    ...(noindex ? {} : { alternates: { canonical: canon } }),
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'The Stories',
      title: ogT,
      description: ogD,
      url: canon,
      images: [{ url: OG_IMG, width: 1200, height: 630, alt: OG_ALT, type: 'image/jpeg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogT,
      description: twD,
      images: [{ url: OG_IMG, alt: OG_ALT }],
    },
  };
}

// ---------- reusable HTML blocks ----------
export const banner = (title, sub, img, crumbs) => `<section class="banner">
  ${pic(img, '', '100vw', false)}
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="./">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">${e(crumbs)}</span></nav>
    <h1>${e(title)}</h1>
    <p class="lead">${e(sub)}</p>
  </div>
</section>
`;

export const ctaBand = (title = 'Limited to 26 families.<br>If you wait, you’ll miss it.', text = 'Early buyers always get the best choices. Connect now for a private site visit near Naranpura Sports Complex.') => `<section class="cta">
  <div class="wrap">
    <div><h2>${title}</h2><p>${e(text)}</p></div>
    <div class="row"><a href="contact.html" class="btn gold">Book a site visit</a><a href="${TEL}" class="btn out-white">${ic('phone')} ${PHONE}</a></div>
  </div>
</section>
`;

export const googleMapEmbed = (cls = 'map') => `<figure class="${cls}"><iframe class="map-embed" src="${MAPS_EMBED}" title="Google Maps location of The Stories, Naranpura, Ahmedabad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></figure>`;

export const secHead = (title, sub = '') => `<div class="head reveal"><h2>${e(title)}</h2>${sub ? `<p class="lead">${e(sub)}</p>` : ''}</div>`;
export const more = (href, label) => `<p><a class="more" href="${href}">${label} ${ic('arrow')}</a></p>`;
export const table = (rows) => `<dl class="facts">${join(rows, ([k, v]) => `<div><dt>${e(k)}</dt><dd>${v}</dd></div>`)}</dl>`;
export const phoneLink = `<a href="${TEL}">${PHONE}</a>`;
export const emailLink = `<a href="${MAILTO}">${e(EMAIL)}</a>`;

export const zoom = (img, caption, group, inner, cls = '', attrs = '') =>
  `<a href="assets/images/${img}.jpg" class="lightbox-link ${cls}" data-group="${group}" data-caption="${e(caption)}"${attrs}>${inner}</a>`;

export const photoCard = (img, title, text, href) => `<a class="card reveal" href="${href}">
        <span class="photo">${pic(img, title, '(min-width: 561px) 33vw, 100vw')}</span>
        <h3>${e(title)}</h3><p>${e(text)}</p>
      </a>`;

export const galleryCell = ([cat, img, caption], group) => zoom(img, caption, group,
  `<span class="photo">${pic(img, caption, '(min-width: 861px) 33vw, 50vw')}</span><span class="caption">${e(caption)}</span>`,
  `cell${cat === 'plans' ? ' is-plan' : ''}`, ` data-cat="${cat}"`);

export const videoCard = (url, title, label, img) => `<a class="video reveal" href="#video-modal" data-video="${e(url)}" data-video-title="${e(title)}">
        <span class="photo">${pic(img, '', '(min-width: 561px) 50vw, 100vw')}<i>${ic('play')}</i></span>
        <h3>${e(title)}</h3><p>${e(label)}</p>
      </a>`;

export const videos = (title, sub = '') => `<section class="mist" id="videos">
  <div class="wrap">
    ${secHead(title, sub)}
    <div class="two">
      ${videoCard(PROJECT_VIDEO, 'The Stories project video', 'Watch project film', 'the-stories-exterior-dusk')}
      ${videoCard(SAMPLE_VIDEO, 'Sample house video tour', 'Watch sample house tour', 'the-stories-kitchen-living')}
    </div>
  </div>
</section>
`;

export const locationIntro = (_group, lead, buttons) => `<section>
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

export const planPanel = (p, i) => `<div class="plan${i ? '' : ' on'}" role="tabpanel" id="plan-${p.id}" aria-labelledby="tab-${p.id}">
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

export const FORM = `<form class="form enquiry-card" id="enquiry-form" novalidate data-api="${LEADS_API}" data-project="${PROJECT_KEY}">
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
