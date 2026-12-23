import PageShell from '../../components/PageShell';
import { banner, buildMetadata, ctaBand, e, join, locationIntro, MAPS, NEARBY, secHead } from '../../lib/site';

const PAGE = 'location.html';
const TITLE = 'Location & Connectivity | The Stories, Naranpura Ahmedabad';
const DESC = 'The Stories location near Naranpura Sports Complex & Shree Natvar Pushti Sadan Haveli: close to Jain Derasars, Krishna Temple, 132 Ft Ring Road & schools.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function LocationPage() {
  const body = banner('Naranpura, Ahmedabad', 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar (Naranpura) Sports Complex.', 'the-stories-facade-luxury', 'Location')
    + locationIntro('loc', 'Located at one of Ahmedabad’s most established and peaceful residential pockets, close to temples, Jain Derasars, sports complexes, and top schools.',
      `<a href="${MAPS}" target="_blank" rel="noopener" class="btn">Open in Google Maps</a>`) + `
<section class="mist">
  <div class="wrap">
    ${secHead('Everything around you')}
    <div class="boxes">${join(NEARBY, ([t, , pts]) => `<article class="reveal"><h3>${e(t)}</h3><dl>${join(pts, ([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`)}</dl></article>`)}</div>
  </div>
</section>
` + ctaBand('Visit the Naranpura site', 'Book a site visit and we will share exact Google Maps directions to The Stories.');

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
