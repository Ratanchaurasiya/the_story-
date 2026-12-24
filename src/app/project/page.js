import PageShell from '../../components/PageShell';
import {
  ADDRESS, banner, bro, buildMetadata, ctaBand, DEVELOPER, e, emailLink, HIGHLIGHT_ICONS, HIGHLIGHTS, ic, join, phoneLink, pic, PROJECT_VIDEO, RERA, secHead, table, VALUE, videoCard,
} from '../../lib/site';

const PAGE = 'project.html';
const TITLE = 'About The Project | The Stories, Naranpura Ahmedabad';
const DESC = 'Overview of The Stories by Urban Edge Buildcon (RERA RAA17503): 26 pure residential 3 BHK & 4 BHK Duplex units in Naranpura with 2 units per floor & personal lift.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function ProjectPage() {
  const glance = [
    ['Project', 'The Stories (26 Families · 26 Stories)'],
    ['Project By', DEVELOPER],
    ['RERA No.', RERA + ' (gujrera.gujarat.gov.in)'],
    ['Configuration', '3 BHK Palatial Living & 4 BHK Duplex Penthouse'],
    ['Total Inventory', '26 Exclusive Pure Residential Units'],
    ['Floor Density', 'Only 2 Exclusive Units Per Floor'],
    ['Lift Access', 'Personal Lift with Personal Foyer'],
    ['Car Parking', '2 Allotted Car Parkings per Residence'],
    ['Approach Road', '12.0 Mt. Wide T.R.P Road'],
    ['Site Address', ADDRESS],
  ];

  const body = banner('About The Stories', 'A pure residential landmark of 26 exclusive homes near Naranpura Sports Complex, Ahmedabad.', 'the-stories-exterior-day', 'Project') + `
<section>
  <div class="wrap split">
    <div class="reveal">
      <h2>More than a landmark. It’s a promise.</h2>
      <p class="lead">Designed for families who want privacy, luxury, and premium living at one of Ahmedabad’s most prime locations.</p>
      <p>With only 2 units per floor and a personal lift opening directly into your foyer, The Stories offers unmatched tranquility. Every 3 BHK home is planned with 3 master bedrooms, a separate L-shape kitchen with wash yard, standing balconies, and full-height glass windows.</p>
      <blockquote>“Some roads lead you outward – to destinations. Others invite you inward – to a quieter world.”</blockquote>
    </div>
    <figure class="photo reveal">${pic('the-stories-facade-luxury', 'Architectural facade detail of The Stories showing brick and glass balconies', '(min-width: 861px) 45vw, 100vw')}</figure>
  </div>
</section>

<section class="mist">
  <div class="wrap side">
    <div class="reveal">
      <h2>Project facts</h2>
      <p class="lead">Verified specifications and project details from the official The Stories brochure.</p>
      <div class="row">${bro('View brochure', 'btn')}<button type="button" data-video-jump="${e(PROJECT_VIDEO)}" class="btn out">Project video</button></div>
      <div class="side-media" id="project-video">${videoCard(PROJECT_VIDEO, 'The Stories project video', 'Watch project film', 'the-stories-living-room')}</div>
    </div>
    ${table(glance.map(([k, v]) => [k, e(v)]))}
  </div>
</section>

<section>
  <div class="wrap">
    ${secHead('Why The Stories?', 'Pure residential living crafted for 26 families.')}
    <ul class="why">${HIGHLIGHTS.map(([t, d], i) => `<li class="reveal">${ic(HIGHLIGHT_ICONS[i])}<h3>${e(t)}</h3><p>${e(d)}</p></li>`).join('')}</ul>
  </div>
</section>

<section class="mist">
  <div class="wrap">
    ${secHead('Designed for generations')}
    <div class="boxes four">${join(VALUE, ([t, pts]) => `<article class="reveal"><h3>${e(t)}</h3>${join(pts, (x) => `<p>${e(x)}</p>`)}</article>`)}</div>
  </div>
</section>

<section>
  <div class="wrap split">
    <figure class="photo reveal">${pic('the-stories-exterior-dusk', 'The Stories dusk architectural elevation', '(min-width: 861px) 45vw, 100vw')}</figure>
    <div class="reveal">
      <h2>Project by ${e(DEVELOPER)}</h2>
      <p>Visit The Stories site near Veer Savarkar (Naranpura) Sports Complex or connect with our team to experience the sample house and floor plans.</p>
      ${table([['Phone', phoneLink], ['Email', emailLink], ['Site address', ADDRESS], ['RERA', RERA]])}
    </div>
  </div>
</section>
` + ctaBand();

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
