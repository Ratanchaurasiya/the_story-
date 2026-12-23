import PageShell from '../../components/PageShell';
import {
  ADDRESS, ADVAITYA_LOGO, banner, bro, buildMetadata, DEVELOPER, e, emailLink, FORM, googleMapEmbed, MAPS, PHONE, phoneLink, RERA, table, WA, WA_ICON,
} from '../../lib/site';

const PAGE = 'contact.html';
const TITLE = 'Contact & Site Visit | The Stories, Naranpura Ahmedabad';
const DESC = `Book a site visit to The Stories near Naranpura Sports Complex, Ahmedabad. Call ${PHONE}, WhatsApp, or submit an enquiry for 3 BHK & 4 BHK Duplex.`;

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function ContactPage() {
  const body = banner('Contact & site visit', 'Limited to 26 families. Early buyers always get the best choices.', 'the-stories-master-bedroom', 'Contact') + `
<section>
  <div class="wrap split top">
    <div>
      ${ADVAITYA_LOGO()}
      <h2>Visit The Stories</h2>
      ${table([
        ['Call', phoneLink],
        ['Email', emailLink],
        ['Site address', ADDRESS],
        ['Site visits', 'Monday – Sunday, 10:00 AM – 7:00 PM'],
        ['RERA', `${RERA} (gujrera.gujarat.gov.in)`],
        ['Developer', e(DEVELOPER)],
      ])}
      <div class="row">
        <a class="btn" href="${WA}" target="_blank" rel="noopener">${WA_ICON} WhatsApp us</a>
        ${bro('View brochure', 'btn out')}
        <a class="btn out" href="${MAPS}" target="_blank" rel="noopener">Google Maps</a>
      </div>
      ${googleMapEmbed('map contact-map')}
    </div>
    ${FORM}
  </div>
</section>
`;

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
