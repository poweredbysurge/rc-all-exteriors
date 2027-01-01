# Working order: RC All Exteriors

## 2027-01-01: 300 KB image budget and lighter phone heroes (ADR-034). On branch `task/eaf10074`, NOT merged, NOT built

**Done (code only)**
- SEO-12 on-page check: only the speed kind failed (47 homepage image files over 300 KB, LCP 2.7 to 2.8 s on Springfield, Lorton and Alexandria). Noindex and schema had no findings, so nothing changed there.
- `scripts/fit-images.mjs` (new) runs at the end of `npm run build` and encodes any AVIF or WebP over 300 KB again until it is under 285 KB. Same file names, so the HTML does not change.
- `scripts/check-integrity.mjs` fails on any AVIF or WebP over 300 KB.
- `src/lib/images.ts`: phone hero files at AVIF 40 and WebP 60 (was 52 and 72). Desktop hero and body photos unchanged.

**Not verified**
- The build did not finish in this run: the check tool stopped after 347 seconds with no output (a cold build is about 25 minutes). So `fit-images`, `check` and `check:production` have not run on this change, and no page was looked at.
- LCP was not re-measured (no browser, no Lighthouse).

**Open**
- Mario or Sam: build on the Mac, confirm `fit-images` prints its list and `check:production` passes, look at three phone heroes (home, Springfield, Lorton) at 390, then push and merge. Re-run the site-health check after the deploy for the LCP numbers.

**Resume:** `npm run build && npm run check:production`, then `node scripts/serve-static.mjs 4399` and `BASE_URL=http://localhost:4399 npm run check:layout`.

## 2026-12-23: RooferID badge in the footer (ADR-032). Published to main (Mario asked for it Dec 23)

**Done**
- "Verified Owner · 2026" badge under the Google rating chip, linked to the RooferID listing. Hosted at `public/logos/rooferid-verified-owner.svg`, because RooferID's own image address now shows "Top 10 in Prince William County".

**Open**
- Swap the SVG when RooferID issues a 2027 badge.

**Resume:** `npm run build && npm run check:production`, then `node scripts/serve-static.mjs 4399` and open any page's footer.

## 2026-12-17: Question refresh on the repair or replacement guide (ADR-031). On branch `task/ed42c1b6`, NOT merged

**Done**
- `/guides/roof-repair-or-replacement/`: new H2 "How do I know if I need a roof repair or a full replacement?" with its answer, after the intro and before "The quick test". Copy in `copy/guides-2.md` ("Short answer"), drawn by the new `faq` case in `src/components/ArticlePage.astro`. The same pair is the first FAQPage entry.

**Open**
- Mario or Sam: push `task/ed42c1b6` and merge to main (that publishes), then request indexing for the URL.
- The page was not looked at in a browser at 390 and 1440 in this run (no browser). Check it on the preview deploy.
- No `[MODIFIED]` date added, so the hero shows no "Updated" line. Say if it should.

**Resume:** `npm run build && npm run check:production`, then `node scripts/serve-static.mjs 4399` and open `http://localhost:4399/guides/roof-repair-or-replacement/`.

## 2026-12-16: Shorter footer (ADR-030). Published to main (Mario approved Dec 16)

**Done**
- Footer rebuilt as Mario's option 1: each group shows a shortlist plus a "View all" link. Desktop 657px (was about 1,150px). Picks in `src/data/nav.ts`.
- Gates: build, `check`, `check:production`, `check:layout` pass.

**Open**
- Nothing. Check the live footer after the Vercel deploy.

**Resume:** `npm run build && npm run check:production`, then `node scripts/serve-static.mjs 4399` and open any page's footer.

## 2026-12-16: January pages ready to launch (ADR-029). On branch `claude/january-pages-launch`, NOT merged

**Done**
- Six launch issues fixed: Woodbridge title and H1 ("Roofing Company in Woodbridge, VA"), leak vs emergency lanes split and cross-linked, house number blurred in both mansard photos, last Brava "50-year" lines, Dale City and Lake Ridge dates verified and written in, no RC prices.
- Seven real Google reviews placed word for word. Ricardo's Woodbridge photos added (`wbCompassTruck`, `wbSouthgateRidge`).
- Copy re-scored with surge-copy-max: 88 to 89 on all six, gates pass.
- `JANUARY_PAGES_LIVE = true` on the branch. Gates: build, `check`, `check:production` pass, `audit:rhythm` advisory only. `check:layout` passes.

**Open**
- Mario's OK, then merge the branch to main (that publishes). After the merge: request indexing for the six URLs, set the Page Tracker rows to Live, note HQ card e549915d.
- From Ricardo, not blocking: photos of the December chimney flashing repair (`leak-repair-job`), a review from the Annandale Brava customer, more Brava photos.

**Resume:** `git checkout claude/january-pages-launch && npm run build && npm run check:production`, then `node scripts/serve-static.mjs 4399`.

## 2026-12-08: Services hub expanded (ADR-028). Published to main (Mario approved Dec 8)

**Done**
- `/services/` rewritten to the hub blueprint (about 1,215 words, was 496), Fable copy scored 84. Image-led cards for 10 of 14 children.
- Gates: build, `check`, `check:production`, `check:layout` (47 pages x 15 widths) pass. `audit:rhythm` gives the usual four-light-bands advisory.

**Open**
- Request indexing for /services/ (Dec 8).
- Duke Street 2023 wording: keep "we replaced" (Mario, Dec 8).

