# ADR-028: no image over 300 KB

Date: 2026-12-08
Status: accepted

## Context

Surge's on-page check (SEO-12, site-health) found 38 images over 300 KB on the homepage. All were the largest WebP candidates in a srcset: the 1440px figures, the 1920px hero and the 1080px phone hero, up to 516 KB. Every derivative was encoded at one quality (WebP 72, AVIF 52) whatever its size.

## Decision

1. `src/lib/images.ts` picks quality from the derivative's pixel count. Small files keep WebP 72 and AVIF 52; quality steps down past 0.7, 1.1, 1.6 and 2.2 megapixels. Widths, crops and srcsets do not change.
2. `scripts/fit-image-budget.mjs` runs at the end of `npm run build`. Any WebP or AVIF in `_astro` still over 290,000 bytes is re-encoded in place, same name and pixel size, at lower quality until it fits. A file that cannot fit fails the build.

## Why

- The large candidates are only picked by 2x screens, where lower quality at full resolution looks better than fewer pixels at high quality. Dropping the 1440 and 1920 widths would soften every retina screen.
- The build step is the guarantee: a new photo from Ricardo can never ship over the line, whatever its detail.

## Consequences

- A re-encoded file is compressed twice. The quality steps in `images.ts` keep that to the outliers; the build log names each one.
- If the log shows a photo hitting the last quality step, give it a smaller top width rather than lowering the floor.
