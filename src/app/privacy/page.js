import PageShell from '../../components/PageShell';
import { banner, buildMetadata, DEVELOPER, e, EMAIL, MAILTO, PHONE, TEL } from '../../lib/site';

const PAGE = 'privacy.html';
const TITLE = 'Privacy Policy | The Stories, Naranpura';
const DESC = 'Privacy Policy of The Stories website: information collected, usage, security, cookies and third-party links.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function PrivacyPage() {
  const body = banner('Privacy Policy', 'Information collection, usage and protection.', 'the-stories-exterior-day', 'Privacy Policy') + `
<section>
  <div class="wrap prose">
    <p class="lead">At The Stories (${e(DEVELOPER)}), we respect your privacy and are committed to protecting your personal information.</p>
    <h2>Information We Collect</h2><p>We may collect your name, phone number, email address and preferences when you submit an inquiry, request a brochure or book a site visit.</p>
    <h2>How We Use Your Information</h2><p>Your information is used to:</p>
    <ul><li>Respond to your inquiries.</li><li>Share project details, floor plans and brochures.</li><li>Schedule site visits at The Stories, Naranpura.</li><li>Provide updates about availability.</li></ul>
    <h2>Information Security</h2><p>We take reasonable measures to protect your personal information and do not sell your personal data to third parties.</p>
    <h2>Cookies</h2><p>Our website may use cookies or analytics tools to improve user experience and measure website performance.</p>
    <h2>Third-Party Links</h2><p>We are not responsible for the privacy practices of external websites linked from our website (such as video or map links).</p>
    <h2>Contact Us</h2><p>For any privacy-related questions, please contact our team at <a href="${TEL}">${PHONE}</a> or <a href="${MAILTO}">${e(EMAIL)}</a>.</p>
    <p>The Stories by ${e(DEVELOPER)} – All Rights Reserved.</p>
  </div>
</section>`;

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
