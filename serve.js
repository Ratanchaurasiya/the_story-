#!/usr/bin/env node
'use strict';
/**
 * Local preview of the built static site (dist/), with the same redirects, 404 page,
 * compression and headers as deploy/.htaccess and deploy/nginx-static.conf.
 * No dependencies.   npm run preview   ->   http://localhost:8080
 * This is for checking the site before upload; the live site needs no Node process.
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

/** Load key=value pairs from .env without overriding existing process.env values. */
function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const rawLine of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}
loadEnv(path.join(__dirname, '.env'));

const OUT_DIR = path.join(__dirname, 'out');
const DIST = fs.existsSync(path.join(OUT_DIR, 'index.html')) ? OUT_DIR : path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT) || 8080;
const LEADS_API_ORIGIN = (() => {
  const raw = (process.env.LEADS_API || 'https://api.propkingrealty.co.in').trim();
  try { return new URL(raw).origin; } catch { return 'https://api.propkingrealty.co.in'; }
})();

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.m3u8': 'application/vnd.apple.mpegurl', '.ts': 'video/mp2t', '.pdf': 'application/pdf',
};
const COMPRESS = new Set(['.html', '.css', '.js', '.json', '.xml', '.txt', '.webmanifest', '.svg', '.m3u8']);

// Legacy / alternate URLs -> canonical pages (keep in step with deploy/.htaccess and deploy/nginx-static.conf)
const REDIRECTS = {
  '/index.html': '/', '/home': '/', '/ai-studio': '/', '/ai-studio.html': '/', '/sitemap': '/sitemap.html',
  '/spaces': '/amenities.html', '/spaces.html': '/amenities.html', '/about': '/project.html',
  '/floor-plans': '/floor-plans.html', '/master-plan': '/floor-plans.html', '/master-plan.html': '/floor-plans.html',
  '/tour': '/gallery.html', '/tour.html': '/gallery.html', '/gallery': '/gallery.html',
  '/enquire': '/contact.html', '/enquire.html': '/contact.html', '/contact': '/contact.html',
  '/privacy-policy': '/privacy.html', '/terms-and-conditions': '/terms.html',
};

const SECURITY = {
  'Content-Security-Policy': `default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; media-src 'self' https:; connect-src 'self' ${LEADS_API_ORIGIN} https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://www.googletagmanager.com; frame-src https://www.googletagmanager.com https://www.google.com https://maps.google.com https://drive.google.com; frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self' ${LEADS_API_ORIGIN}`,
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
};

function send(req, res, file, status = 200) {
  const ext = path.extname(file).toLowerCase();
  const headers = { ...SECURITY, 'Content-Type': TYPES[ext] || 'application/octet-stream' };
  headers['Cache-Control'] = ext === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=2592000';
  if (status === 404) headers['X-Robots-Tag'] = 'noindex';
  const stat = fs.statSync(file);
  const accept = String(req.headers['accept-encoding'] || '');
  if (COMPRESS.has(ext) && /\bgzip\b/.test(accept)) {
    headers['Content-Encoding'] = 'gzip';
    headers.Vary = 'Accept-Encoding';
    res.writeHead(status, headers);
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(file).pipe(zlib.createGzip()).pipe(res);
  }
  // Byte ranges, so the video can be scrubbed
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (range && status === 200) {
    const start = range[1] ? Number(range[1]) : stat.size - Number(range[2]);
    const end = range[1] && range[2] ? Math.min(Number(range[2]), stat.size - 1) : stat.size - 1;
    if (start >= 0 && start <= end) {
      res.writeHead(206, { ...headers, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Content-Length': end - start + 1 });
      return req.method === 'HEAD' ? res.end() : fs.createReadStream(file, { start, end }).pipe(res);
    }
  }
  res.writeHead(status, { ...headers, 'Accept-Ranges': 'bytes', 'Content-Length': stat.size });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  const url = new URL(req.url, 'http://localhost');
  let p;
  try { p = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end(); }
  const bare = p.length > 1 ? p.replace(/\/+$/, '') : p;
  const to = REDIRECTS[bare.toLowerCase()] || (p !== bare && bare.endsWith('.html') ? bare : null);
  if (to) { res.writeHead(301, { Location: to + url.search }); return res.end(); }

  const file = path.join(DIST, p.endsWith('/') ? p + 'index.html' : p);
  const ok = file.startsWith(DIST + path.sep) && !path.basename(file).startsWith('.') && fs.existsSync(file) && fs.statSync(file).isFile();
  if (ok) return send(req, res, file);
  send(req, res, path.join(DIST, '404.html'), 404);
});

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('dist/ is empty. Run "npm run build" first.');
  process.exit(1);
}
server.listen(PORT, () => console.log(`Previewing dist/ on http://localhost:${PORT}`));