**Resume:** `git checkout claude/services-hub-upgrade && npm run build && npm run check`, then `node scripts/serve-static.mjs 4399` and open `http://localhost:4399/services/`.

## 2026-12-06: Ricardo's flat roof answers and DC repair photos (ADR-027 addendum)

**Done**
- `/flat-roof-repair/`: torch-down and Gaco coatings added, 60-day repair warranty (trust bar, steps, included list, FAQ), drain clearing back in, two new FAQs, and Ricardo's Washington, DC edge repair as proof with before and after photos (`flatDcEdgeBefore`, `flatDcEdgeAfter`). Duke Street dated April 2023 here and on Alexandria.
- Gates: build, `check`, `check:production`, `check:layout` (47 pages x 15 widths) pass, `audit:rhythm` advisory only. Proof section looked at in headless Chrome at 390 and 1440.

**Open**
- DC job wording and month confirmed by Ricardo the same day (October 2026, new white metal edge to stop the leak). Applied.
- More flat roof photos are coming from Ricardo (Media > Roofing > Commercial and Flat Roofing). Copy the DC originals into the Drive Media folder too.
- Decision Dec 6 (Mario): no RC prices on the site. `brava-price` stays empty and the flat roof page keeps only the labeled Fixr national table.
- `leak-repair-job` stays empty: Ricardo is doing a leak repair the week of Dec 7.

## 2026-12-04: Flat Roof and TPO Repair page (ADR-027)

**Done**
- New service page `/flat-roof-repair/` from `copy/batch-10.md` (slot 6 of the Nov 18 to Dec 17 month). Hero `flat`, body photos `flatTpo` and `proFlatRoof`. In the services menu and hub after Commercial Roofing. Commercial Roofing's flat roof FAQ links to it.
- Gates: build and `npm run check`.
- Copy redone later the same day with surge-copy-max (draft 4, ledger in copy/batch-10-ledger.md), shipped as draft pending facts.

**Open**
- Ricardo's answers (Mario's draft reply, Dec 4): other flat systems, a flat repair job with photos, whether the 60-day repair warranty covers flat roofs, any manufacturer certification, optional price range. Add the job as proof when it arrives.

## 2026-12-03: January pages built behind a flag (ADR-026). Committed, NOT pushed

**Done**
- Six pages built from `copy/batch-9.md` and `copy/guides-4.md`: `/service-areas/woodbridge-va/`, `/roof-leak-repair/`, `/brava-cedar-shake/`, `/guides/roof-leak-repair-cost/`, `/guides/roof-wind-damage/`, `/guides/brava-vs-cedar-shake/`.
- `src/data/january-placeholders.ts`: the flag `JANUARY_PAGES_LIVE = false` and eight placeholders, all null. Plain-words list in `PLACEHOLDERS-JANUARY.md`.
- While the flag is false all six carry `noindex`, are out of the sitemap, and nothing links to them. Checked in the built output.
- New copy tags `[NEEDS] id` and `[FILL] id` (legend in `copy/batch-9.md`).
- Lorton, Fairfax and Springfield: Brava "carries a 50-year warranty" now reads "is covered by Brava's Limited Lifetime Warranty" (`copy/batch-5.md`).
- Gates: build, `npm run check`, `check:layout` pass. `audit:rhythm` prints its usual advisory note on the three long pages (exit 0, same note as the live city pages). Looked at all six at 390 and 1440.

**Open**
- Eight placeholders wait on Ricardo (one on Surge): see `PLACEHOLDERS-JANUARY.md`.
- Before Woodbridge is indexable: its title lead matches the homepage title lead, and `check-integrity` will fail on it. Pick which title changes.
- `/emergency-roof-repair/` and `/roof-leak-repair/` overlap in `copy/SITEMAP.md`. Decide the lanes.
- Brava "50-year limited warranty" wording is still in `copy/batch-1.md` and `copy/batch-7.md`.
- `mansardShakeFront` shows a house number and is still on live pages (homepage and city service cards, siding hero, Springfield). The new pages use `mansardShakeYardSign`.
- Source links (Angi, NWS, Prince William County, Brava) are not added: the copy has no URLs.
- A keyless local build draws the schematic map, where the "Fairfax Station" label is cut on every city page. Check the real map on a preview deploy.

**Launch day (Dec 18):** set `JANUARY_PAGES_LIVE = true`, then `npm run build && npm run check:production`, look at the hubs and menus, push. Woodbridge stays hidden until `woodbridge-jobs` and `woodbridge-review` are filled.

**Resume:** `npm run build && npm run check`, then `node scripts/serve-static.mjs 4399` and open `http://localhost:4399/roof-leak-repair/`.

## 2026-11-13: Brava wording matches the certificate (ADR-025)

**Done:** every Brava credential claim now reads "Brava Cedar Shake Level 1 certified installer" (short) or "Ricardo completed Brava's Cedar Shake Installation Training, Level 1, in May 2026." (long): `business.json` accreditations (footer), `brands.ts` (brand strip title), About list (`copy/batch-2.md`), roof replacement (`batch-1`), Fairfax Station cedar paragraph and the Why us lines (`batch-6/7/8`). Slate and tile certification claims dropped. `ownerCredentials` in `business.json` feeds `hasCredential` on the About Person and every guide author. Build and check pass; JSON-LD parses on About and all 7 guides.

**Open:** refresher due 2027-05-18; confirm it before then or pull the claim.

