'use strict';
/** Page shell: <head>, header, footer, dialogs and structured data. */
const { SITE, LEADS_API, PROJECT_KEY, GTM_ID, GSC_VERIFY, PHONE, TEL, WA, ADDRESS, RERA, DEVELOPER, MAPS, PROJECT_VIDEO, SAMPLE_VIDEO, LOGO, APP_ICON, OG_IMG, OG_ALT, HOME_OG } = require('../data/site');
const { NAV } = require('../data/content');
const { e, join } = require('./utils');
const { ic, waIcon } = require('./icons');
const { bro } = require('./components');

/** CSS / JS URLs; build.js appends a content hash (?v=) so long-cached files refresh on every deploy. */
const BUNDLE = { css: 'css/style.min.css', js: 'js/main.min.js' };
const setBundleUrls = (urls) => Object.assign(BUNDLE, urls);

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
<script>document.documentElement.classList.add('js')</script>
<title>${e(title)}</title>
<meta name="robots" content="${robots}">
${verify}${gtm}<meta name="description" content="${e(desc)}">
<meta name="theme-color" content="#004724">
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
<link rel="preload" href="assets/fonts/playfair.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/jost.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="${BUNDLE.css}">
`;
}

function header(page) {
  const links = join(NAV, ([h, t]) => `<a href="${h}"${h === page ? ' aria-current="page" class="active"' : ''}>${t}</a>`);
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header${page !== 'index.html' ? ' solid' : ''}" id="top">
  <div class="wrap header-inner">
    <a href="index.html" class="brand" aria-label="The Stories home"><img src="${LOGO}" width="210" height="54" alt="The Stories"></a>
    <nav class="nav" id="nav" aria-label="Main">
      ${links}
      <div class="nav-extra"><a href="${TEL}" class="nav-phone">${ic('phone')} ${PHONE}</a>${bro('View Brochure', 'btn btn-gold btn-block')}</div>
    </nav>
    <a href="${TEL}" class="header-phone" aria-label="Call ${PHONE}">${ic('phone')}<span>${PHONE}</span></a>
    ${bro('Brochure', 'header-brochure')}
    <a href="contact.html" class="btn btn-gold btn-sm header-cta">Book a Site Visit</a>
    <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>
</header>
`;
}

