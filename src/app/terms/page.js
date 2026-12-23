import PageShell from '../../components/PageShell';
import { banner, buildMetadata, DEVELOPER, e, EMAIL, MAILTO, PHONE, RERA, TEL } from '../../lib/site';

const PAGE = 'terms.html';
const TITLE = 'Terms & Conditions | The Stories, Naranpura';
const DESC = 'Terms and Conditions for using The Stories website, including accuracy of information, RERA compliance, inquiries and governing law.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function TermsPage() {
  const body = banner('Terms & Conditions', 'Terms governing use of The Stories website.', 'the-stories-exterior-day', 'Terms & Conditions') + `
<section>
  <div class="wrap prose">
    <p class="lead">By accessing The Stories website, you agree to the following terms and conditions.</p>
    <h2>Website Information</h2><p>All project details, images, videos, floor plans and specifications are provided for general information and presentation purposes only, and do not constitute an offer or contract.</p>
    <h2>Accuracy &amp; RERA</h2><p>Project details, dimensions, specifications and availability are subject to official RERA documentation (${RERA}, www.gujrera.gujarat.gov.in) and applicable approvals.</p>
    <h2>Inquiries</h2><p>Submitting an inquiry or site-visit request does not guarantee property booking or allotment.</p>
    <h2>Intellectual Property</h2><p>All website content, renders, logos, graphics and designs belong to their respective owners. Unauthorized copying or reproduction is prohibited.</p>
    <h2>External Links</h2><p>We are not responsible for the content or services provided by third-party websites.</p>
    <h2>Limitation of Liability</h2><p>The developer shall not be responsible for temporary website interruptions or reliance on illustrative website content, subject to applicable law.</p>
    <h2>Governing Law</h2><p>These terms are governed by the applicable laws of India and Gujarat RERA regulations.</p>
    <h2>Contact Us</h2><p>For any questions regarding these terms, please contact our team at <a href="${TEL}">${PHONE}</a> or <a href="${MAILTO}">${e(EMAIL)}</a>.</p>
    <p>The Stories by ${e(DEVELOPER)} – All Rights Reserved.</p>
  </div>
</section>`;

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
