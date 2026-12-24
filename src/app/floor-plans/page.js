import PageShell from '../../components/PageShell';
import { banner, bro, buildMetadata, ctaBand, e, planPanel, PLANS, SAMPLE_VIDEO, videoCard } from '../../lib/site';

const PAGE = 'floor-plans.html';
const TITLE = 'Floor Plans & Unit Layouts | The Stories, Naranpura';
const DESC = 'Explore 3 BHK Palatial & 4 BHK Duplex Penthouse floor plans, unit dimensions, personal lift foyers, and ground floor parking layout at The Stories, Naranpura.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function FloorPlansPage() {
  const body = banner('The Stories plans', 'Only 2 exclusive units per floor with personal lift & foyer access.', 'the-stories-exterior-dusk', 'Floor Plans') + `
<section id="plans">
  <div class="wrap">
    <div class="tabs" role="tablist" aria-label="Plans">${PLANS.map((p, i) => `<button type="button" role="tab" id="tab-${p.id}" aria-controls="plan-${p.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${e(p.tab)}</button>`).join('')}</div>
    ${PLANS.map(planPanel).join('\n    ')}
    <div class="row">${bro('View full brochure', 'btn')}<button type="button" data-video-jump="${e(SAMPLE_VIDEO)}" class="btn out">Sample house video</button></div>
    <div class="side-media">${videoCard(SAMPLE_VIDEO, 'Sample house video tour', 'Watch sample house tour', 'the-stories-kitchen-living')}</div>
  </div>
</section>
` + ctaBand('Want to walk through the sample house?', 'Watch the sample house video or book an in-person site visit with our team.');

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
