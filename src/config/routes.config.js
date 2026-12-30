import { stripAppBase } from '../utils/asset-url';
import { SITE_CONFIG } from './site.config';

export const APP_ROUTES = [
  '/',
  '/about',
  '/project-overview',
  '/highlights',
  '/sample-house',
  '/floor-plans',
  '/amenities',
  '/location',
  '/gallery',
  '/videos',
  '/contact',
  '/book-site-visit',
  '/privacy-policy',
  '/terms-and-conditions',
  '/logs',
];

export const ROUTE_TITLES = {
  '/': 'THE STORIES | Premium Residential Living',
  '/about': 'About Us — Urban Edge Buildcon, Nirvanaa Corp, Monarch & Advaitya | THE STORIES',
  '/project-overview': 'Project Overview — 26 Exclusive Units, Only 2 Per Floor | THE STORIES',
  '/highlights': 'Project Highlights & Signature Features | THE STORIES',
  '/sample-house': 'Interior Experiences — 3 BHK & 4 BHK Duplex Spaces | THE STORIES',
  '/floor-plans': 'Floor Plans & Specifications | THE STORIES',
  '/amenities': 'Amenities — Indoor Game, Gym, Personal Foyers & Rooftop | THE STORIES',
  '/location': 'Location & Connectivity — Naranpura, Ahmedabad | THE STORIES',
  '/gallery': 'Architectural Renders & Interior Gallery | THE STORIES',
  '/videos': 'Project Walkthrough & Films | THE STORIES',
  '/contact': 'Contact Us & Inquiries | THE STORIES',
  '/book-site-visit': 'Book a Private Site Visit | THE STORIES',
  '/privacy-policy': 'Privacy Policy | THE STORIES',
  '/terms-and-conditions': 'Terms & Conditions & Brochure Disclaimer | THE STORIES',
  '/logs': 'Enquiry & Site Visit Logs | THE STORIES',
  '/404': 'Page Not Found (404) | THE STORIES',
};

export const ROUTE_DESCRIPTIONS = {
  '/': 'Discover THE STORIES, an exclusive residential experience designed around comfort, elegance and contemporary living.',
  '/about': 'Developed by Urban Edge Buildcon in association with Nirvanaa Corp, Monarch, and Advaitya Group, and endorsed by Urvashi Rautela. Explore THE STORIES philosophy and homebuyer FAQs.',
  '/project-overview': 'Explore THE STORIES master vision: 26 exclusive units across Blocks A & B, only 2 units per floor, 12.0 mt. wide T.R.P Road frontage, personal lift with personal foyer, and lifetime free electricity.',
  '/highlights': 'Discover THE STORIES core highlights: 26 exclusive units, lifetime free electricity, personal lift with personal foyer, full-height glass windows, wide balconies, and 5 temples & Jain derasars nearby.',
  '/sample-house': 'Experience the palatial interiors of THE STORIES — full-height glass windows, L-shape kitchen space, wide balcony with airy surround, and dedicated wardrobe walk-in space.',
  '/floor-plans': 'Inspect verified Ground Floor, Typical Floor, Penthouse Lower & Upper Level plans, 3 BHK Unit Plans 1 & 2, 4 BHK Duplex Penthouse plans, and 7 material specifications.',
  '/amenities': 'Ground floor Indoor Game (32\'-0" x 24\'-8"), Gym (32\'-0" x 24\'-8"), grand arrival foyers, personal lifts, cellar & ground parking, and landscaped rooftop terrace.',
  '/location': 'Located beside Shree Natvar Pushti Sadan Haveli, near Veer Savarkar Sports Complex, Naranpura, Ahmedabad 380063 — surrounded by 5 temples & Jain derasars, schools, and 132 Feet Ring Road.',
  '/gallery': 'Explore day & dusk architectural renders, arrival foyer, living & pooja room, wide balcony view, L-shape kitchen, and master bedroom visuals of THE STORIES.',
  '/videos': 'Request a guided walkthrough or schedule a private visit to experience THE STORIES in Naranpura, Ahmedabad.',
  '/contact': 'Connect with THE STORIES inquiry desk at 9898 5 5454 2, download the official E-Brochure, or view directions to Naranpura.',
  '/book-site-visit': 'Book a private site visit at THE STORIES, Naranpura, Ahmedabad — beside Shree Natvar Pushti Sadan Haveli, near Veer Savarkar Sports Complex.',
  '/privacy-policy': 'Privacy framework and confidentiality terms for THE STORIES homebuyer site visit bookings and enquiries.',
  '/terms-and-conditions': 'Official brochure disclaimer, Gujarat RERA (RAA17503) disclosure, and terms for THE STORIES.',
  '/logs': 'View, filter, and export locally saved site visit bookings and brochure enquiries for THE STORIES.',
  '/404': 'The requested page could not be found. Return to Home or browse Floor Plans, Amenities, and Site Visit booking for THE STORIES.',
};

