# ADR-034: 300 KB image budget and lighter phone heroes

**Date:** 2027-01-01
**Status:** Proposed. On branch `task/eaf10074`, not merged. Mario or Sam approve by merging.

## Context

The SEO-12 on-page check (site-health.ts) failed the site on speed only. The noindex and schema checks passed, so nothing changed there.

- Homepage: 47 image files over 300 KB, the largest 516 KB (`rc-ricardo-on-roof`, WebP).
- Springfield, Lorton and Alexandria city pages: LCP 2.7 to 2.8 s on a phone, against a 2.5 s goal.

The pipeline (`src/lib/images.ts`) encodes every derivative at one quality (AVIF 52, WebP 72). A wide crop of a shingle roof is dense detail, so its larger widths land well over 300 KB while most photos stay under.

## Decisions

1. **A 300 KB budget on every AVIF and WebP in the output.** `scripts/fit-images.mjs` runs at the end of `npm run build`. Any file over the budget is encoded again, one quality step at a time (WebP 64 down to 40, AVIF 46 down to 31), until it is under 285 KB. The file keeps its name, so the HTML, the srcset and the width and height attributes do not change. Photos already under the budget are not touched.
2. **The gate enforces it.** `check-integrity` fails on any AVIF or WebP over 300 KB.
3. **Phone hero files are encoded harder** (AVIF 40, WebP 60, was 52 and 72). The phone hero sits behind a 45 percent scrim and the headline, and it is the LCP image on every hero page. Desktop hero and body photos keep the site default.

## Trade-offs

- The second encode starts from the first encode, not from the original photo, so an affected file loses a little more detail than a single encode at the same quality would. It applies only to the largest widths of the densest photos. Doing it from the original would mean measuring every derivative before Astro writes it, which roughly doubles a build that already takes 25 minutes cold.
- If a file is still over at the lowest step, `fit-images` says so and the gate fails. The fix then is a narrower width for that photo, not a lower quality.
- Lower quality on the phone hero is a visual change. Look at three heroes on a phone before merging.

## Not measured in this run

The build did not finish in this run (the check tool stopped after 347 seconds; a cold build is about 25 minutes), so `fit-images` and the gate have not run on this change. Build and run `npm run check:production` before merging.

LCP was not re-measured: this run had no browser and no Lighthouse. The change cuts the bytes of the LCP image; whether the three city pages now land under 2.5 s is for the next site-health run to say.
