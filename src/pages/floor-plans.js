'use strict';
const { SAMPLE_VIDEO } = require('../data/site');
const { ic } = require('../templates/icons');
const { fullImg } = require('../templates/image');
const { bro, banner, ctaBand, zoomLink } = require('../templates/components');

module.exports = (page) => {
  const fp = banner('Floor & Unit Plans', 'The Stories Plans', 'Only 2 exclusive units per floor with personal lift & foyer access.', 'the-stories-exterior-dusk', 'Floor Plans') + `
<section class="section plan">
  <div class="wrap plan-layout">
    <figure class="plan-image reveal">
      ${zoomLink('the-stories-typical-floor-plan', 'Typical floor plan showing Block A and Block B with 2 units per floor and personal lifts', 'Typical Floor Plan (Only 2 Units Per Floor)', 'plan', '(min-width: 980px) 55vw, 100vw', { hint: true })}
    </figure>
    <div class="plan-notes reveal">
      <p class="eyebrow">Typical Floor Plan</p>
      <h2>2 Exclusive Units Per Floor</h2>
      <ul class="layout-list">
        <li>${ic('building')}<div><b>Personal Lift &amp; Foyer</b><span>11'-0" × 10'-0" personal foyer per unit with dedicated lift access</span></div></li>
        <li>${ic('home')}<div><b>3 BHK Palatial Units</b><span>Block A (101–501, 102–702) &amp; Block B (101–701, 102–502)</span></div></li>
        <li>${ic('users')}<div><b>3 Master Bedrooms</b><span>Every bedroom paired with attached toilet &amp; standing balcony</span></div></li>
        <li>${ic('leaf')}<div><b>Separate Kitchen Concept</b><span>10'-0" × 13'-0" L-shape kitchen with 6'-6" × 7'-5" wash yard</span></div></li>
      </ul>
      <div class="btn-row">${bro('View Full Brochure', 'btn btn-forest')}<a href="${SAMPLE_VIDEO}" target="_blank" rel="noopener" class="btn btn-ghost">${ic('play')} Sample House Video</a></div>
    </div>
  </div>
</section>

<section class="section aerial-sec theme-dark">
  <div class="wrap split">
    <div class="reveal">
      <p class="eyebrow">3 BHK Palatial Living</p>
      <h2>Unit Plan 1 &amp; Unit Plan 2</h2>
      <p>Thoughtfully zoned into private and social spaces: Drawing Room (11'-0" × 18'-0") opening to a Wide Balcony (11'-0" × 5'-0"), Dining (7'-3" × 14'-3"), Pooja (1'-3" × 5'-0"), Kitchen (10'-0" × 13'-0"), and 3 Master Bedrooms (up to 11'-0" × 15'-0").</p>
    </div>
    <figure class="reveal shadow-media">${zoomLink('the-stories-3bhk-unit-plans', '3 BHK Unit Plan 1 and Unit Plan 2 with room dimensions', '3 BHK Palatial Unit Plans 1 & 2', 'plan', '(min-width: 980px) 55vw, 100vw')}</figure>
  </div>
</section>

<section class="section plan">
  <div class="wrap split rev">
    <figure class="reveal shadow-media">${zoomLink('the-stories-4bhk-duplex-plans', '4 BHK Duplex Penthouse lower and upper level unit plans', '4 BHK Duplex Penthouse Lower & Upper Plans', 'plan', '(min-width: 980px) 55vw, 100vw')}</figure>
    <div class="reveal">
      <p class="eyebrow">4 BHK Duplex Penthouse</p>
      <h2>Two Levels of Elevated Living</h2>
      <p>Lower Level features Drawing Room (11'-0" × 18'-0"), Kitchen–Dining (16'-0" × 13'-1"), Pooja, Wash Yard, and 2 Master Bedrooms. Upper Level adds Lounge (21'-4" × 12'-0"), Open Terrace (14'-6" × 10'-5"), Bedroom 3 (11'-0" × 14'-0"), and Master Suite Bedroom 4 (20'-0" × 13'-0").</p>
      <div class="btn-row">
        <a href="${fullImg('the-stories-penthouse-lower-plan')}" class="lightbox-link btn btn-ghost" data-group="plan" data-caption="Penthouse Floor Plan – Lower Level">Lower Level Plan</a>
        <a href="${fullImg('the-stories-penthouse-upper-plan')}" class="lightbox-link btn btn-ghost" data-group="plan" data-caption="Penthouse Floor Plan – Upper Level">Upper Level Plan</a>
      </div>
    </div>
  </div>
</section>

<section class="section aerial-sec theme-dark">
  <div class="wrap split">
    <div class="reveal">
      <p class="eyebrow">Ground Floor Plan</p>
      <h2>Arrival, Parking &amp; Club Amenities</h2>
      <p>Set on a 12.0 m wide T.R.P Road with dedicated cellar ramp access, Block A &amp; B foyers, 2 allotted car parkings per residence, an Indoor Games room (32'-0" × 24'-8"), and a Fitness Gym (32'-0" × 24'-8").</p>
    </div>
    <figure class="reveal shadow-media">${zoomLink('the-stories-ground-floor-plan', 'Ground floor plan showing 12m road, car parking, indoor games and gym', 'Ground Floor Plan – Parking, Gym & Indoor Games', 'plan', '(min-width: 980px) 55vw, 100vw')}</figure>
  </div>
</section>
` + ctaBand('Want to walk through the sample house?', 'Watch the sample house video or book an in-person site visit with our team.');
  page('floor-plans.html', 'Floor Plans & Unit Layouts | The Stories, Naranpura',
    'Explore 3 BHK Palatial & 4 BHK Duplex Penthouse floor plans, unit dimensions, personal lift foyers, and ground floor parking layout at The Stories, Naranpura.', fp);
};