## 2026-11-12: guide body illustrations live (ADR-023 addendum)

**Done:** 16 AI illustrations (`src/assets/photos/guide-*.webp`, job `Illustration` in `photos.ts`) across all 7 guides, placed by H2 through `BODY_IMAGES` in `ArticlePage.astro`. They're lazy, in a 3:2 frame, captioned "(illustration)", and kept out of the Article schema. `prune-originals.mjs` now also drops unreferenced WebP originals. All five gates pass, and the previews at 375 and 1440 show each image under its H2 with layout shift of about 0. Pushed (`8cd168d`) and checked live. This build also includes the ADR-024 split hero commit below (`90726c0`), so that one is now built, checked and live too.

**Open:** swap each illustration for Ricardo's job photos as they arrive (change the key in `BODY_IMAGES`). The hail slot is filled.

**Later the same day:** 3 more illustrations (gutter corner, guards cleaning, insurance tree) plus RC's `underlayment` photo as the cost guide's third, so every guide now has 3 body images. Body images carry `title` and width and height from the source file. The Article schema lists the hero and every body image as `ImageObject`, and each guide's og and twitter image is its hero or first body image. `npm run check` fails a guide with fewer than 3 body figures, or a body image without alt or a figcaption. The rule is in PAGE-TEMPLATES v1.7 section 4.4 (workspace) and in the ADR-023 second addendum.

**Push note:** big image pushes need `git -c http.postBuffer=157286400 push origin main` (HTTP 400 otherwise).

## 2026-11-11, evening: rotating hero styles (ADR-024). NOT built, NOT pushed

**Done (in the working tree, uncommitted)**
- `PageHero` takes an optional `photo` and draws the split hero (copy left, 4:3 registry photo right from 1024px). `data-hero-style` on the hero.
- `/guides/roof-replacement-cost/` uses it with `twoStory` (`HERO_PHOTO` in `ArticlePage.astro`).
- ADR-024, DESIGN-DEBT entry.

**Blocked: nothing was built or checked.** The session that wrote this could not run the Mac build tools.

**Open**
- Gutter cost and storm guides keep the text hero until Ricardo sends a gutter photo and a storm damage photo.
- Stats bar and before and after styles are not built here (ADR-024 item 5).

**Resume:** `npm run build && npm run check:production`, then `node scripts/serve-static.mjs 4399` and `BASE_URL=http://localhost:4399 npm run check:layout && npm run audit:rhythm`. Look at `/guides/roof-replacement-cost/` at 390 and 1440 before pushing.

## 2026-11-11: December pages live (ADR-023)

