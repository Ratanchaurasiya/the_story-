'use strict';
const { SITE, RERA, PROJECT_VIDEO, LOGO } = require('../data/site');
const { TILES, STRIP } = require('../data/content');
const { e, join } = require('../templates/utils');
const { ic } = require('../templates/icons');
const { pic } = require('../templates/image');
const { bro, ctaBand, secHead, whyList, valueCards, zoomLink, videoCards, proximity } = require('../templates/components');

module.exports = (page) => {
  const home = `<section class="hero theme-dark" aria-label="The Stories">
  ${pic('the-stories-exterior-dusk', 'The Stories residential facade at dusk in Naranpura, Ahmedabad', '100vw', false, 'hero-bg-img')}
  <div class="hero-shade"></div>
  <div class="wrap hero-content">
    <p class="eyebrow">Pure Residence · Naranpura, Ahmedabad</p>
    <h1><span class="sr-only">The Stories – 26 Families, 26 Stories in Naranpura, Ahmedabad</span><img src="${LOGO}" width="360" height="92" alt="" class="hero-logo"></h1>
    <p class="hero-tag">26 Families · 26 Stories</p>
    <p class="hero-sub">Exclusive 3 BHK Palatial Living &amp; 4 BHK Duplex Penthouses near Naranpura Sports Complex. Only 2 units per floor with personal lift access &amp; 2 allotted car parkings.</p>
    <div class="hero-ctas">
      <a href="contact.html" class="btn btn-gold">Book a Site Visit</a>
      ${bro('View Brochure', 'btn btn-ghost-light')}
      <a href="${PROJECT_VIDEO}" target="_blank" rel="noopener" class="btn btn-ghost-light">${ic('play')} Project Video</a>
    </div>
  </div>
  <div class="hero-stats">
    <div class="wrap stats">
      <div><strong>26</strong><span>Exclusive Families</span></div>
      <div><strong>Only 2</strong><span>Units Per Floor</span></div>
      <div><strong>3 &amp; 4 BHK</strong><span>Palatial Living &amp; Duplex</span></div>
      <div><strong>2 Cars</strong><span>Allotted Parkings</span></div>
    </div>
  </div>
</section>

<section class="section intro">
  <div class="wrap split">
    <div class="reveal">
      <p class="eyebrow">A Rare Route to Quiet Luxury</p>
      <h2>Designed for Privacy, Luxury &amp; Premium Family Living</h2>
      <p class="lead">With only 26 exclusive residences across the entire project, The Stories is crafted for families who value space, serenity, and a prime Naranpura address.</p>
      <p>Every residence features a personal lift opening to a personal foyer, 3 spacious master bedrooms, a separate L-shape kitchen concept with wash yard, full-height glass windows, and wide airy balconies.</p>
      <ul class="mini-facts">
        <li>${ic('home')}<span>Pure residential project</span></li>
        <li>${ic('building')}<span>Personal lift &amp; foyer</span></li>
        <li>${ic('temple')}<span>Close to Jain Temple &amp; Krishna Temple</span></li>
      </ul>
      <a href="project.html" class="link-arrow">Discover the project</a>
    </div>
    <figure class="arch-media reveal">${pic('the-stories-living-room', 'Spacious living room with pooja space and full-height glass windows at The Stories', '(min-width: 980px) 45vw, 100vw')}
      <figcaption class="float-card"><strong>3 BHK &amp; 4 BHK Duplex</strong><span>Full-height glass &amp; personal lift</span></figcaption></figure>
  </div>
</section>

<section class="section why theme-dark">
  <div class="wrap">
    ${secHead('Signature highlights', 'Why Choose The Stories?', 'More than a landmark. It’s a promise.')}
    ${whyList()}
  </div>
</section>

<section class="section film" id="videos">
  <div class="wrap">
    ${secHead('Video walkthroughs', 'Experience The Stories in Motion', 'Watch our official project film and sample house tour.')}
    ${videoCards([
      ['project', 'the-stories-exterior-day', 'The Stories project elevation daytime render'],
      ['sample', 'the-stories-kitchen-living', 'Sample house living room and L-shape kitchen interior'],
    ])}
  </div>
</section>

<section class="section plan-teaser">
  <div class="wrap split rev">
    <figure class="reveal shadow-media"><a href="floor-plans.html" aria-label="Open floor plans">${pic('the-stories-typical-floor-plan', 'Typical floor plan of The Stories showing only 2 units per floor with personal lifts', '(min-width: 980px) 50vw, 100vw')}</a></figure>
    <div class="reveal">
      <p class="eyebrow">Floor &amp; Unit Plans</p>
      <h2>3 BHK Palatial Living &amp; 4 BHK Duplex</h2>
      <p>Each typical floor hosts only 2 exclusive residences per block with personal lift access. Choose between thoughtfully planned 3 BHK homes (101–501 / 102–502) or expansive 4 BHK Duplex Penthouses with open terraces and private lounges.</p>
      <dl class="spec-list">
        <div><dt>3 BHK Palatial</dt><dd>3 Master Bedrooms</dd></div>
        <div><dt>4 BHK Duplex</dt><dd>Open Terrace &amp; Lounge</dd></div>
        <div><dt>Privacy</dt><dd>2 Units / Floor</dd></div>
      </dl>
      <a href="floor-plans.html" class="btn btn-forest">Explore Floor Plans ${ic('arrow')}</a>
    </div>
  </div>
</section>

<section class="section amen-teaser theme-dark">
  <div class="wrap">
    ${secHead('Lifestyle & Spaces', 'Crafted for Quiet Luxury')}
    <div class="tile-grid">
      ${join(TILES, ([a, img, alt, t]) => `<a href="amenities.html#${a}" class="tile reveal">${pic(img, alt, '(min-width: 980px) 25vw, 50vw')}<span>${e(t)}</span></a>`)}
    </div>
    <p class="center"><a href="amenities.html" class="btn btn-ghost-light">All amenities &amp; specifications</a></p>
  </div>
</section>

<section class="section loc-teaser">
  <div class="wrap split">
    <div class="reveal">
      <p class="eyebrow">Prime Naranpura Location</p>
      <h2>Nr. Naranpura Sports Complex</h2>
      <p class="lead">Beside Shree Natvar Pushti Sadan Haveli, surrounded by 5 Temples &amp; Jain Derasars, schools, and major roads.</p>
      ${proximity(5)}
      <a href="location.html" class="link-arrow">Explore full location map</a>
    </div>
    <figure class="reveal shadow-media">${pic('the-stories-location-map', 'Location map of The Stories near Naranpura Sports Complex, Ahmedabad', '(min-width: 980px) 45vw, 100vw')}</figure>
  </div>
</section>

<section class="section value tint">
  <div class="wrap">
    ${secHead('Exclusive Opportunity', 'Why The Stories Stands Apart')}
    ${valueCards()}
  </div>
</section>

<section class="section strip theme-dark">
  <div class="wrap">
    ${secHead('Gallery', 'A Glimpse of The Stories')}
    <div class="strip-row">
      ${join(STRIP, ([img, cap]) => zoomLink(img, cap, cap, 'home', '(min-width: 980px) 33vw, 80vw', { cls: 'reveal' }))}
    </div>
    <p class="center"><a href="gallery.html" class="btn btn-ghost-light">Open full gallery</a></p>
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
};
