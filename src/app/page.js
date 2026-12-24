import PageShell from '../components/PageShell';
import {
  bro, buildMetadata, ctaBand, galleryCell, ic, join, locationIntro, MAPS, more, photoCard, pic, RERA, secHead, SITE, videos,
} from '../lib/site';

const PAGE = 'index.html';
const TITLE = 'The Stories | 3 BHK & 4 BHK Duplex in Naranpura, Ahmedabad';
const DESC = 'The Stories in Naranpura, Ahmedabad: 26 exclusive 3 BHK Palatial & 4 BHK Duplex residences with 2 units per floor, personal lift, 2 car parkings & RERA RAA17503.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function HomePage() {
  const body = `<section class="hero" aria-label="The Stories">
  ${pic('the-stories-exterior-dusk', 'Evening render of The Stories tower in Naranpura, Ahmedabad', '100vw', false)}
  <div class="wrap">
    <h1>Only 26 families.<br>One quiet address.</h1>
    <p class="lead">Exclusive 3 BHK palatial homes &amp; 4 BHK duplex penthouses near Naranpura Sports Complex, Ahmedabad.</p>
    <div class="row"><a class="btn gold" href="contact.html">Book a site visit</a>${bro('View brochure', 'btn out-white')}</div>
  </div>
</section>
<div class="wrap">
  <dl class="key-facts">
    <div><dt>Exclusive families</dt><dd>26</dd></div>
    <div><dt>Spacious residences</dt><dd>3 BHK Palatial</dd></div>
    <div><dt>Two-level penthouses</dt><dd>4 BHK Duplex</dd></div>
    <div><dt>Private foyer access</dt><dd>Personal Lift</dd></div>
  </dl>
</div>

<section>
  <div class="wrap split">
    <div class="reveal">
      <h2>Designed for privacy, luxury &amp; premium family living</h2>
      <p class="lead">With only 26 residences across the entire project, The Stories is crafted for families who value space, serenity and a prime Naranpura address.</p>
      <p>Every residence features a personal lift opening into a private foyer, 3 spacious master bedrooms, a separate L-shape kitchen with wash yard, full-height glass windows and wide airy balconies.</p>
      ${more('project.html', 'Discover the project')}
    </div>
    <figure class="photo reveal">${pic('the-stories-living-room', 'Living and dining room with pooja space and full-height glass windows at The Stories', '(min-width: 861px) 45vw, 100vw')}</figure>
  </div>
</section>

<section class="mist">
  <div class="wrap">
    ${secHead('Every detail, considered', 'Thoughtful luxury, private foyers and premium specifications in every residence.')}
    <div class="cards">
      ${photoCard('the-stories-living-room', 'Personal lift & foyer', '11′-0″ × 10′-0″ private foyer per unit.', 'amenities.html#personal-lift')}
      ${photoCard('the-stories-kitchen-living', 'Separate kitchen', 'L-shape kitchen with 6′-6″ × 7′-5″ wash yard.', 'amenities.html#kitchen-concept')}
      ${photoCard('the-stories-balcony-view', 'Wide airy balcony', '11′-0″ × 5′-0″ balconies with full-height glass.', 'amenities.html#balcony-views')}
    </div>
    <p class="center"><a class="btn out" href="amenities.html">All amenities &amp; specifications</a></p>
  </div>
</section>

<section>
  <div class="wrap">
    ${secHead('Choose your home', '2 exclusive units per floor, with personal lift and foyer access.')}
    <div class="two">
      ${join([
        ['u1', 'the-stories-3bhk-unit-plans', '3 BHK palatial living', '3 master bedrooms, a separate kitchen with wash yard, and a wide balcony.'],
        ['lower', 'the-stories-4bhk-duplex-plans', '4 BHK duplex penthouse', 'Two levels with a lounge, an open terrace and a master suite.'],
      ], ([id, img, t, d]) => `<a class="card plan-card reveal" href="floor-plans.html#plan-${id}">
        <span class="photo">${pic(img, t + ' plans', '(min-width: 561px) 50vw, 100vw')}</span>
        <h3>${t}</h3><p>${d}</p><span class="more">View floor plans ${ic('arrow')}</span>
      </a>`)}
    </div>
  </div>
</section>
` + videos('Watch The Stories', 'See the official project film and the sample house tour.')
    + locationIntro('home-loc', 'One of Ahmedabad’s most established and peaceful residential pockets, close to temples, Jain Derasars, sports complexes and top schools.',
      `<a class="btn" href="location.html">Explore location</a><a class="btn out" href="${MAPS}" target="_blank" rel="noopener">Open in Google Maps</a>`) + `
<section class="mist">
  <div class="wrap">
    ${secHead('A glimpse of The Stories')}
    <div class="gallery">
      ${join([
        ['exterior', 'the-stories-exterior-day', 'Daytime elevation'],
        ['exterior', 'the-stories-facade-luxury', 'Brick & glass facade detail'],
        ['interiors', 'the-stories-master-bedroom', 'Master bedroom with standing balcony'],
        ['interiors', 'the-stories-kitchen-living', 'L-shape kitchen & dining'],
        ['interiors', 'the-stories-balcony-view', 'Wide balcony overlooking avenue'],
        ['interiors', 'the-stories-living-room', 'Living room & pooja'],
      ], (g) => galleryCell(g, 'home'))}
    </div>
    <p class="center"><a class="btn out" href="gallery.html">Open full gallery</a></p>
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

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} schema={homeSchema} />;
}
