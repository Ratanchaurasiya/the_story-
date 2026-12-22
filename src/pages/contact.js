'use strict';
const { PHONE, TEL, WA, ADDRESS, RERA, DEVELOPER, MAPS } = require('../data/site');
const { e } = require('../templates/utils');
const { ic, waIcon } = require('../templates/icons');
const { bro, banner, zoomLink, enquiryForm } = require('../templates/components');

module.exports = (page) => {
  const ct = banner('Contact & Site Visit', 'Connect With Us', 'Limited to 26 families. Early buyers always get the best choices.', 'the-stories-master-bedroom', 'Contact') + `
<section class="section contact theme-dark">
  <div class="wrap contact-layout">
    <div class="contact-info reveal">
      <p class="eyebrow">${e(DEVELOPER)}</p>
      <h2>Visit The Stories</h2>
      <ul class="contact-list">
        <li>${ic('phone')}<div><small>Call for Site Visit</small><a href="${TEL}">${PHONE}</a></div></li>
        <li>${ic('pin')}<div><small>Site Address</small><span>${ADDRESS}</span></div></li>
        <li>${ic('shield')}<div><small>RERA Registration</small><span>${RERA} (gujrera.gujarat.gov.in)</span></div></li>
        <li>${ic('clock')}<div><small>Site Visits</small><span>Monday – Sunday, 10:00 AM – 7:00 PM</span></div></li>
      </ul>
      <div class="btn-row contact-actions">
        <a class="btn btn-whatsapp" href="${WA}" target="_blank" rel="noopener">${waIcon()} WhatsApp us</a>
        ${bro('View Brochure', 'btn btn-ghost-light')}
        <a class="btn btn-ghost-light" href="${MAPS}" target="_blank" rel="noopener">${ic('map')} Google Maps</a>
      </div>
      <figure class="contact-map">${zoomLink('the-stories-location-map', 'Location map to The Stories, Naranpura', 'Location map of The Stories', 'c', '(min-width: 980px) 420px, 100vw')}</figure>
    </div>
    <div class="reveal">${enquiryForm()}</div>
  </div>
</section>
`;
  page('contact.html', 'Contact & Site Visit | The Stories, Naranpura Ahmedabad',
    'Book a site visit to The Stories near Naranpura Sports Complex, Ahmedabad. Call +91 98985 54542, WhatsApp, or submit an enquiry for 3 BHK & 4 BHK Duplex.', ct);
};
