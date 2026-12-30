const rawSiteUrl =
  typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SITE_URL
    ? String(process.env.NEXT_PUBLIC_SITE_URL).trim().replace(/\/+$/, '')
    : 'https://thestories.in';

export const SITE_CONFIG = {
  siteUrl: rawSiteUrl,
  defaultLocale: 'en_IN',
  projectSlug: 'the-stories-naranpura',
};
