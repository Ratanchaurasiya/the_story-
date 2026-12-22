'use strict';
/** Responsive images from src/assets/images/ (each render ships as .jpg + full / 1200w / 800w .webp). */
const fs = require('node:fs');
const path = require('node:path');
const { e } = require('./utils');

const DIR = path.join(__dirname, '..', 'assets', 'images');
const URL = 'assets/images/';

/** Width and height of a JPEG, read from its SOF marker (no image library needed). */
function jpegSize(file) {
  const b = fs.readFileSync(file);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error('No JPEG size in ' + file);
}
const _sz = {};
const size = (name) => (_sz[name] ||= jpegSize(path.join(DIR, name)));
const has = (name) => fs.existsSync(path.join(DIR, name));

/** URL of the largest version of an image (WebP when available): used for lightbox links. */
const fullImg = (base) => URL + (has(base + '.webp') ? base + '.webp' : base + '.jpg');

/** <picture> with 800w / 1200w / full WebP and a JPEG fallback. lazy=false marks the LCP image. */
function pic(base, alt, sizes = '100vw', lazy = true, cls = '') {
  const [w, h] = size(base + '.jpg');
  const parts = [];
  if (has(base + '-800.webp')) parts.push(`${URL}${base}-800.webp 800w`);
  if (has(base + '-1200.webp')) parts.push(`${URL}${base}-1200.webp 1200w`);
  parts.push(`${fullImg(base)} ${w}w`);
  const l = lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"';
  const c = cls ? ` class="${cls}"` : '';
  return `<picture><source type="image/webp" srcset="${parts.join(', ')}" sizes="${sizes}">` +
    `<img src="${URL}${base}.jpg" width="${w}" height="${h}" alt="${e(alt)}"${l}${c}></picture>`;
}

module.exports = { pic, fullImg, URL };
