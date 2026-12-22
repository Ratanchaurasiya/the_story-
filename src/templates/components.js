'use strict';
/** Reusable page building blocks. Each returns an HTML string. */
const { LEADS_API, PROJECT_KEY, PHONE, TEL, BROCHURE } = require('../data/site');
const { HIGHLIGHTS, VALUE, PROXIMITY, VIDEOS } = require('../data/content');
const { e, join } = require('./utils');
const { ic, waIcon } = require('./icons');
const { pic, fullImg } = require('./image');

/** Brochure button: js/main.js asks for name + mobile first, then opens the official brochure. */
const bro = (label, cls = 'btn btn-gold', icon = true) =>
  `<button type="button" class="${cls}" data-brochure="view" data-file="${e(BROCHURE)}" data-name="The-Stories-Brochure.pdf">${icon ? ic('eye') + ' ' : ''}${label}</button>`;

/** Inner-page hero: background image (the page's LCP), breadcrumb, eyebrow, title and intro. */
const banner = (title, eyebrow, sub, img, crumbs) => `<section class="page-banner theme-dark">
  ${pic(img, '', '100vw', false, 'banner-img')}
  <div class="banner-shade"></div>
  <div class="wrap banner-content">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">${e(crumbs)}</span></nav>
    <p class="eyebrow">${e(eyebrow)}</p>
    <h1>${e(title)}</h1>
    <p class="banner-sub">${e(sub)}</p>
  </div>
</section>
`;

/** Closing call-to-action band shown at the end of most pages. */
const ctaBand = (title = 'Limited to 26 Families — If You Wait, You’ll Miss It.', text = 'Early buyers always get the best choices. Connect now for a private site visit near Naranpura Sports Complex.') => `<section class="cta-band theme-dark">
  <div class="wrap cta-inner">
    <div><h2>${e(title)}</h2><p>${e(text)}</p></div>
    <div class="cta-actions"><a href="contact.html" class="btn btn-gold">Book a Site Visit</a><a href="${TEL}" class="btn btn-ghost-light">${ic('phone')} ${PHONE}</a></div>
  </div>
</section>
`;

/** Centred section heading. The eyebrow colour follows the section theme (light / .theme-dark). */
const secHead = (eyebrow, title, sub = '') =>
  `<div class="section-head reveal"><p class="eyebrow">${e(eyebrow)}</p>` +
  `<h2>${e(title)}</h2>` + (sub ? `<p class="lead">${e(sub)}</p>` : '') + '</div>';

const whyList = () => `<ul class="why-grid">${join(HIGHLIGHTS, ([t, d, i]) => `<li class="reveal">${ic(i)}<h3>${e(t)}</h3><p>${e(d)}</p></li>`)}</ul>`;

const valueCards = () => `<div class="value-grid">${join(VALUE, ([t, pts, i]) => `<article class="card reveal">${ic(i)}<h3>${e(t)}</h3><ul>${join(pts, (x) => `<li>${e(x)}</li>`)}</ul></article>`)}</div>`;

/** Image that opens full size in the lightbox (js/main.js). Images with the same group page together. */
const zoomLink = (img, alt, caption, group, sizes, { cls = '', hint = false, label = false } = {}) =>
  `<a href="${fullImg(img)}" class="lightbox-link${cls ? ' ' + cls : ''}" data-group="${group}" data-caption="${e(caption)}">${pic(img, alt, sizes)}` +
  (label ? `<span>${e(caption)}</span>` : '') + (hint ? '<span class="zoom-hint">Tap to enlarge</span>' : '') + '</a>';

/** Two linked video thumbnails: items = [[VIDEOS key, image, alt], ...]. */
const videoCards = (items) => `<div class="video-cards">${join(items, ([key, img, alt]) => {
  const [url, title, label] = VIDEOS[key];
  return `
      <a href="${url}" target="_blank" rel="noopener" class="video-card reveal">
        ${pic(img, alt, '(min-width: 900px) 48vw, 100vw')}
        <span class="play-badge">${ic('play')}</span>
        <span class="video-card-body"><strong>${e(title)}</strong><span>${ic('play')} ${e(label)}</span></span>
      </a>`;
})}
    </div>`;

