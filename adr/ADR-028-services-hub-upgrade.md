# ADR-028: Services hub expanded (WQA 2026-11-02 page upgrade)

Date: 2026-12-08. Status: drafted on branch, waiting on Mario's approval to merge.

## Context
The Nov 2 WQA flagged `/services/` as a thin money page (496 words): "expand to 1,000w+ with conversion content, social proof, FAQs". The Agency OS task "WQA 2026-11-02: page upgrades" was past due (Dec 2).

## Decision
- `copy/batch-4.md` section 3 rewritten to the PAGE-TEMPLATES 4.5 hub blueprint: intro, the 14 cards (lines unchanged), "Start with what you're seeing" (how to choose), "How a job works" steps, one contractor, who you're hiring, three dated jobs, three verbatim Google reviews, 5 FAQs, CTA. Copy written with Fable (surge-copy-max, self-graded 84/100, hard gates pass). Rendered main content about 1,215 words.
- Hub cards are image-led where a real RC photo matches the child page (`cardPhotos` in `src/pages/services.astro`, passed through `TrustPage` and `ContentSection`). Metal roofing, windows, gutters and siding keep their icons: no matching real photo, never stock. No photo repeats on the page.

## Open
- The hero `[TRUST BAR]` line is not rendered by `TrustPage` (PageHero has no trust strip). Left in the copy for when hubs get one.
- The Duke Street job (April 2023) predates the company (2025); same wording is already live on Alexandria and flat roof pages. Mario to decide whether it reads "Ricardo replaced" instead.
