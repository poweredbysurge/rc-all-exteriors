# ADR-027: Flat Roof and TPO Repair page

**Date:** 2026-12-04
**Status:** Accepted. Built and published on main at Mario's request.

## Context

The Nov 18 to Dec 17 billing month promised 6 pieces. Five went live on Nov 11 (ADR-023). Slot 6 was held for the Nov 28 Search Console pull, but that pull ran on Nov 24 and all six of its picks were booked into the January month (ADR-026), so slot 6 was never filled. The Ideation tab already held a ready alternate: Flat Roof and TPO Repair ("commercial flat roof repair", about 1,000 searches a month, KD 0). The site has real white TPO job photos, so the page needs nothing from Ricardo to publish.

## Decision

1. **New service page** `/flat-roof-repair/`, copy in `copy/batch-10.md` (surge-copy-max, written Dec 4). Service template, no new design. Registered in `nav.ts` after Commercial Roofing with the `panel-top` icon, and a card on the services hub (`copy/batch-4.md`).
2. **Keyword lanes.** `/commercial-roofing/` keeps "commercial roofing northern virginia" and new installs. This page takes repair intent on flat and low-slope roofs ("commercial flat roof repair", "flat roof repair", "TPO roof repair"). The commercial page's flat roof FAQ answer now links here.
3. **Photos.** Hero `flat` (`LCP_MAP`). Body slots `flatTpo` and `proFlatRoof` (`IMAGE_SLOTS`). Photo rhythm uses the Commercial job group, like `/commercial-roofing/`.
4. **Facts left out, not guessed.** The page makes no claim about which other flat roof systems RC repairs beyond TPO and EPDM (already in approved copy), no repair warranty length, no manufacturer certification and no RC price. These are asked of Ricardo in Mario's Dec 4 draft reply. Costs shown are Fixr national averages (updated January 2026), linked and labeled as third-party.
5. **Schema.** Service (Flat Roof Repair), FAQPage, BreadcrumbList. No Person node: the copy does not name the owner's training.

## Consequences

- When Ricardo answers, add his flat roof job as a proof paragraph under "What a flat roof repair looks like" and, if he confirms it, the repair warranty line.
- The commercial page and this page both mention flat roofs. Watch Search Console for the two swapping on "flat roof repair" queries.

## Addendum, Dec 4 (later): copy redone with surge-copy-max

Draft 1 skipped the surge-copy-max skill and the Copy for Review doc template. It was rewritten the same day with the skill (drafts 2 to 4, fresh-grader scores 67 then 78, last fixes applied after the second loop) and delivered as "draft, pending facts" in the client doc "RC All Exteriors | December 2026 | Flat Roof and TPO Repair + What We Need From You". H1 is now "Flat Roof Repair in Northern Virginia: TPO and EPDM", the title tag "Flat Roof Repair in Northern Virginia | RC All Exteriors". Drain clearing was cut until Ricardo confirms it. Fact ledger: copy/batch-10-ledger.md.

## Addendum, Dec 4 2026: no photo shows twice on a page

Mario saw the TPO drain photo four times on /flat-roof-repair/. Cause: BlockFlow counts [IMAGE] slots per section, so every section with a slot took the first slot photo, and the opening companion photo could pick that same photo too.

- `[service].astro` now hands each section the slots after the ones earlier sections used (`slotOffset`).
- `planRhythm` takes `exclude`, and the opening photo never repeats a slot photo (or, on /roof-replacement/, a material card or process step photo).
- Two unused RC photos from Drive (Media > Roofing > Commercial and Flat Roofing) added: `flatParapet` (TPO at a parapet corner) and `flatPipeBoots` (flashed pipe boots and vent). No AI images were needed.
- The same check found four older repeats, now fixed: home (process step 1 now `redRidge`), /roof-replacement/, /certainteed-roofing/ (slot now `colonialChimney`), Springfield (stand-in card photo never matches the hero).
- A site-wide scan of the build shows 0 pages with a repeated photo.

## Addendum, Dec 6 2026: Ricardo's answers applied

Ricardo answered the Dec 4 questions by email on Dec 5 (evening). Applied to `copy/batch-10.md`, ledger rows in `copy/batch-10-ledger.md`:

- **Flat systems:** TPO, EPDM, modified bitumen (torch-down) and Gaco roof coatings. Intro, patch section, included list and a new FAQ.
- **Warranty:** the 60-day repair warranty covers flat roof repairs (repaired area). Trust bar ("Fully licensed and insured" swapped for "60-day repair warranty", licence is still in the first item), step 4, included list, new FAQ.
- **Drains:** RC clears clogged drains. Back in step 3, the included list and the ponding FAQ (draft 2 had cut it until confirmed).
- **Proof:** Ricardo's Washington, DC edge repair (termination bar used where a drip edge belonged). Before and after photos `flatDcEdgeBefore` and `flatDcEdgeAfter`, from the "Roof repairs" folder Mario shared, EXIF and GPS stripped, no house number in frame. They take the proof section's slots; `proFlatRoof` leaves this page. Ricardo confirmed Dec 6: finished October 2026, new white metal edge installed to stop the leak (the before photos, dated Sept 26, are the inspection).
- **Duke Street:** April 2023, here and on the Alexandria page (`copy/batch-6.md`).
- **Certification:** none. Nothing claimed.
- **Price:** not published. Ricardo has no repair figure; his "$13k small townhouse" is a full flat roof, not a repair. The Fixr national table stays as the page's price anchor.

**Decision, Dec 6 (Mario):** RC prices stay off the site, on this page and on the January pages (`brava-price` stays empty). Only labeled third-party national figures are shown.