const footer = () => `<footer class="site-footer theme-dark">
  <div class="wrap footer-grid">
    <div class="f-brand">
      <img src="${LOGO}" width="210" height="54" alt="The Stories" class="footer-logo" loading="lazy" decoding="async">
      <p class="footer-tag">26 Families · 26 Stories</p>
      <p class="f-quote">Pure residential 3 BHK Palatial Living &amp; 4 BHK Duplex Penthouses in Naranpura, Ahmedabad.</p>
    </div>
    <div>
      <h3>Project by</h3>
      <p class="f-dev">${e(DEVELOPER)}</p>
      <p><a href="${TEL}">${PHONE}</a><br>${ADDRESS}<br>RERA No.: ${RERA}</p>
      <a class="f-map" href="${MAPS}" target="_blank" rel="noopener">${ic('map')} Open in Google Maps</a>
    </div>
    <div>
      <h3>Explore</h3>
      <ul>${join(NAV.slice(1), ([h, t]) => `<li><a href="${h}">${t}</a></li>`)}<li><a href="sitemap.html">HTML Sitemap</a></li></ul>
    </div>
    <div>
      <h3>Resources &amp; Legal</h3>
      <ul>
        <li>${bro('View Official Brochure', 'link-btn', false)}</li>
        <li><a href="${PROJECT_VIDEO}" target="_blank" rel="noopener">The Stories Project Video</a></li>
        <li><a href="${SAMPLE_VIDEO}" target="_blank" rel="noopener">Sample House Video</a></li>
        <li><a href="privacy.html">Privacy Policy</a></li>
        <li><a href="terms.html">Terms &amp; Conditions</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>Images shown are architectural renders and artistic impressions for representation only. RERA No.: ${RERA}.</p>
    <p>© <span id="year">2026</span> ${e(DEVELOPER)}. All rights reserved.</p>
  </div>
</footer>
<nav class="mobile-bar" aria-label="Quick contact">
  <a href="${TEL}">${ic('phone')}Call</a>
  <a href="${WA}" target="_blank" rel="noopener">${waIcon()}WhatsApp</a>
  <a href="contact.html" class="mb-primary">Book Visit</a>
</nav>
<a class="wa-float" href="${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${waIcon('')}</a>
<div class="bro-modal" id="brochure-modal" role="dialog" aria-modal="true" aria-labelledby="bro-title" hidden>
  <div class="bro-card">
    <button type="button" class="bro-close" aria-label="Close">×</button>
    <p class="eyebrow">The Stories · Naranpura</p>
    <h2 id="bro-title">Get Your Official Brochure</h2>
    <p class="bro-sub">Please share your contact details to explore The Stories brochure and floor plans.</p>
    <form class="bro-form" id="brochure-form" novalidate data-api="${LEADS_API}" data-project="${PROJECT_KEY}">
      <div class="field"><label for="b-name">Full Name <span class="req" aria-hidden="true">*</span></label><input id="b-name" name="fullName" autocomplete="name" required aria-describedby="b-name-err"><small class="err-msg" id="b-name-err"></small></div>
      <div class="field"><label for="b-phone">Contact Number <span class="req" aria-hidden="true">*</span></label><input id="b-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile, e.g. 98985 54542" required aria-describedby="b-phone-err"><small class="err-msg" id="b-phone-err"></small></div>
      <div class="field"><label for="b-email">Email Address <small class="opt">(optional)</small></label><input id="b-email" name="email" type="email" autocomplete="email" aria-describedby="b-email-err"><small class="err-msg" id="b-email-err"></small></div>
      <div class="field"><label for="b-msg">Message / Configuration <small class="opt">(optional)</small></label><textarea id="b-msg" name="message" rows="3" maxlength="300" placeholder="3 BHK Palatial Living or 4 BHK Duplex..."></textarea></div>
      <button type="submit" class="btn btn-gold btn-block">Submit &amp; Open Brochure</button>
      <p class="form-status" role="status" aria-live="polite"></p>
      <p class="form-note">By submitting, you agree to be contacted about The Stories. See our <a href="privacy.html" class="link-privacy">Privacy Policy</a> and <a href="terms.html" class="link-terms">Terms &amp; Conditions</a>.</p>
    </form>
  </div>
</div>
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" hidden>
  <button type="button" class="lb-btn lb-close" aria-label="Close">×</button>
  <button type="button" class="lb-btn lb-prev" aria-label="Previous image">‹</button>
  <figure><img alt=""><figcaption class="lb-caption"></figcaption></figure>
  <button type="button" class="lb-btn lb-next" aria-label="Next image">›</button>
</div>
<script src="${BUNDLE.js}" defer></script>
</body>
</html>
`;

// ---------- structured data ----------
const LABELS = Object.fromEntries([...NAV, ['sitemap.html', 'HTML Sitemap'], ['privacy.html', 'Privacy Policy'], ['terms.html', 'Terms & Conditions']]);
const ORG = {
  '@type': 'Organization',
  '@id': SITE + '/#org',
  name: DEVELOPER,
  telephone: '+91-98985-54542',
  url: SITE + '/',
  logo: SITE + '/' + APP_ICON,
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

/** Full HTML document for one page. */
function renderPage(name, title, desc, body, { preload = '', schema = null, robots = 'index, follow, max-image-preview:large', sd = true } = {}) {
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
  s += '</head>\n<body>\n' + header(name) + '<main id="main">\n' + body + '\n</main>\n' + footer();
  return s.replaceAll('href="index.html"', 'href="./"');
}

module.exports = { renderPage, setBundleUrls };
