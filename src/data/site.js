'use strict';
/** Site settings, contact details and SEO defaults. Change project facts here. */

const SITE = (process.env.SITE_URL || 'https://thestories.propkingrealty.co.in').replace(/\/+$/, '');
const LEADS_API = 'https://api.propkingrealty.co.in'; // forms post to LEADS_API + /api/leads
const PROJECT_KEY = 'the-stories-naranpura';
const GTM_ID = '';      // e.g. 'GTM-XXXXXXX'; empty = no tag
const GSC_VERIFY = '';  // Google Search Console HTML-tag token; empty = none

const PHONE = '+91 98985 54542';
const TEL = 'tel:+919898554542';
const WA = 'https://wa.me/919898554542?text=' + encodeURIComponent("Hi, I'm interested in The Stories, Naranpura (3 BHK & 4 BHK Duplex).");
const ADDRESS = 'Beside Shree Natvar Pushti Sadan Haveli, Nr. Veer Savarkar (Naranpura) Sports Complex, Naranpura, Ahmedabad, Gujarat 380063';
const RERA = 'RAA17503';
const DEVELOPER = 'Urban Edge Buildcon';
const MAPS = 'https://maps.app.goo.gl/Kha4R12j9wo4GKWB8';
const BROCHURE = 'https://rebrand.ly/le9fszl';
const PROJECT_VIDEO = 'https://rebrand.ly/j1xfwwt';
const SAMPLE_VIDEO = 'https://rebrand.ly/f1n54pk';

// Brand files (paths relative to the site root)
const LOGO = 'assets/images/logo-light.svg';
const APP_ICON = 'assets/icons/icon-512.png';

// Social sharing (Open Graph & Twitter/X)
const OG_IMG = SITE + '/assets/images/the-stories-og.jpg';
const OG_ALT = 'The Stories – 26 Exclusive 3 BHK & 4 BHK Duplex Residences in Naranpura, Ahmedabad';
const HOME_OG = [
  'The Stories – 3 BHK Palatial Living & 4 BHK Duplex in Naranpura, Ahmedabad',
  '26 Families – 26 Stories. Pure residential living with only 2 units per floor, personal lift access, 2 allotted car parkings, 3 master bedrooms & separate kitchen concept near Naranpura Sports Complex.',
  '26 exclusive 3 BHK & 4 BHK Duplex residences near Naranpura Sports Complex, Ahmedabad. Personal lift, 2 car parkings & pure residential living.',
];

module.exports = { SITE, LEADS_API, PROJECT_KEY, GTM_ID, GSC_VERIFY, PHONE, TEL, WA, ADDRESS, RERA, DEVELOPER, MAPS, BROCHURE, PROJECT_VIDEO, SAMPLE_VIDEO, LOGO, APP_ICON, OG_IMG, OG_ALT, HOME_OG };
