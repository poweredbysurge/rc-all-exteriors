#!/usr/bin/env node
// No image in the output may weigh more than 300 KB (the SEO-12 speed check,
// ADR-034). The pipeline encodes every derivative at one quality, and a wide
// crop of a shingle roof can land well over that. Any AVIF or WebP over the
// budget is encoded again here, one quality step at a time, until it fits.
// The file keeps its name, so nothing in the HTML changes. check-integrity
// fails the gate on anything still over.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

export const MAX_BYTES = 300 * 1000;
// A little under the budget, so a file never sits on the line.
const TARGET = 285 * 1000;
const STEPS = { webp: [64, 58, 52, 46, 40], avif: [46, 41, 36, 31] };

const root = fileURLToPath(new URL('..', import.meta.url));
const kb = (bytes) => `${Math.round(bytes / 1000)} KB`;

for (const out of ['.vercel/output/static', 'dist/client', 'dist'].map((d) => join(root, d))) {
  const assets = join(out, '_astro');
  if (!existsSync(assets)) continue;
  let fitted = 0;
  for (const name of readdirSync(assets)) {
    const format = /\.(webp|avif)$/i.exec(name)?.[1].toLowerCase();
    if (!format) continue;
    const file = join(assets, name);
    const before = statSync(file).size;
    if (before <= MAX_BYTES) continue;
    const input = readFileSync(file);
    let best = null;
    for (const quality of STEPS[format]) {
      best = await sharp(input)[format]({ quality }).toBuffer();
      if (best.length <= TARGET) break;
    }
    if (best.length >= before) continue;
    writeFileSync(file, best);
    fitted += 1;
    if (best.length > MAX_BYTES) console.error(`fit-images: ${name} is still ${kb(best.length)} at the lowest quality. Use a narrower width for it.`);
    else console.log(`fitted ${name}: ${kb(before)} to ${kb(best.length)}`);
  }
  console.log(`fit-images: ${fitted} file${fitted === 1 ? '' : 's'} brought under ${kb(MAX_BYTES)} in ${out.replace(root, '')}`);
}
