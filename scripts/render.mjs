#!/usr/bin/env node
// Rasterise an SVG at exact pixel sizes through headless Chromium.
// No npm dependencies; requires a Chromium-family binary on PATH or in $CHROME.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, basename } from 'node:path';

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith('--'));
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};

if (!input) {
  console.error('usage: node scripts/render.mjs <file.svg> [--out DIR] [--sizes 32,128,512] [--background none|#hex]');
  process.exit(2);
}

const svgPath = resolve(input);
if (!existsSync(svgPath)) {
  console.error(`no such file: ${svgPath}`);
  process.exit(2);
}

const outDir = resolve(flag('out', '.'));
mkdirSync(outDir, { recursive: true });
const sizes = String(flag('sizes', '32,128,512'))
  .split(',')
  .map((s) => Number(s.trim()))
  .filter((n) => Number.isFinite(n) && n > 0);
const background = flag('background', 'none');

const svg = readFileSync(svgPath, 'utf8');

// --- audit -----------------------------------------------------------------
const findings = [];
if (/<image\b/i.test(svg)) findings.push('contains <image> (raster reference)');
if (/data:image\//i.test(svg)) findings.push('contains an inline data: image');
if (/xlink:href\s*=\s*["'](?!#)/i.test(svg)) findings.push('contains an external href');
if (/<polygon[^>]*points\s*=\s*["'][^"']{4000,}/i.test(svg)) findings.push('contains a very large polygon (possible auto-trace)');
const groups = [...svg.matchAll(/<g[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
const pathCount = (svg.match(/<path\b/g) || []).length;
const viewBox = (svg.match(/viewBox\s*=\s*["']([^"']+)["']/i) || [])[1] || null;

console.log(`file        ${basename(svgPath)}`);
console.log(`bytes       ${Buffer.byteLength(svg)}`);
console.log(`viewBox     ${viewBox ?? 'MISSING (add viewBox; a fixed width/height will not scale)'}`);
console.log(`groups      ${groups.length}${groups.length ? ': ' + groups.join(', ') : ''}`);
console.log(`paths       ${pathCount}`);
console.log(`audit       ${findings.length ? 'FAIL - ' + findings.join('; ') : 'clean (no raster, no trace-sized polygons)'}`);

// --- render ----------------------------------------------------------------
function chromeBinary() {
  const candidates = [process.env.CHROME, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].filter(Boolean);
  for (const c of candidates) {
    try {
      execFileSync(c, ['--version'], { stdio: 'ignore' });
      return c;
    } catch {}
  }
  console.error('no Chromium binary found; set CHROME=/path/to/chrome');
  process.exit(3);
}

const chrome = chromeBinary();
const work = mkdtempSync(join(tmpdir(), 'csv-render-'));
const svgName = 'character.svg';
writeFileSync(join(work, svgName), svg);

function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const written = [];
for (const size of sizes) {
  const bg = background === 'none' ? 'transparent' : background;
  const html = `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;padding:0;background:${bg}}
img{display:block;width:${size}px;height:${size}px}
</style><img src="${svgName}">`;
  writeFileSync(join(work, 'page.html'), html);
  const out = join(outDir, `${basename(svgPath, '.svg')}-${size}.png`);
  const base = [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--allow-file-access-from-files',
    `--window-size=${size},${size}`,
    '--virtual-time-budget=1500',
    `--screenshot=${out}`,
    `file://${join(work, 'page.html')}`,
  ];
  try {
    execFileSync(chrome, base, { stdio: 'ignore' });
  } catch {
    execFileSync(chrome, ['--no-sandbox', ...base], { stdio: 'ignore' });
  }
  const actual = existsSync(out) ? pngSize(readFileSync(out)) : null;
  if (!actual) {
    console.error(`render failed at ${size}px`);
    process.exit(4);
  }
  const ok = actual.width === size && actual.height === size;
  written.push({ out, ...actual, ok });
  console.log(`render      ${out}  ${actual.width}x${actual.height}${ok ? '' : '  (expected ' + size + 'x' + size + ')'}`);
}

console.log(`\n${written.length} render(s) written. Inspect the smallest first: if the silhouette is not identifiable there, the shape is wrong, not the detail.`);