/** Landmark list. bars=true adds a relative-distance bar per row (location page). */
const proximity = (count = PROXIMITY.length, bars = false) => `<ul class="proximity${bars ? ' with-bars' : ''}">${join(PROXIMITY.slice(0, count), ([place, when, pct]) =>
  `<li><span>${e(place)}</span>${bars ? `<span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span>` : ''}<b>${e(when)}</b></li>`)}</ul>`;

/** Site-visit enquiry form (contact.html). Field names follow the leads API contract in js/main.js. */
const enquiryForm = () => `<form class="enquiry" id="enquiry-form" novalidate data-api="${LEADS_API}" data-project="${PROJECT_KEY}">
  <div class="form-head">
    <p class="eyebrow">Enquiry Form</p>
    <h2>Book Your Site Visit Today</h2>
    <p>Early buyers always get the best choices. We call back promptly.</p>
  </div>
  <fieldset class="req-type">
    <legend>I'd like to</legend>
    <label><input type="radio" name="inquiryType" value="Site Visit" checked> Book a site visit</label>
    <label><input type="radio" name="inquiryType" value="Call Back"> Get a call back</label>
    <label><input type="radio" name="inquiryType" value="General Enquiry"> Ask a question</label>
  </fieldset>
  <div class="field"><label for="f-name">Full Name <span class="req" aria-hidden="true">*</span></label><input id="f-name" name="fullName" type="text" autocomplete="name" placeholder="e.g. Rajesh Patel" required minlength="2"></div>
  <div class="field"><label for="f-phone">Mobile Number <span class="req" aria-hidden="true">*</span></label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91 98985 54542" required></div>
  <button type="button" class="req-toggle" aria-expanded="true" aria-controls="extra-fields"><span>Hide additional requirements</span>${ic('chevron')}</button>
  <div class="extra-fields" id="extra-fields">
    <div class="field"><label for="f-email">Email Address</label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="name@example.com"></div>
    <div class="field"><label for="f-size">Residence Type</label>
      <select id="f-size" name="configuration">
        <option value="">Any (3 BHK or 4 BHK Duplex)</option>
        <option value="3 BHK Palatial Living">3 BHK Palatial Living</option>
        <option value="4 BHK Duplex Penthouse">4 BHK Duplex Penthouse</option>
      </select>
    </div>
    <div class="field"><label for="f-date">Preferred Site Visit Date</label><input id="f-date" name="visitDate" type="date"></div>
    <div class="field"><label for="f-facing">Floor Preference</label>
      <select id="f-facing" name="facing">
        <option value="">Any floor</option>
        <option value="Lower Floors (1st - 3rd)">Lower Floors (1st – 3rd)</option>
        <option value="Middle Floors (4th - 5th)">Middle Floors (4th – 5th)</option>
        <option value="Penthouse Duplex (6th - 7th)">Penthouse Duplex (6th – 7th)</option>
      </select>
    </div>
    <div class="field field-full"><label for="f-msg">Message / Requirements</label><textarea id="f-msg" name="message" rows="2" maxlength="300" placeholder="Preferred unit, floor, or site visit questions..."></textarea></div>
  </div>
  <p class="form-note">By submitting, you agree to be contacted about The Stories. See our <a href="privacy.html" class="link-privacy">Privacy Policy</a> and <a href="terms.html" class="link-terms">Terms &amp; Conditions</a>.</p>
  <div class="form-actions">
    <button type="submit" class="btn btn-submit">${ic('send')} <span>Confirm Site Visit</span></button>
    <button type="button" class="btn btn-wa-outline" id="wa-submit">${waIcon()} <span>Send via WhatsApp</span></button>
  </div>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`;

module.exports = { bro, banner, ctaBand, secHead, whyList, valueCards, zoomLink, videoCards, proximity, enquiryForm };
