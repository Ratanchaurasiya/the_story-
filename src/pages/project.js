'use strict';
const { PHONE, TEL, ADDRESS, RERA, DEVELOPER, PROJECT_VIDEO } = require('../data/site');
const { GLANCE } = require('../data/content');
const { e, join } = require('../templates/utils');
const { ic } = require('../templates/icons');
const { pic } = require('../templates/image');
const { bro, banner, ctaBand, secHead, whyList, valueCards } = require('../templates/components');

module.exports = (page) => {
  const project = banner('About The Stories', '26 Families · 26 Stories', 'A pure residential landmark of 26 exclusive homes near Naranpura Sports Complex, Ahmedabad.', 'the-stories-exterior-day', 'Project') + `
<section class="section intro">
  <div class="wrap split">
    <div class="reveal">
      <p class="eyebrow">Overview</p>
      <h2>More Than a Landmark. It’s a Promise.</h2>
      <p class="lead">Designed for families who want privacy, luxury, and premium living at one of Ahmedabad’s most prime locations.</p>
      <p>With only 2 units per floor and a personal lift opening directly into your foyer, The Stories offers unmatched tranquility. Every 3 BHK home is planned with 3 master bedrooms, a separate L-shape kitchen with wash yard, standing balconies, and full-height glass windows.</p>
      <blockquote class="quote">“Some roads lead you outward – to destinations. Others invite you inward – to a quieter world.”</blockquote>
    </div>
    <figure class="arch-media reveal">${pic('the-stories-facade-luxury', 'Architectural facade detail of The Stories showing brick and glass balconies', '(min-width: 980px) 40vw, 100vw')}</figure>
  </div>
</section>

<section class="section glance theme-dark">
  <div class="wrap glance-grid">
    <div class="reveal">
      <p class="eyebrow">At a glance</p>
      <h2>Project Facts</h2>
      <p>Verified specifications and project details from the official The Stories brochure.</p>
      <div class="btn-row">${bro('View Brochure')}<a href="${PROJECT_VIDEO}" target="_blank" rel="noopener" class="btn btn-ghost-light">${ic('play')} Project Video</a></div>
    </div>
    <dl class="facts reveal">${join(GLANCE, ([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`)}</dl>
  </div>
</section>

<section class="section why">
  <div class="wrap">
    ${secHead('Project highlights', 'Why The Stories?', 'Pure residential living crafted for 26 families.')}
    ${whyList()}
  </div>
</section>

<section class="section value tint">
  <div class="wrap">
    ${secHead('Exclusive Value', 'Designed for Generations')}
    ${valueCards()}
  </div>
</section>

<section class="section dev">
  <div class="wrap split">
    <figure class="reveal shadow-media">${pic('the-stories-exterior-dusk', 'The Stories dusk architectural elevation', '(min-width: 980px) 50vw, 100vw')}</figure>
    <div class="reveal">
      <p class="eyebrow">Project By</p>
      <h2>${e(DEVELOPER)}</h2>
      <p>Visit The Stories site near Veer Savarkar (Naranpura) Sports Complex or connect with our team to experience the sample house and floor plans.</p>
      <ul class="contact-list">
        <li>${ic('phone')}<a href="${TEL}">${PHONE}</a></li>
        <li>${ic('pin')}<span>${ADDRESS}</span></li>
        <li>${ic('shield')}<span>RERA No.: ${RERA}</span></li>
      </ul>
    </div>
  </div>
</section>
` + ctaBand();
  page('project.html', 'About The Project | The Stories, Naranpura Ahmedabad',
    'Overview of The Stories by Urban Edge Buildcon (RERA RAA17503): 26 pure residential 3 BHK & 4 BHK Duplex units in Naranpura with 2 units per floor & personal lift.', project);
};
