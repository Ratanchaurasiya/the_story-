'use strict';
const { PHONE, TEL, RERA, DEVELOPER } = require('../data/site');
const { e } = require('../templates/utils');
const { banner } = require('../templates/components');

module.exports = (page) => {
  const legal = (name, title, desc, body) => page(name, title + ' | The Stories', desc,
    banner(title, 'The Stories', 'Last Updated: 22 December 2026', 'the-stories-exterior-day', title) + `<section class="section"><div class="wrap legal">${body}</div></section>`);
  legal('privacy.html', 'Privacy Policy', 'Privacy Policy of The Stories website: information collected, usage, security, cookies and third-party links.', `
<p class="lead">At The Stories (${e(DEVELOPER)}), we respect your privacy and are committed to protecting your personal information.</p>
<h2>Information We Collect</h2><p>We may collect your name, phone number, email address and preferences when you submit an inquiry, request a brochure or book a site visit.</p>
<h2>How We Use Your Information</h2><p>Your information is used to:</p>
<ul class="check-list"><li>Respond to your inquiries.</li><li>Share project details, floor plans and brochures.</li><li>Schedule site visits at The Stories, Naranpura.</li><li>Provide updates about availability.</li></ul>
<h2>Information Security</h2><p>We take reasonable measures to protect your personal information and do not sell your personal data to third parties.</p>
<h2>Cookies</h2><p>Our website may use cookies or analytics tools to improve user experience and measure website performance.</p>
<h2>Third-Party Links</h2><p>We are not responsible for the privacy practices of external websites linked from our website (such as video or map links).</p>
<h2>Contact Us</h2><p>For any privacy-related questions, please contact our team at <a href="${TEL}">${PHONE}</a>.</p>
<p class="legal-foot">The Stories by ${e(DEVELOPER)} – All Rights Reserved.</p>`);

  legal('terms.html', 'Terms & Conditions', 'Terms and Conditions for using The Stories website, including accuracy of information, RERA compliance, inquiries and governing law.', `
<p class="lead">By accessing The Stories website, you agree to the following terms and conditions.</p>
<h2>Website Information</h2><p>All project details, images, videos, floor plans and specifications are provided for general information and presentation purposes only, and do not constitute an offer or contract.</p>
<h2>Accuracy &amp; RERA</h2><p>Project details, dimensions, specifications and availability are subject to official RERA documentation (${RERA}, www.gujrera.gujarat.gov.in) and applicable approvals.</p>
<h2>Inquiries</h2><p>Submitting an inquiry or site-visit request does not guarantee property booking or allotment.</p>
<h2>Intellectual Property</h2><p>All website content, renders, logos, graphics and designs belong to their respective owners. Unauthorized copying or reproduction is prohibited.</p>
<h2>External Links</h2><p>We are not responsible for the content or services provided by third-party websites.</p>
<h2>Limitation of Liability</h2><p>The developer shall not be responsible for temporary website interruptions or reliance on illustrative website content, subject to applicable law.</p>
<h2>Governing Law</h2><p>These terms are governed by the applicable laws of India and Gujarat RERA regulations.</p>
<h2>Contact Us</h2><p>For any questions regarding these terms, please contact our team at <a href="${TEL}">${PHONE}</a>.</p>
<p class="legal-foot">The Stories by ${e(DEVELOPER)} – All Rights Reserved.</p>`);
};
