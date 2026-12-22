'use strict';
const { SPECS, AMENITIES } = require('../data/content');
const { e, pad2, join } = require('../templates/utils');
const { ic } = require('../templates/icons');
const { pic } = require('../templates/image');
const { banner, ctaBand, secHead } = require('../templates/components');

module.exports = (page) => {
  const am = banner('Amenities & Specifications', 'Life at The Stories', 'Thoughtful luxury, private foyers, and premium specifications in every residence.', 'the-stories-balcony-view', 'Amenities') + `
<section class="section amen-list">
  <div class="wrap">
    ${join(AMENITIES, ([a, t, img, d, i], k) => `<article class="amen-row${k % 2 ? ' rev' : ''} reveal" id="${a}">
      <figure>${pic(img, t, '(min-width: 980px) 55vw, 100vw')}</figure>
      <div class="amen-text"><span class="amen-no" aria-hidden="true">${pad2(k + 1)}</span>${ic(i)}<h2>${e(t)}</h2><p>${e(d)}</p></div>
    </article>`)}
  </div>
</section>

<section class="section features-sec theme-dark" id="specifications">
  <div class="wrap">
    ${secHead('Specifications', 'Built to Highest Standards', 'Premium quality materials and finishes across every residence.')}
    <div class="feature-cards">${join(SPECS, ([t, i, pts]) => `<article class="fcard reveal">${ic(i)}<h3>${e(t)}</h3><ul>${join(pts, (x) => `<li>${e(x)}</li>`)}</ul></article>`)}</div>
  </div>
</section>
` + ctaBand();
  page('amenities.html', 'Amenities & Specifications | The Stories, Naranpura',
    'Amenities & specifications at The Stories, Naranpura: personal lift, 2 car parkings, indoor games, gym, lifetime free electricity, vitrified flooring & granite kitchen.', am);
};
