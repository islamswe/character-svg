#!/usr/bin/env node
// Compare two renders: side-by-side, a difference map, and the share of pixels that differ.
// Pixel maths runs inside the headless browser on canvas, so there are no npm dependencies.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, basename } from 'node:path';

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const [before, after] = positional;
if (!before || !after) {
  console.error('usage: node scripts/compare.mjs <before.png> <after.png> [--out diff.png] [--label-before A] [--label-after B] [--tolerance 12]');
  process.exit(2);
}
for (const p of [before, after]) if (!existsSync(p)) { console.error(`no such file: ${p}`); process.exit(2); }

const out = resolve(flag('out', 'diff.png'));
mkdirSync(resolve(out, '..'), { recursive: true });
const labelBefore = flag('label-before', basename(before));
const labelAfter = flag('label-after', basename(after));
const tolerance = Number(flag('tolerance', 12));

const b64 = (p) => readFileSync(p).toString('base64');

const html = `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;padding:20px;background:#F7F4EC;font:13px/1.4 system-ui,sans-serif;color:#2A2418}
h1{font-size:14px;letter-spacing:.08em;text-transform:uppercase;margin:0 0 14px}
section{display:flex;gap:16px;align-items:flex-start;margin-bottom:16px}
figure{margin:0;background:#fff;border:1px solid #E2DCCB;border-radius:8px;overflow:hidden}
img,canvas{display:block;width:256px;height:256px;image-rendering:pixelated}
figcaption{padding:5px 8px;font-size:11px;color:#6B6455;border-top:1px solid #EFE9DA}
#stats{font:12px/1.6 ui-monospace,monospace;white-space:pre;background:#fff;border:1px solid #E2DCCB;border-radius:8px;padding:12px 14px}
</style>
<h1>difference report</h1>
<section>
  <figure><img id="a" src="data:image/png;base64,${b64(before)}"><figcaption>${labelBefore}</figcaption></figure>
  <figure><img id="b" src="data:image/png;base64,${b64(after)}"><figcaption>${labelAfter}</figcaption></figure>
  <figure><canvas id="d" width="256" height="256"></canvas><figcaption>difference (red = beyond tolerance)</figcaption></figure>
  <figure><canvas id="o" width="256" height="256"></canvas><figcaption>overlay (blend: difference)</figcaption></figure>
</section>
<pre id="stats">computing…</pre>
<script>
const tol = ${tolerance};
const a = document.getElementById('a'), b = document.getElementById('b');
function px(img){
  const c = document.createElement('canvas');
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const x = c.getContext('2d'); x.drawImage(img,0,0);
  return { data: x.getImageData(0,0,c.width,c.height).data, w: c.width, h: c.height };
}
function run(){
  const A = px(a), B = px(b);
  const w = Math.min(A.w, B.w), h = Math.min(A.h, B.h);
  const scale = Math.max(w, h) / 256;
  const dc = document.getElementById('d').getContext('2d');
  const oc = document.getElementById('o').getContext('2d');
  const dimg = dc.createImageData(w, h);
  const oimg = oc.createImageData(w, h);
  let over = 0, sum = 0, worst = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const dr = Math.abs(A.data[i] - B.data[i]);
      const dg = Math.abs(A.data[i+1] - B.data[i+1]);
      const db = Math.abs(A.data[i+2] - B.data[i+2]);
      const m = Math.max(dr, dg, db);
      sum += m; if (m > worst) worst = m;
      if (m > tol) over++;
      const j = i;
      dimg.data[j] = m > tol ? 214 : 255 - Math.min(60, m * 2);
      dimg.data[j+1] = m > tol ? 58 : 255 - Math.min(60, m * 2);
      dimg.data[j+2] = m > tol ? 58 : 255 - Math.min(60, m * 2);
      dimg.data[j+3] = 255;
      oimg.data[j] = Math.abs(A.data[i] - B.data[i]);
      oimg.data[j+1] = Math.abs(A.data[i+1] - B.data[i+1]);
      oimg.data[j+2] = Math.abs(A.data[i+2] - B.data[i+2]);
      oimg.data[j+3] = 255;
    }
  }
  // scale the maps into the 256x256 canvases
  const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
  tmp.getContext('2d').putImageData(dimg, 0, 0);
  dc.imageSmoothingEnabled = false; dc.drawImage(tmp, 0, 0, 256, 256);
  const tmp2 = document.createElement('canvas'); tmp2.width = w; tmp2.height = h;
  tmp2.getContext('2d').putImageData(oimg, 0, 0);
  oc.imageSmoothingEnabled = false; oc.drawImage(tmp2, 0, 0, 256, 256);
  const total = w * h;
  document.getElementById('stats').textContent =
    'before        ${labelBefore} (' + A.w + 'x' + A.h + ')\\n' +
    'after         ${labelAfter} (' + B.w + 'x' + B.h + ')\\n' +
    'compared      ' + w + 'x' + h + ' px\\n' +
    'tolerance     ' + tol + ' / 255 per channel\\n' +
    'mismatch      ' + (100 * over / total).toFixed(2) + '% of pixels\\n' +
    'mean delta    ' + (sum / total).toFixed(2) + ' / 255\\n' +
    'largest delta ' + worst + ' / 255';
  document.title = 'done ' + (100 * over / total).toFixed(2);
}
if (a.complete && b.complete) run(); else { let n = 0; const go = () => { if (++n === 2) run(); }; a.onload = go; b.onload = go; }
</script>`;

function chromeBinary() {
  for (const c of [process.env.CHROME, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].filter(Boolean)) {
    try { execFileSync(c, ['--version'], { stdio: 'ignore' }); return c; } catch {}
  }
  console.error('no Chromium binary found; set CHROME=/path/to/chrome');
  process.exit(3);
}
const chrome = chromeBinary();
const work = mkdtempSync(join(tmpdir(), 'csv-cmp-'));
const page = join(work, 'cmp.html');
writeFileSync(page, html);
const common = ['--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--allow-file-access-from-files','--virtual-time-budget=4000'];

let dom = '';
try {
  dom = execFileSync(chrome, [...common, '--dump-dom', `file://${page}`], { encoding: 'utf8' });
} catch {
  dom = execFileSync(chrome, ['--no-sandbox', ...common, '--dump-dom', `file://${page}`], { encoding: 'utf8' });
}
const stats = (dom.match(/<pre id="stats">([\s\S]*?)<\/pre>/) || [])[1] || 'stats unavailable';

const shot = [...common, `--window-size=1120,420`, `--screenshot=${out}`, `file://${page}`];
try { execFileSync(chrome, shot, { stdio: 'ignore' }); } catch { execFileSync(chrome, ['--no-sandbox', ...shot], { stdio: 'ignore' }); }
if (!existsSync(out)) { console.error('difference map failed'); process.exit(4); }

console.log(stats.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
console.log(`map           ${out}`);
