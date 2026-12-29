const rawSiteUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL).trim().replace(/\/+$/, '')
    : 'https://thestories.in';

export const SITE_CONFIG = {
  siteUrl: rawSiteUrl,
  defaultLocale: 'en_IN',
  projectSlug: 'the-stories-naranpura',
};
