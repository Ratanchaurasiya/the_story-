import PageShell from '../../components/PageShell';
import { banner, buildMetadata, ctaBand, galleryCell, join, videos } from '../../lib/site';

const PAGE = 'gallery.html';
const TITLE = 'Gallery & Video Tours | The Stories, Naranpura';
const DESC = 'View exterior renders, interior photos, 3 BHK & 4 BHK Duplex floor plans, project video and sample house tour of The Stories in Naranpura, Ahmedabad.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function GalleryPage() {
  const G = [
    ['exterior', 'the-stories-exterior-day', 'Daytime Architectural Elevation'],
    ['exterior', 'the-stories-exterior-dusk', 'Evening Facade View'],
    ['exterior', 'the-stories-facade-luxury', 'Balcony & Brick Facade Detail'],
    ['interiors', 'the-stories-living-room', 'Living Room & Pooja Space'],
    ['interiors', 'the-stories-kitchen-living', 'L-Shape Kitchen & Dining'],
    ['interiors', 'the-stories-balcony-view', 'Wide Balcony Overlooking Avenue'],
    ['interiors', 'the-stories-master-bedroom', 'Master Bedroom with Standing Balcony'],
    ['plans', 'the-stories-ground-floor-plan', 'Ground Floor Plan'],
    ['plans', 'the-stories-typical-floor-plan', 'Typical Floor Plan (2 Units/Floor)'],
    ['plans', 'the-stories-3bhk-unit-plans', '3 BHK Unit Plans 1 & 2'],
    ['plans', 'the-stories-penthouse-lower-plan', 'Penthouse Lower Level Plan'],
    ['plans', 'the-stories-penthouse-upper-plan', 'Penthouse Upper Level Plan'],
  ];

  const body = banner('Gallery & videos', 'Explore architectural renders, interior views, floor plans, and video walkthroughs of The Stories.', 'the-stories-living-room', 'Gallery') + `
<section>
  <div class="wrap">
    <div class="tabs" role="group" aria-label="Filter gallery">
      <button type="button" aria-pressed="true" data-filter="all">All</button>
      <button type="button" aria-pressed="false" data-filter="exterior">Exterior</button>
      <button type="button" aria-pressed="false" data-filter="interiors">Interiors</button>
      <button type="button" aria-pressed="false" data-filter="plans">Floor plans &amp; map</button>
    </div>
    <div class="gallery">
      ${join(G, (g) => galleryCell(g, 'gallery'))}
    </div>
  </div>
</section>
` + videos('Watch The Stories') + ctaBand();

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