**Done (pushed to main on Nov 11 at Mario's request; all five pages live and in the sitemap)**
- `/insurance-claims/` (new service, `copy/batch-8.md`): deadlines `[TABLE]`, `[NOTE]` under the FAQ, John W Allen fixed quote. Hero `proOnRoof`.
- `/service-areas/arlington-va/` (`copy/batch-8.md`): Ricardo's 10th Road North job in the proof copy, Megan Hawkins review, hero `newVsOld1`, Permits photo `newDecking`.
- `/guides/roof-replacement-cost/`, `/guides/storm-damage-checklist/`, `/guides/gutter-installation-cost/` (`copy/guides-3.md`), `[PUBLISHED]` 2026-11-11.
- Ricardo's LinkedIn on About and in his Person `sameAs`. New internal links per ADR-023.
- Shared `CopyTable` and `Note`; accent-tint cards keep dark text on a dark band.

**Verified:** build, `check`, `check:production`, `check:layout` (40 pages, run with `BASE_URL=http://localhost:4399`), `audit:rhythm`. Nine pages looked at in headless Chrome at 375 and 1440. Schema, sitemap and links checked in the built HTML. Every customer quote checked against the live Google review through Windsor.

**Open**
- Arlington proof photo is a stand-in (`twoStoryWalk`): Ricardo's photos are in the group chat. Save them to `src/assets/photos/`, register them like the Fairfax Station pair, set `proofPhotos.Arlington`.
- Hail illustration: save to `public/images/guides/hail-damage-illustration.webp` and push; the slot draws itself.
- Insurance claims `[IMAGE]`: needs one of Ricardo's wind damage photos (`IMAGE_SLOTS` in `[service].astro`).
- After the push: request indexing, set the Page Tracker rows to Live, send Ricardo the Now Live doc.

**Resume:** `npm run build && npm run check:production`, then `node scripts/serve-static.mjs 4399` and `BASE_URL=http://localhost:4399 npm run check:layout`.

## 2026-10-30: Fairfax Station real proof, November pages published

- Proof block is Ricardo's Fairfax Station skylight job (`fsSkylightBefore`, `fsSkylightAfter`, VELUX confirmed Oct 31); general job gone (ADR-021 addendum). Spare `rc-fairfax-station-rotted-decking.jpg` not registered.
- `november-pages` merged to main and deleted; the three pages are live.
- All gates pass. `check:layout` was run with `BASE_URL=http://localhost:4399` (static server on 4399) because the Laviyra dev server holds localhost:4321.
- The Mac auto-sync committed `design/assets/images/IMG_1859.JPG`; it is untracked again but stays in history and may be re-added by the next sync. Consider a `.gitignore` entry.
- Guides show `datePublished` 2026-11-02 but went live Oct 30 (same pattern as ADR-018).

## 2026-10-28: November pages on branch `november-pages` (ADR-021)

**Done (PR open, not merged; Mario merges Mon Nov 2, which publishes all three)**
- `/service-areas/fairfax-station-va/` from `copy/batch-7.md`. Extra sections between Intro and proof now render generically (Permits and HOA rules, Shake roofs); Alexandria unchanged. Proof `twoStoryWalk` + `newDecking`, C John Long review (checked via Windsor), hero `colonialChimney`. No neighborhoods band (no researched list). Linked from hub card, footer, chips, maps, Fairfax and Lorton FAQs.
- `/guides/gutter-guards-cost/`, `/guides/roof-repair-or-replacement/` from `copy/guides-2.md`, published 2026-11-02. [TABLE] supports a named first column. Linked from `/gutters/`, `/roof-repair/` and `/roof-replacement/` FAQs, Resources hub, footer, mobile menu.

**Verified:** build, `check`, `check:production`, `check:layout` (35 pages), `audit:rhythm`. Schema: Service + FAQPage + BreadcrumbList; Article (author `@id` `/about/#person`, datePublished 2026-11-02) + FAQPage + BreadcrumbList. Sitemap has all three.

**Open**
- Ricardo's Fairfax Station job photos replace the general proof (copy + `proofPhotos`).
- C John Long quote: second sentence is truncated at "done." (review continues ", and if it wasn't..."). Mario to keep or trim to the first sentence.
- Fairfax Station neighborhoods list, if wanted.
- Pre-existing: "Fairfax Station" map label clips at the left edge at 1440, now on its own page too.

**Resume:** `git checkout november-pages && npm run build && npm run check:production`.

## 2026-10-26: Vercel BotID on the lead form (ADR-020)

- `25b6da3`: invisible BotID check on `POST /api/lead/`, in front of the honeypot, timing and rate-limit checks. Bots get 403; the check fails open on error. Deep Analysis is on at the project level.
- Verified: bare curl POST returns 403 and logs `[lead] blocked by BotID`; no `BotID check errored` lines. Live form test from Claude's DevTools-driven Chrome was flagged (403, retry copy shown, nothing delivered), as expected for an automated browser. Still needed: a TEST submission from Mario's own browser, then Firewall > Traffic > BotID should read Human.
- Rollback: `git revert 25b6da3`, or BotID back to Basic in the Vercel dashboard.

## 2026-10-26, late: Resources hub (ADR-019)

- Top nav: Services · Service Areas · Resources · Reviews · About (Warranty and Financing now footer and hub only). Mobile menu and footer have a Resources group.
- `/resources/` hub: guides, helpful pages, blog section gated on posts, CTA band. `/guides/` 301s to it; guide breadcrumbs Home > Resources > guide.
- Guides and posts register from copy (`guides`, `posts`, `hasBlog` in nav.ts). Blog post template and `/blog/` index are built but dormant: zero posts, no `/blog/` page, link or sitemap entry. First post = `copy/blog-1.md`.
- `/warranty/` and `/financing/` link back with "More resources".
- All gates pass.

## 2026-10-26, night: /guides/ live (ADR-018)

- `/guides/`, `/guides/does-insurance-cover-roof-replacement/`, `/guides/certainteed-landmark-shingles/` from `copy/guides-1.md` (parser reads `copy/guides-*.md`; new tags BYLINE, TABLE, NOTE, CTA; spec keys PUBLISHED, MODIFIED). Article schema with author `@id` `/about/#person`.
- Linked from storm damage and CertainTeed (internal links now live), emergency repair FAQ, roof replacement cost FAQ, footer "Guides", Services menu "Roofing guides".
- All gates pass. Next guides: two a month; add a block to a guides copy file, an entry in `guides` (nav.ts) and an LCP_MAP line.

## 2026-10-26, evening: Ricardo's answers (ADR-017 addendum)

- Alexandria proof is a real Old Town job now: Duke Street roof replacement, roof beams rebuilt, full TPO flat roof (no house number). Photos `flatTpo`, `proFlatRoof`. "About 25 minutes" in the subhead and the inspection FAQ; the BAR FAQ notes Old Town work without claiming BAR approval.
- CertainTeed SureStart PLUS 3-Star is the extended warranty option, not on every roof: batch-1 roof replacement, batch-2 warranty page and About, batch-3 CertainTeed page now say it applies when you choose it and RC installs the full Integrity Roof System (CertainTeed starter, ridge caps and vents, ice and water shield, synthetic underlayment with plastic cap nails).
- All gates pass.

## 2026-10-26, later: Alexandria city page live (ADR-017)

**Done**
- `/service-areas/alexandria-va/` from `copy/batch-6.md` (the workspace draft's page section only). Historic districts and What drives the price render only on pages that have them; Fairfax, Springfield and Lorton changed only by the new Alexandria chip, footer link and the Fairfax FAQ link.
- Proof block: the September 2026 two-story job (`twoStoryWalk`, `underlaymentYardSign`) and Rick Day's Google review as a fixed quote (`quotedReview()` in `src/lib/reviews.ts`). Hero photo `tanRidge`.
- Linked from the hub card (batch-4 copy), footer, CityChips, homepage map, Fairfax FAQ (batch-5 copy). 29 pages link in.

**Verified:** build, `check`, `check:production`, `check:layout` (29 pages), `audit:rhythm` (exit 0; the "four light bands" note is on all four city pages). Title 55, description 156. Sitemap has the URL.

**Open**
- Alexandria job and an Alexandria review from Ricardo replace the general proof.
- Confirm the permit sentence with the Alexandria Permit Center (703-746-4200).
- Pre-existing: "Fairfax Station" label clips at the left edge of the city page maps at 1440 (Fairfax page too).

**Next:** Fairfax Station city page (December), `copy/batch-7.md`, same template.

## 2026-10-26: hours match GBP, CertainTeed ShingleMaster (ADR-016)

**Done**
- Hours now match the Google Business Profile: Mon to Fri 7am to 5pm, Sat 8am to 4pm, Sunday closed. `business.json` `hours` has two `spec` entries (schema emits two `OpeningHoursSpecification`), plus `statValue` / `statLabel` so `StatStrip` no longer splits the display string. Footer, mobile nav and stat strip labels go through `NOWRAP_TERMS` (now covers "Mon to Fri", "Sat 8am to 4pm" and "7am to 5pm" ranges). Copy: emergency FAQ, contact hours line, batch-1 footer spec and fact table, SITEMAP, DRAFT-ADDITIONS.
- "CertainTeed ShingleMaster" (CertainTeed Find a Pro profile) in `business.json` accreditations (footer), brand strip claim, `/certainteed-roofing/` trust bar and the About trust list. Text only: badge artwork logged in DESIGN-DEBT.
- `check-integrity` skips `google<token>.html` Search Console files; the verification file added in `372161c` has no `<body>` and crashed the gate.
- STANDARDS 59.

**Verified:** `npm run build`, `check:production`, `check:layout` pass. Stat strip, footer and mobile nav looked at in headless Chrome at 390 and 1440.

**Not changed:** ADR-007 still records the old hours as history; ADR-016 supersedes it on hours. `copy/batch-2.md` contact intro keeps "Monday to Saturday" as the days served (no times).

**Next**
- Other listings (BBB, Facebook, BrightLocal citations) should match GBP hours.
- ~~ShingleMaster badge file~~ Done same day (ADR-016 addendum): badge cut from Mario's file, in the homepage brand strip and under the H2 on `/certainteed-roofing/` and About, linked to CertainTeed's profile. Share cards still use the wordmark; rerun `npm run og` with the badge if wanted.

## 2026-10-23, session 4: mobile polish and people photos (ADR-008)

**Done**
- Face-safe crops: `focus` on every person photo in `photos.ts`, passed from `Figure` and `ServiceCard` into `sourceSet`. The homepage step 1 photo no longer cuts the head off.
- People unnamed: keys `proOnRoof`, `proYardSign`, `proFlatRoof`; captions and alts say "an RC All Exteriors professional" or "the crew". Inspection caption and About comment updated.
- Hero CTAs stack full width below `lg`; mobile scrim 45 percent with a text shadow on the H1 and lede.
- Repair or replace table stacks into cards below 640px (`data-stack`, `data-label`).
- Reviews page without the Places key: one card to the Google profile plus a "Leave a Google review" chip. Contact list: Instagram and Facebook as links (batch-2).
- Docs: ADR-008, STANDARDS 41 to 47, master prompt v1.4 (repo, workspace copy, Project doc).

**Round 2, same day: review cards (ADR-009)**
- Yellow stars (`--color-star`), reviewer photo through the image pipeline, "View on Google" link per review, eight-line clamp with Read more, live count replaces any literal count, fallback 53. Gate exempts review text from the exclamation rule; `REVIEWS_MOCK` for keyless layout checks. Verified with a saved Places response at 1440 and 390; both gates pass.

**Round 3, same day: service-area map (ADR-010)**
- `AreaMap` backgrounds are Google Static Maps styled in the palette, fetched at build, pins by projection. Maps Static API added to the `rc-all-exteriors` key. Verified keyless (schematic fallback); the real tile is checked on the Vercel build after push since the key is write-only on Vercel.

**Round 4, same day: launch list (ADR-011)**
- Brand strip under the hero (`BrandStrip.astro`, `src/data/brands.ts`): CertainTeed, Brava, BBB, James Hardie, ProVia, VELUX, Enhancify. Files in `src/assets/brands/`.
- Share cards composed from real assets in headless Chrome (`scripts/generate-og.mjs`); regenerated.
- Hero "also" line: roofing first, siding, gutters, windows and doors linked.
- `docs/COMMAND-CENTER-RUNBOOK.md`: the tenant, users, Resend and Vercel steps for next session. The form is not live until those env vars land.

**Round 5, same day: branded lead emails (ADR-012)**
- `src/lib/email.ts` frame; internal notification with Call, Text, Email buttons; homeowner confirmation. Vercel env set for to, cc and the two from addresses; `RESEND_API_KEY` is Sam's to paste, then a redeploy and a live form test. Command Center stays on the runbook.

**Round 6, same day: the lead API was dead on Vercel (ADR-013)**
- Edge middleware mode plus the trailing-slash 308 dropped every POST body. Adapter back to default mode; middleware in the function. Verify with a real POST after deploy.

**2026-10-24: DNS cutover (ADR-014)**
- `SITE` = `LIVE`; legacy 301s live as on-demand routes; `check:production` clean. Apex canonical, www redirects to it in Vercel. Next: GA4 ID, Search Console, sitemap, form test on the real domain.

**2026-10-24, later: roofline mark (ADR-015)**
- Vercel domains flipped: apex on Production, www 308 to apex. Verified with curl.
- The eyebrow caret read as an accordion control. Replaced with the pitch and eave path (`M2 18 L14 4 L26 18 H46`) in `Eyebrow`, `Footer` and the `ReviewCard` pullquote. DESIGN-DEBT deviation added, STANDARDS 58, master prompt 1.4 second pass (sections 7 and 9) in repo, workspace and Project doc.

**Check with Sam** (also in the session report)
- Settled: the yard sign shot is the brother-in-law, the roof walk is Ricardo. About hero and homepage Why us now use the roof walk; step 1 is the chimney flashing detail.
- The homepage dark steps band still shows four photos in a row; fine on desktop, long on phones. Could drop to two.
- Google reviews key: `surge-client-sites` Cloud project (manager@ account, billing linked 2026-10-23), key `rc-all-exteriors` restricted to Places API (New). Place ID `ChIJ_x_3BbtXtokRKZy7EsegsTE`. Sam pastes the key into Vercel as `GOOGLE_PLACES_KEY` with `GBP_PLACE_ID`, then redeploys; the review cards fill on the next build. The auto-created "Maps Platform API Key" (32 APIs, unrestricted) in the same project is unused and can be deleted.

**Next**
- Push from the Mac, then Sam's next callouts.

## 2026-10-19, session 3: live review round 1 (ADR-005)

**Done**
- Sam's review of the published preview against the old rcallexteriors.com. Five fixes, all promoted to MASTER-WEBSITE-PROMPT v1.3 (changelog at the bottom of that file) because every future build would have hit them.
- Hero contained to the first viewport on desktop (`Hero.astro`, `clamp(640px, 100svh - header, 820px)`), display H1 one step down, trust row moved to `TrustStrip.astro` under the hero.
- Lead card as quiz panes on the unchanged contract (`LeadCard.astro`, `src/scripts/lead.ts` `initPanes()`): pane 1 reason rows, pane 2 contact and consent (the step 1 POST), step 2 one question per pane with Next then Finish. Walked in headless Chrome against a mocked `/api/lead/`: tap advances, submit posts once, step 2 pages, Finish lands on success.
- Dark header and mobile panel, 88px / 72px, white lockup 56px / 44px, inverse CTA. Heights and logo sizes are tokens.
- Homepage: services second on a dark band with photo cards (`ServiceCard photo=`), problem opener third, financing on a dark band with a photo, surfaces alternate. `Eyebrow onDark`.
- `brand/tokens.overrides.css` for post-Gate-A tokens; `sync-tokens` reads it after `design/tokens.css`.
- `check-layout`: new hero-fit assertion at 1440 by 900 and 1920 by 1080; `CHROME_ARGS` env for `--no-sandbox`.
- Docs: ADR-005 and ADR-006, DESIGN-DEBT (live review blocks), STANDARDS 25 to 35, DRAFT-ADDITIONS (pane copy), CLAUDE.md rule 5, master prompt v1.3 (also copied to `workspace/templates/website-build/` and the Project doc).
- Ricardo's launch questions are a Google Doc in the RC client Drive folder (sent 2026-10-19).

**Verified on this build**
- `npm run check`: passes (same 8 copy-owner length notes as before).
- `npm run check:layout`: passes, 28 pages at 15 widths plus the hero-fit check. Run in the cloud container as `CHROME_PATH=/opt/pw-browsers/chromium-1194/chrome-linux/chrome CHROME_ARGS=--no-sandbox npm run check:layout`; on the Mac the default Chrome path works.
- Lighthouse not re-run this session.

**Still blocked** (unchanged from session 2, below): Vercel env vars and the real `LAUNCH` host, photo originals (hero still carries the baked-in RC mark), Ricardo's CONFIRM answers, legal approval.

**Round 2, same day: inner pages (ADR-006)**
- `src/lib/rhythm.ts` plans every copy-driven page: opening photo beside the first section (by job type, rotated by route), one dark band in the first half, CTA band below the FAQ when it would crowd the dark band. Wired into `[service].astro`, `TrustPage.astro`; city pages and the offer page set by hand (city services grid is the dark band with photo cards). `ContentSection` takes `photo` and `bg="contrast"`; one unlayered `.on-dark` rule inverts the fg utilities. `npm run audit:rhythm` prints the result per page. Both gates pass.
- Opening photos repeat across pages (five photos for 28 pages) and the commercial page falls back to a house photo. Photo originals remain the blocker.

**Round 5, same day: Ricardo's answers, placeholder-free site (ADR-007)**
- Every `[CONFIRM]` in `copy/batch-1..5.md` resolved from the launch-questions Google Doc and Sam's seven decisions (ADR-007). Eight title and description lengths fixed in the copy. Brava paragraph on roof replacement, Brava and CertainTeed SureStart PLUS 3-Star detail on About, Enhancify terms on Financing, ProVia, Velux, Leaf Relief, CertainTeed and Hardie siding lines, TPO and EPDM, standing seam, 60-day repair warranty, after-hours emergency line, no prices anywhere.
- Code: `PhotoGap` and empty `ReviewCard` render nothing, `Figure` drops unknown towns, city pages carry neighborhoods and a general RC project, external CTA hrefs, footer Facebook and Google review links, `business.json` filled.
- `npm run check:production`: 0 CONFIRM slots. Its one failure is the LIVE host switch, by design until cutover. `check:layout` passes.

**Still blocked, outside the repo**
- Vercel env: `LEAD_NOTIFY_TO=info@rcallexteriors.com`, `LEAD_NOTIFY_CC=rcroofingllc1@gmail.com`, `RESEND_API_KEY`, `COMMAND_CENTER_TOKEN`, `GOOGLE_PLACES_KEY`, `GBP_PLACE_ID` (the review sections are empty until these two are set), `PUBLIC_GA_ID`.
- Warranty PDF: Ricardo is sending it; check the workmanship-warranty sentences against it (10 years, one transfer, 60 days on repairs).
- Ricardo: four case studies and the town for each photo; Fairfax, Springfield and Lorton jobs to replace the general project.
- Cutover: `LAUNCH` to the real preview host and `LIVE` switch in `src/lib/site.ts`, `deploy/redirects.json` un-parked.

**Round 4, same day: Ricardo's photos (92 files, sorted on Sam's Mac at `~/Desktop/RC All Exteriors`, MANIFEST.csv there)**
- 25 originals into `src/assets/photos/` as `rc-*.jpg`, 2400px cap, registered in `src/data/photos.ts` with `pool: false` on people and process shots so they stay out of the opening-photo rotation. Hero is the unwatermarked colonial street view with a pre-cut 16:9 `heroSrc` (Gate A finding 9 closed). Slots filled: about hero, inspection page, roof replacement before-and-after, roof repair flashing, CertainTeed finished roof, process steps, homepage Why us and service cards, flat roof card. LCP photos rematched on commercial, storm, repair, gutters, siding, metal, inspection, Fairfax, Lorton.
- CONFIRM list regenerated: 116 distinct (was 121). 10 photo slots remain and no file covers them (estimate walkthrough, estimate on the table, inspection report page, metal roof, hail marks, window or door before-and-after, three city before-and-afters, the map which stays schematic by ADR-004).
- Build note: 30 photos at 3200px ran the 8GB container out of memory. Originals capped at 2400px; build with `SHARP_CONCURRENCY=1` (25 minutes cold, seconds warm). STANDARDS 37 and 38.
- Drive: Sam is uploading the sorted job folders himself (the connector cannot carry 310MB).

**Round 3, same day:** service icons in the services dropdown and the mobile services list, from the nav registry. Master prompt section 7.

**Next**
- Sam's next round of callouts on the live site, section by section.
- Push this commit from the Mac (the cloud session cannot push: the Claude GitHub App is not installed on `poweredbysurge`).


## 2026-10-07, session 2: Mode B build to the verification gate

**Done**
- Build order steps 1 to 11 of `MODE-B-PROMPT.md`. Astro 7 + Tailwind 4, static, Vercel adapter (ADR-001).
- 29 pages built: home, 11 service pages, `/free-roof-inspection/`, 3 city pages, `/services/`, `/service-areas/`, `/warranty/`, `/financing/`, `/about/`, `/contact/`, `/reviews/`, `/projects/`, 3 legal pages, `/thank-you/` (noindex), 404. Case study template is in place and generates from `src/data/projects.ts` (empty: no real jobs supplied yet).
- Copy is parsed from `copy/batch-*.md` at build (`src/lib/copy.ts`), never retyped. FAQPage schema comes from the same blocks as the accordion.
- Chrome: header (fits 320 to 1920, nav from 900), services dropdown, mobile nav panel, sticky bottom CTA, footer with 44px rows and `data-dni-skip` NAP.
- Lead card: both steps, success, inline errors, loading, honeypot, 3-second floor, localStorage retry, attribution cookie, GA4 gating. `/api/lead/` fans out to Resend and Command Center. `/api/reviews/` proxies Google Places with the confirmed fallback.
- `business.json`, LAUNCH / LIVE in `src/lib/site.ts`, LCP preload map, host-aware `robots.txt`, `sitemap.xml` with git lastmod, edge middleware noindex on non-production hosts.
- Gate A review fixes 1 to 8 and 10 applied (`DESIGN-DEBT.md`). Fix 9 is blocked, below.
- `deploy/redirects.json` authored from the old site's `wp-sitemap.xml`, parked behind `doNotDeployYet`.
- ADR-001 (stack), ADR-003 (lead form contract), ADR-004 (schematic map, mobile hero). `STANDARDS.md` (24 candidates), `DESIGN-DEBT.md`, `copy/DRAFT-ADDITIONS.md`, `CONFIRM-LIST.md`.

**Verification gate, measured 2026-10-07 on the local build**
- `npm run check`: passes. 29 pages, 27 indexable, every page has 28 inbound link sources, no keyword collisions, swap test 56% / 56% / 74% (limit 80%).
- `npm run check:layout`: passes. 28 pages at 15 widths (320 to 1920): no overflow, 18px body floor, header switch at 900, 44px tap targets, sticky CTA behavior.
- Lead form, driven in headless Chrome against `astro dev` with a mock Resend and a mock Command Center endpoint: invalid submit focuses the first bad field; sub-3-second submit and honeypot give a fake success with no request; a real submit posts once, sends the notification (to and cc), forwards with `source_detail` and `external_id`, fires `generate_lead` with enum params only; step 2 posts `step: 2` and fires `lead_qualified`; a failed request shows retry copy with the phone number and queues the payload.
- Lighthouse mobile, local static server: `/` 99 / 94 / 96 / 100, `/roof-replacement/` 99 / 100 / 96 / 100, `/service-areas/fairfax-va/` 99 / 94 / 96 / 100, `/free-roof-inspection/` 98 / 100 / 96 / 100 (performance / accessibility / best practices / SEO). LCP 2.1 to 2.4s, CLS 0, TBT 0ms, 217 to 271KB page weight. The two 94s were a `<dl>` structure fault in the stat strip, fixed after that run and not re-measured. Best practices 96 is a console 404 for `/api/reviews/`, which the static server does not serve.

**Not verified**
- Nothing has run on Vercel. No preview deploy exists: there is no `rc-all-exteriors` project under the `poweredbysurge` team and the repo is not linked (prerequisite 5). So: edge middleware noindex, host-aware robots.txt, `/api/lead/` and `/api/reviews/` as functions, and Lighthouse on the real host are all untested in production conditions.
- No email has reached a real inbox. `RESEND_API_KEY` and `LEAD_NOTIFY_TO` are not set anywhere; the form was proven against a mock only.
- Live reviews. No `GOOGLE_PLACES_KEY` or `GBP_PLACE_ID`, so every review slot is a placeholder and the count is the confirmed 49.
- Screenshot diff against the Gate A artboards was by eye on home, roof-replacement, contact and the mobile hero, not pixel-diffed.
- INP has no field data yet.

**Blocked**
- **Vercel project.** Create and link it, then set env vars: `RESEND_API_KEY`, `LEAD_NOTIFY_TO` (Ricardo's address, CONFIRM), `LEAD_NOTIFY_CC`, `COMMAND_CENTER_TOKEN`, `GOOGLE_PLACES_KEY`, `GBP_PLACE_ID`, `PUBLIC_GA_ID`. Optional: `COMMAND_CENTER_URL`, `LEAD_REPLY_FROM`. After the first deploy, put the real preview host in `LAUNCH` in `src/lib/site.ts` (it is a guess today: `https://rc-all-exteriors.vercel.app`).
- **Photo originals.** Resolved 2026-10-19 for 25 photos (round 4 above). Ten photo slots still have no file; see CONFIRM-LIST.md.
- **Ricardo's answers.** 121 distinct CONFIRM slots, 222 placements (`CONFIRM-LIST.md`). City pages must not publish without one real local job and one local review each.
- **Legal text** on `/privacy-policy/`, `/terms/`, `/sms-terms/` is a Surge draft and carries a CONFIRM slot until RC approves it.
- **Copy lengths for the copy owner** (8): titles on `/about/` (62), `/contact/` (67), `/warranty/` (61); descriptions on `/reviews/` (137), `/roof-repair/` (175), `/service-areas/fairfax-va/` (131), `/service-areas/` (185), `/skylights/` (137). Verbatim from the batches, so not changed here.

**Decisions made this session that Sam may want to reverse**
- Service-area map stays schematic (ADR-004).
- Mobile hero photo is a 3:4 crop behind the headline (ADR-004).
- `business.json` address is locality and region only, no postal code (CLAUDE.md rule 4 says "only"; batch-1's schema note lists 22192).
- Nothing is committed. All work is in the working tree on `main`.

**Next**
1. Review locally: `npm run build && npm run preview`, open http://localhost:4321.
2. Create and link the Vercel project, set env vars, deploy a preview, fix `LAUNCH`.
3. On the preview: send one real lead to a test inbox; check `robots.txt` says Disallow and the `X-Robots-Tag` header is present; run Lighthouse on the four gate pages.
4. Send `CONFIRM-LIST.md` to Ricardo. Pull photo originals.
5. Launch protocol is a separate session.

**Resume commands**
```
cd ~/Surge-Cowork/repos/rc-all-exteriors && git status && cat WORKING-ORDER.md
npm install
npm run build            # astro build, then prunes original JPGs from the output
npm run preview          # static server on :4321 (no API routes)
npm run dev              # dev server with /api/lead/ and /api/reviews/
npm run check            # integrity gate, preview mode
npm run check:layout     # rendered gate, needs `npm run preview` running
npm run check:production # same gate, CONFIRM slots and a non-LIVE host fail
node scripts/sync-tokens.mjs        # after any change to design/tokens.css
node scripts/measure-fallbacks.mjs  # after a font change
node scripts/generate-og.mjs        # after a hero photo or logo change
```

## 2026-10-07, session 1 (repo seeded, no code yet)

- Repo seeded from the workspace: `design/` (Gate A export, 27 artboards, padding amended), `copy/` (5 batches + SITEMAP), `brand/`, `adr/ADR-002`, master prompt v1.2, Mode B prompt, photo selects, README, CLAUDE.md.
- `GATE-A.md` signed by Sam 2026-10-07, four decisions approved as written. `design/` is read-only.


### Dec 4 2026 (later): repeated photos fixed
- Done: slot counter bug fixed, two RC flat roof photos added from Drive, 0 pages repeat a photo (ADR-027 addendum). check:production passes.
- Still open: more flat roof photos requested from Ricardo in the Dec 4 email draft.

### Dec 4 2026 (evening): January copy updated with Ricardo's answers
- Done: 5 of 8 January placeholders filled (ADR-026 addendum, PLACEHOLDERS-JANUARY.md). Pages still hidden until Dec 18.
- Waiting: leak repair job and photos, Woodbridge photos, Brava price unit, flat roof answers and photos.

### Dec 30 2026: Montclair skylight job on /skylights/ (ADR-033)
- Done on branch `claude/montclair-skylight-job`: new section with Ricardo's 3 job form photos, copy in batch-4. build, check, check:production, check:layout pass.
- Mario approved Dec 30. PR 3 merged, production deploy succeeded, HQ card 0deec4a9 noted. Google post from the same job goes out Sat Jan 9 (Google posts thread).
