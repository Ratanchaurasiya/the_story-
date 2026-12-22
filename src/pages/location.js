'use strict';
const { MAPS } = require('../data/site');
const { NEARBY } = require('../data/content');
const { e, join } = require('../templates/utils');
const { ic } = require('../templates/icons');
const { banner, ctaBand, secHead, zoomLink, proximity } = require('../templates/components');

module.exports = (page) => {
  const loc = banner('Location', 'Naranpura, Ahmedabad', 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar (Naranpura) Sports Complex.', 'the-stories-facade-luxury', 'Location') + `
<section class="section loc">
  <div class="wrap loc-layout">
    <figure class="loc-map reveal">${zoomLink('the-stories-location-map', 'Location map showing The Stories near Naranpura Sports Complex, Jain Derasar, Temples and 132 Ft Ring Road', 'Location map of The Stories, Naranpura', 'loc', '(min-width: 980px) 45vw, 100vw', { hint: true })}
      <a href="${MAPS}" target="_blank" rel="noopener" class="btn btn-forest map-btn">${ic('map')} Open in Google Maps</a></figure>
    <div class="reveal">
      <p class="eyebrow">Prime Neighbourhood</p>
      <h2>Heart of Naranpura</h2>
      <p>Located at one of Ahmedabad’s most established and peaceful residential pockets — close to temples, Jain Derasars, sports complexes, and top schools.</p>
      ${proximity(undefined, true)}
    </div>
  </div>
</section>

<section class="section nearby tint">
  <div class="wrap">
    ${secHead('Neighbourhood', 'Everything Around You')}
    <div class="nearby-grid">${join(NEARBY, ([t, i, pts]) => `<article class="card reveal">${ic(i)}<h3>${e(t)}</h3><ul>${join(pts, ([k, v]) => `<li>${k ? `<b>${e(k)}:</b> ` : ''}${e(v)}</li>`)}</ul></article>`)}</div>
  </div>
</section>
` + ctaBand('Visit the Naranpura site', 'Book a site visit and we will share exact Google Maps directions to The Stories.');
  page('location.html', 'Location & Connectivity | The Stories, Naranpura Ahmedabad',
    'The Stories location near Naranpura Sports Complex & Shree Natvar Pushti Sadan Haveli: close to Jain Derasars, Krishna Temple, 132 Ft Ring Road & schools.', loc);
};
