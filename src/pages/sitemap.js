'use strict';
const { MAPS, BROCHURE, PROJECT_VIDEO, SAMPLE_VIDEO } = require('../data/site');
const { ic } = require('../templates/icons');
const { banner, ctaBand } = require('../templates/components');

module.exports = (page) => {
  const sm = banner('HTML Sitemap', 'Site Directory', 'Browse all pages, floor plans, resources, and legal documents of The Stories.', 'the-stories-exterior-day', 'HTML Sitemap') + `
<section class="section">
  <div class="wrap sitemap-grid">
    <div class="sitemap-card reveal">
      <h2>Main Pages</h2>
      <ul>
        <li><a href="./">${ic('arrow')} Home – The Stories Overview</a></li>
        <li><a href="project.html">${ic('arrow')} About the Project &amp; Highlights</a></li>
        <li><a href="location.html">${ic('arrow')} Naranpura Location &amp; Nearby Landmarks</a></li>
        <li><a href="contact.html">${ic('arrow')} Contact &amp; Book a Site Visit</a></li>
      </ul>
    </div>
    <div class="sitemap-card reveal">
      <h2>Residences &amp; Plans</h2>
      <ul>
        <li><a href="floor-plans.html">${ic('arrow')} Typical Floor Plan (2 Units Per Floor)</a></li>
        <li><a href="floor-plans.html">${ic('arrow')} 3 BHK Palatial Unit Plans</a></li>
        <li><a href="floor-plans.html">${ic('arrow')} 4 BHK Duplex Penthouse Plans</a></li>
        <li><a href="amenities.html">${ic('arrow')} Amenities &amp; Construction Specifications</a></li>
      </ul>
    </div>
    <div class="sitemap-card reveal">
      <h2>Media &amp; Brochure</h2>
      <ul>
        <li><a href="gallery.html">${ic('arrow')} Architectural &amp; Interior Gallery</a></li>
        <li><a href="${PROJECT_VIDEO}" target="_blank" rel="noopener">${ic('play')} The Stories Project Video</a></li>
        <li><a href="${SAMPLE_VIDEO}" target="_blank" rel="noopener">${ic('play')} Sample House Video Tour</a></li>
        <li><a href="${BROCHURE}" target="_blank" rel="noopener">${ic('eye')} Official Brochure</a></li>
        <li><a href="${MAPS}" target="_blank" rel="noopener">${ic('map')} Google Maps Directions</a></li>
      </ul>
    </div>
    <div class="sitemap-card reveal">
      <h2>Legal &amp; Technical</h2>
      <ul>
        <li><a href="privacy.html">${ic('arrow')} Privacy Policy</a></li>
        <li><a href="terms.html">${ic('arrow')} Terms &amp; Conditions</a></li>
        <li><a href="sitemap.xml">${ic('arrow')} XML Sitemap</a></li>
      </ul>
    </div>
  </div>
</section>
` + ctaBand();
  page('sitemap.html', 'HTML Sitemap | The Stories, Naranpura Ahmedabad',
    'Complete HTML sitemap of The Stories website: explore 3 BHK & 4 BHK Duplex floor plans, amenities, Naranpura location, gallery, videos, and contact pages.', sm);
};
