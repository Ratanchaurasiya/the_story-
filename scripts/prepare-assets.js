#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const PUB = path.join(ROOT, 'public');

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, ent.name);
    const d = path.join(dst, ent.name);
    if (ent.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

async function main() {
  fs.mkdirSync(PUB, { recursive: true });
  fs.rmSync(path.join(PUB, 'assets'), { recursive: true, force: true });
  copyDir(path.join(SRC, 'assets'), path.join(PUB, 'assets'));
  fs.copyFileSync(path.join(SRC, 'site.webmanifest'), path.join(PUB, 'site.webmanifest'));

  const css = fs.readFileSync(path.join(SRC, 'css', 'style.css'), 'utf8');
  const js = fs.readFileSync(path.join(SRC, 'js', 'main.js'), 'utf8');

  let minCss = css;
  let minJs = js;
  try {
    minCss = require('csso').minify(css).css;
  } catch {
    console.warn('csso not installed: copying unminified CSS');
  }
  try {
    const res = await require('terser').minify(js, { compress: true, mangle: true });
    if (res && res.code) minJs = res.code;
  } catch {
    console.warn('terser not installed: copying unminified JS');
  }

  fs.mkdirSync(path.join(PUB, 'css'), { recursive: true });
  fs.mkdirSync(path.join(PUB, 'js'), { recursive: true });
  fs.writeFileSync(path.join(PUB, 'css', 'style.min.css'), minCss);
  fs.writeFileSync(path.join(PUB, 'js', 'main.min.js'), minJs);
  const hlsSrc = path.join(ROOT, 'node_modules', 'hls.js', 'dist', 'hls.min.js');
  if (fs.existsSync(hlsSrc)) fs.copyFileSync(hlsSrc, path.join(PUB, 'js', 'hls.min.js'));
  console.log(`Prepared public/ assets (css ${css.length} -> ${minCss.length}, js ${js.length} -> ${minJs.length})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
