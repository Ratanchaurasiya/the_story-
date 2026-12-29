import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = resolve(ROOT_DIR, 'dist');
const SSR_DIR = resolve(ROOT_DIR, '.ssr-temp');
const SITE_URL = String(process.env.VITE_SITE_URL || 'https://thestories.in').trim().replace(/\/+$/, '');
const HOME_HERO_POSTER = '/images/stories/elevation-dusk.webp';

function canonicalFor(route) {
  if (!SITE_URL || route === '/404') return '';
  return route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
}

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function injectDocument(templateHtml, { html, title, description, route, canonicalUrl, preloadImage }) {
  let output = templateHtml.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered-route="${escapeHtmlAttr(route)}">${html}</div>`,
  );

  if (canonicalUrl) {
    if (/<meta property="og:url" content="[^"]*"\s*\/?>/.test(output)) {
      output = output.replace(
        /<meta property="og:url" content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
      );
    } else {
      output = output.replace(
        '</head>',
        `    <meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />\n  </head>`,
      );
    }
    output = output.replace(
      '</head>',
      `    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />\n  </head>`,
    );
  }

  if (preloadImage) {
    output = output.replace(
      '</head>',
      `    <link rel="preload" as="image" href="${escapeHtmlAttr(preloadImage)}" fetchpriority="high" />\n  </head>`,
    );
  }

  if (route === '/404' || route === '/logs') {
    output = output.replace(
      /<meta name="robots" content="[^"]*"\s*\/?>/,
      '<meta name="robots" content="noindex, follow" />',
    );
  }

  output = output.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtmlAttr(title)}</title>`,
  );

  output = output.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`,
  );

  output = output.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`,
  );

  output = output.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`,
  );

  output = output.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />`,
  );

  output = output.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(description)}" />`,
  );

  return output;
}

const SITEMAP_EXCLUDE = new Set(['/logs']);
const SITEMAP_PRIORITY = {
  '/': ['weekly', '1.0'],
  '/privacy-policy': ['yearly', '0.3'],
  '/terms-and-conditions': ['yearly', '0.3'],
};

function writeSitemap(routes) {
  if (!SITE_URL) return;
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = routes
    .filter((route) => !SITEMAP_EXCLUDE.has(route))
    .map((route) => {
      const [changefreq, priority] = SITEMAP_PRIORITY[route] || ['monthly', '0.8'];
      return `  <url>\n    <loc>${canonicalFor(route)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');
  writeFileSync(
    resolve(DIST_DIR, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    'utf8',
  );
  writeFileSync(
    resolve(DIST_DIR, 'robots.txt'),
    `User-agent: *\nAllow: /\nDisallow: /logs\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    'utf8',
  );
  console.log(`Generated sitemap.xml + robots.txt for ${SITE_URL}`);
}

async function run() {
  const templateHtml = readFileSync(resolve(DIST_DIR, 'index.html'), 'utf8');
  const ssrEntryUrl = pathToFileURL(resolve(SSR_DIR, 'entry-prerender.js')).href;
  const { ROUTES, renderRoute } = await import(ssrEntryUrl);

  for (const route of ROUTES) {
    const rendered = renderRoute(route);
    const pageHtml = injectDocument(templateHtml, {
      ...rendered,
      route,
      canonicalUrl: canonicalFor(route),
      preloadImage: route === '/' ? HOME_HERO_POSTER : '',
    });

    if (route === '/') {
      const targetFile = resolve(DIST_DIR, 'index.html');
      writeFileSync(targetFile, pageHtml, 'utf8');
      console.log(`Pre-rendered ${route} -> ${targetFile}`);
    } else {
      const cleanSeg = route.replace(/^\/+/, '');
      const dirPath = resolve(DIST_DIR, cleanSeg);
      mkdirSync(dirPath, { recursive: true });
      const targetFile = resolve(dirPath, 'index.html');
      writeFileSync(targetFile, pageHtml, 'utf8');
      console.log(`Pre-rendered ${route} -> ${targetFile}`);
    }
  }

  // Generate standalone 404.html pre-rendered with the branded NotFoundPage
  const notFoundRendered = renderRoute('/404');
  const notFoundHtml = injectDocument(templateHtml, { ...notFoundRendered, route: '/404' });
  const notFoundTarget = resolve(DIST_DIR, '404.html');
  writeFileSync(notFoundTarget, notFoundHtml, 'utf8');
  console.log(`Pre-rendered /404 -> ${notFoundTarget}`);

  writeSitemap(ROUTES);
  rmSync(SSR_DIR, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
