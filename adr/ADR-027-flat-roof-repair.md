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
