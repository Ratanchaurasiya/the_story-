/**
 * Optional lead forwarding for the static site (no custom backend required).
 *
 * Enquiries are always stored locally (see enquiry.service.js) and can be sent to the sales
 * team over WhatsApp. To also deliver every enquiry to an inbox/CRM, set at build time:
 *
 *   VITE_LEAD_ENDPOINT=https://formspree.io/f/xxxxxxx        (Formspree, Getform, Basin, ...)
 *   VITE_LEAD_ENDPOINT=https://api.web3forms.com/submit     (Web3Forms)
 *   VITE_LEAD_ACCESS_KEY=<key>                               (only for services that need one)
 *
 * When no endpoint is configured this is a no-op, so the site keeps working exactly as before.
 */
const LEAD_ENDPOINT = String(
  (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_LEAD_ENDPOINT) || '',
).trim();
const LEAD_ACCESS_KEY = String(
  (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_LEAD_ACCESS_KEY) || '',
).trim();

export const isLeadDeliveryConfigured = Boolean(LEAD_ENDPOINT);

export async function submitLead(formType, record) {
  if (!LEAD_ENDPOINT || typeof fetch === 'undefined') {
    return { delivered: false, reason: 'not-configured' };
  }

  const { fingerprint: _fingerprint, ts: _ts, ...fields } = record || {};
  const payload = {
    ...fields,
    formType,
    subject: `THE STORIES | NARANPURA — ${formType === 'site-visit' ? 'Site Visit Request' : 'Brochure Enquiry'} (${record?.referenceId || ''})`,
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    ...(LEAD_ACCESS_KEY ? { access_key: LEAD_ACCESS_KEY } : {}),
  };

  try {
    const response = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    return { delivered: response.ok, status: response.status };
  } catch {
    return { delivered: false, reason: 'network' };
  }
}
