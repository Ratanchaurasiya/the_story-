import PageShell from '../../components/PageShell';
import { banner, buildMetadata, ctaBand, e, join, pic, SPECS } from '../../lib/site';

const PAGE = 'amenities.html';
const TITLE = 'Amenities & Specifications | The Stories, Naranpura';
const DESC = 'Amenities & specifications at The Stories, Naranpura: personal lift, 2 car parkings, indoor games, gym, lifetime free electricity, vitrified flooring & granite kitchen.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function AmenitiesPage() {
  const AMEN = [
    ['personal-lift', 'Personal Lift & Personal Foyer', 'the-stories-living-room', 'Every residence enjoys a private lift opening into a personal 11′-0″ × 10′-0″ foyer, ensuring total privacy and exclusivity.'],
    ['ground-amenities', 'Indoor Games & Fitness Gym', 'the-stories-ground-floor-plan', 'Dedicated ground-floor Indoor Games lounge (32′-0″ × 24′-8″) and fully planned Gym space (32′-0″ × 24′-8″) for residents.'],
    ['kitchen-concept', 'Separate L-Shape Kitchen Concept', 'the-stories-kitchen-living', 'Thoughtfully separated L-shape kitchen (10′-0″ × 13′-0″) with granite platform, SS sink, wash yard, and dedicated pooja space.'],
    ['balcony-views', 'Wide Balconies & Full-Height Glass', 'the-stories-balcony-view', 'Full-height glass windows and wide balconies (11′-0″ × 5′-0″) invite abundant natural daylight and fresh air into every home.'],
    ['master-suites', '3 Master Bedrooms & Walk-In Wardrobes', 'the-stories-master-bedroom', 'Generous bedrooms with dedicated wardrobe space, maximum walk-in comfort, and standing balconies in every bedroom.'],
    ['parking-power', '2 Allotted Parkings & Free Electricity', 'the-stories-exterior-day', 'Two allotted car parkings for every family plus lifetime free electricity as highlighted in the official brochure.'],
  ];

  const body = banner('Life at The Stories', 'Thoughtful luxury, private foyers, and premium specifications in every residence.', 'the-stories-balcony-view', 'Amenities') + `
<section>
  <div class="wrap amenities">
    ${AMEN.map(([a, t, img, d], i) => `<article class="split reveal${i % 2 ? ' rev' : ''}" id="${a}">
      <figure class="photo${img.includes('plan') ? ' fit' : ''}">${pic(img, t, '(min-width: 861px) 45vw, 100vw')}</figure>
      <div><h2>${e(t)}</h2><p class="lead">${e(d)}</p></div>
    </article>`).join('\n    ')}
  </div>
</section>

<section class="mist" id="specifications">
  <div class="wrap side">
    <div><h2>Built to highest standards</h2><p class="lead">Premium quality materials and finishes across every residence.</p></div>
    <div class="fold">${SPECS.map(([t, , pts], i) => `<details${i ? '' : ' open'}><summary>${e(t)}</summary><ul>${join(pts, (x) => `<li>${e(x)}</li>`)}</ul></details>`).join('')}</div>
  </div>
</section>
` + ctaBand();

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