export const ROUTE_BREADCRUMBS = {
  '/about': 'About Us',
  '/project-overview': 'Project Overview',
  '/highlights': 'Project Highlights',
  '/sample-house': 'Interior Spaces',
  '/floor-plans': 'Floor Plans & Specifications',
  '/amenities': 'Amenities',
  '/location': 'Location & Connectivity',
  '/gallery': 'Gallery',
  '/videos': 'Walkthroughs',
  '/contact': 'Contact Us',
  '/book-site-visit': 'Book Site Visit',
  '/privacy-policy': 'Privacy Policy',
  '/terms-and-conditions': 'Terms & Conditions',
  '/logs': 'Enquiry & Visit Logs',
};

export function normalizePath(rawPath = '/') {
  const pathOnly = stripAppBase(String(rawPath).split('?')[0].split('#')[0].trim());
  if (!pathOnly || pathOnly === '/') return '/';
  const withoutTrailing = pathOnly.replace(/\/+$/, '').toLowerCase();
  if (
    !withoutTrailing ||
    withoutTrailing === '/overview' ||
    withoutTrailing === '/home' ||
    withoutTrailing === '/index.html'
  ) {
    return '/';
  }
  if (withoutTrailing === '/enquiry') {
    return '/book-site-visit';
  }
  if (withoutTrailing.endsWith('/index.html')) {
    const parent = withoutTrailing.slice(0, -'/index.html'.length);
    return parent || '/';
  }
  return withoutTrailing;
}

export function getRouteMeta(rawPath = '/') {
  const path = normalizePath(rawPath);
  return {
    path,
    title: ROUTE_TITLES[path] || ROUTE_TITLES['/404'],
    description: ROUTE_DESCRIPTIONS[path] || ROUTE_DESCRIPTIONS['/404'],
    breadcrumb: ROUTE_BREADCRUMBS[path] || 'Not Found',
    isKnown: Boolean(ROUTE_TITLES[path]),
  };
}

export const SITE_ICONS = {
  icon: [
    { url: '/favicon.ico?v=2', sizes: 'any' },
    { url: '/favicon.svg?v=2', type: 'image/svg+xml' },
    { url: '/favicon-32x32.png?v=2', sizes: '32x32', type: 'image/png' },
  ],
  shortcut: [{ url: '/favicon.ico?v=2' }],
  apple: [{ url: '/apple-touch-icon.png?v=2', sizes: '180x180', type: 'image/png' }],
};

export function buildPageMetadata(rawPath = '/') {
  const meta = getRouteMeta(rawPath);
  const canonicalPath = meta.path === '/' ? '/' : `${meta.path}/`;
  const absoluteUrl = `${SITE_CONFIG.siteUrl}${canonicalPath}`;
  const absoluteImage = `${SITE_CONFIG.siteUrl}/images/stories/elevation-dusk.webp`;
  const noIndex = meta.path === '/logs' || meta.path === '/404';
  return {
    title: meta.title,
    description: meta.description,
    icons: SITE_ICONS,
    alternates: noIndex ? undefined : { canonical: absoluteUrl },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      title: meta.title,
      description: meta.description,
      url: absoluteUrl,
      siteName: 'THE STORIES',
      locale: 'en_IN',
      images: [
        {
          url: absoluteImage,
          width: 1920,
          height: 1202,
          alt: 'THE STORIES Naranpura architectural elevation at dusk',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [absoluteImage],
    },
  };
}
