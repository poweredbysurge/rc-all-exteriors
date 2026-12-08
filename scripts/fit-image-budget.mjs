#!/usr/bin/env node
// No image on a page may weigh more than 300 KB (ADR-028, Surge on-page check
// SEO-12). src/lib/images.ts lowers quality as a derivative gets bigger, which
// lands most of them under the line in one encode from the original. This is
// the backstop for the rest: a derivative still over the line is re-encoded in
// place, same name and pixel size, one quality step at a time until it fits.
// One that cannot fit at the last step fails the build.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// 290,000 bytes: under the line whether the checker counts a KB as 1000 or 1024.
const BUDGET = 290_000;
const STEPS = {
  webp: [50, 44, 38, 32, 26],
  avif: [40, 34, 28, 24, 20],
};
const kb = (bytes) => `${Math.round(bytes / 1000)} KB`;

const root = fileURLToPath(new URL('..', import.meta.url));
let fitted = 0;
let heaviest = 0;
for (const out of ['.vercel/output/static', 'dist/client', 'dist'].map((d) => join(root, d))) {
  const assets = join(out, '_astro');
  if (!existsSync(assets)) continue;
  for (const name of readdirSync(assets)) {
    const format = /\.(webp|avif)$/i.exec(name)?.[1].toLowerCase();
    if (!format) continue;
    const full = join(assets, name);
    const before = statSync(full).size;
    if (before <= BUDGET) {
      heaviest = Math.max(heaviest, before);
      continue;
    }
    const input = readFileSync(full);
    let done = null;
    for (const quality of STEPS[format]) {
      const output = await sharp(input)[format]({ quality }).toBuffer();
      if (output.length <= BUDGET) {
        done = { output, quality };
        break;
      }
    }
    if (!done) {
      console.error(`fit-image-budget: ${name} is ${kb(before)} and does not fit 300 KB at quality ${STEPS[format].at(-1)}. Use a smaller width for it.`);
      process.exitCode = 1;
      continue;
    }
    writeFileSync(full, done.output);
    fitted += 1;
    heaviest = Math.max(heaviest, done.output.length);
    console.log(`fitted ${name}: ${kb(before)} to ${kb(done.output.length)} (quality ${done.quality})`);
  }
}
console.log(`fit-image-budget: ${fitted} re-encoded, heaviest image now ${kb(heaviest)}.`);
