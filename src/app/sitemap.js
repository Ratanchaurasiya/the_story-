import { SITE } from '../lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date();
  const pages = [
    '',
    'project.html',
    'floor-plans.html',
    'amenities.html',
    'location.html',
    'gallery.html',
    'contact.html',
    'sitemap.html',
    'privacy.html',
    'terms.html',
  ];

  return pages.map((p) => ({
    url: `${SITE}/${p}`,
    lastModified,
  }));
}
