#!/usr/bin/env node
// Compose a labelled grid of renders so a family of characters can be judged together.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, basename, dirname } from 'node:path';

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const images = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!images.length) {
  console.error('usage: node scripts/contact-sheet.mjs <img.png...> [--out out/contact-sheet.png] [--columns 3] [--cell 192] [--title "family"]');
  process.exit(2);
}
for (const p of images) if (!existsSync(p)) { console.error(`no such file: ${p}`); process.exit(2); }

const out = resolve(flag('out', 'out/contact-sheet.png'));
mkdirSync(resolve(out, '..'), { recursive: true });
const columns = Number(flag('columns', 3));
const cell = Number(flag('cell', 192));
const title = flag('title', '');

function chromeBinary() {
  for (const c of [process.env.CHROME, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].filter(Boolean)) {
    try { execFileSync(c, ['--version'], { stdio: 'ignore' }); return c; } catch {}
  }
  console.error('no Chromium binary found; set CHROME=/path/to/chrome');
  process.exit(3);
}

// captions disambiguate: a bare filename when unique, parent/filename when not
const names = images.map((p) => basename(p));
const cards = images.map((p) => {
  const data = readFileSync(p).toString('base64');
  const label = names.filter((n) => n === basename(p)).length > 1
    ? `${basename(dirname(p))}/${basename(p)}`
    : basename(p);
  return `<figure><img src="data:image/png;base64,${data}" width="${cell}" height="${cell}"><figcaption>${label}</figcaption></figure>`;
}).join('\n');

const html = `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;padding:24px;background:#F7F4EC;font:13px/1.4 system-ui,sans-serif;color:#2A2418}
h1{font-size:15px;letter-spacing:.08em;text-transform:uppercase;margin:0 0 18px}
main{display:grid;grid-template-columns:repeat(${columns},${cell}px);gap:18px}
figure{margin:0;background:#fff;border:1px solid #E2DCCB;border-radius:10px;overflow:hidden}
img{display:block}
figcaption{padding:6px 8px;font-size:11px;color:#6B6455;border-top:1px solid #EFE9DA}
</style>${title ? `<h1>${title}</h1>` : ''}<main>${cards}</main>`;

const work = mkdtempSync(join(tmpdir(), 'csv-sheet-'));
writeFileSync(join(work, 'sheet.html'), html);
const width = 48 + columns * cell + (columns - 1) * 18;
const rows = Math.ceil(images.length / columns);
const height = 48 + (title ? 40 : 0) + rows * (cell + 62) + (rows - 1) * 18;

const chrome = chromeBinary();
const base = ['--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--allow-file-access-from-files',`--window-size=${width},${height}`,'--virtual-time-budget=2000',`--screenshot=${out}`,`file://${join(work, 'sheet.html')}`];
try { execFileSync(chrome, base, { stdio: 'ignore' }); } catch { execFileSync(chrome, ['--no-sandbox', ...base], { stdio: 'ignore' }); }
if (!existsSync(out)) { console.error('contact sheet failed'); process.exit(4); }
console.log(`contact sheet  ${out}  ${width}x${height}  (${images.length} render(s), ${columns} per row)`);
