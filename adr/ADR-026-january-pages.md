# ADR-026: January pages, built behind a flag with placeholders

**Date:** 2026-12-03
**Status:** Accepted. Built and committed on main, not pushed. Goes live when `JANUARY_PAGES_LIVE` is set to true (planned Dec 18, 2026).

## Context

Six pages are approved for January: `/service-areas/woodbridge-va/`, `/roof-leak-repair/`, `/brava-cedar-shake/`, `/guides/roof-leak-repair-cost/`, `/guides/roof-wind-damage/`, `/guides/brava-vs-cedar-shake/`. The copy is final (`copy/batch-9.md`, `copy/guides-4.md`, from the workspace file `copy-pipeline/website-copy-batch-9-january.md`). Eight facts from Ricardo are still missing. The pages must be buildable and reviewable now, invisible to search and to visitors until launch, and must never show a made-up job, review, date, town or price.

## Decision

1. **One flag.** `JANUARY_PAGES_LIVE` in `src/data/january-placeholders.ts`. `isHidden(path)` is the single test. While a page is hidden: `Base.astro` adds `noindex`, the route registry (`nav.ts`) keeps it out of the sitemap, menu, footer and hubs, `isLinkable()` keeps it out of chips and related lists, and `renderInline` prints a link to it as plain text. The copy keeps its links, so nothing is edited at launch.
2. **Woodbridge has a second lock.** A city page needs a real local job and a local review. Woodbridge stays hidden after the flag is on until `woodbridge-jobs` and `woodbridge-review` are both filled (`woodbridgeLive`).
3. **Placeholders are data.** One entry per missing fact, `value: null`. A filled value can carry `text`, `photos`, `review` and `list`. The plain-words list is `PLACEHOLDERS-JANUARY.md` at the repo root.
4. **Two new copy tags, neither of them page copy.** `[NEEDS] id` hides its whole section while the placeholder is null. `[FILL] id` marks where a filled placeholder's blocks appear and renders nothing while null. Filling a value needs no other code change.
5. **The Brava job month.** The copy says October 2026, which Ricardo has not confirmed. The copy files keep the approved sentences. While `brava-job-details` is null, four `redactions` swap the month for "a recent job" when the copy is parsed.
6. **Copy is word for word.** The conversion from the workspace file changed structure only: tags, the Woodbridge service bullets as cards, the hero buttons repeated in the closing band, and links placed on phrases the copy already had.
7. **Templates, no new design.** Woodbridge uses the city template (like Lorton), with the proof section optional and the neighborhoods section read from the copy. The two services use the service template. The guides use the article template, which now renders a `[REVIEW]` block as a review card.
8. **Photos are real RC job photos from the registry.** No illustrations on the service or city pages. No photo with a visible house number on any of the six pages: `mansardShakeFront` shows one, so the Brava hero, the guide's side by side image and Woodbridge's roof repair card use `mansardShakeYardSign`, the same roof from the other frame.
9. **Schema.** Woodbridge: RoofingContractor with `areaServed` Woodbridge, FAQPage, BreadcrumbList. The two services: Service, FAQPage, BreadcrumbList and Ricardo's Person node with `hasCredential` (ADR-025). Guides: Article with Ricardo as author, FAQPage, BreadcrumbList.
10. **Review count** in the trust bars comes from the shared live value (`liveCount()`), never a typed number.
11. **Checker.** `check-integrity.mjs` no longer counts a review card as a guide body image.
12. **Warranty wording.** The Brava sentence on the Lorton page read "carries a 50-year warranty". It now reads "is covered by Brava's Limited Lifetime Warranty". Fairfax and Springfield carried the identical sentence in `copy/batch-5.md` and were changed with it.

## Consequences

- Links from the six pages to pages that are already live work now. Only links to a hidden page are held back.
- When Woodbridge becomes indexable, its title starts with the same words as the homepage title ("Roofing Contractor in Woodbridge, VA"). `check-integrity` will fail on that collision. One of the two titles has to change before Woodbridge goes live. Mario's call.
- `/emergency-roof-repair/` holds the "roof leak repair" lane in `copy/SITEMAP.md`. `/roof-leak-repair/` now overlaps it. The sitemap doc needs a decision on which page owns which query.
- "50-year limited warranty" wording for Brava remains in `copy/batch-1.md` (roof replacement) and `copy/batch-7.md` (Fairfax Station). Not changed here.
- `mansardShakeFront` still appears on live pages (homepage and city service cards, the siding hero, Springfield). The house number is small there but present. Not changed here.
- The source lines in the guides and the Brava page name Angi, the National Weather Service, Prince William County and Brava without links, because the copy gave no URLs.
- The wind and leak guides use general RC photos until Ricardo's job photos arrive.
- The Brava page's opening photo is a shingle roof, picked by the template's rule (ADR-006), because the registry has three usable Brava photos and all three are placed. More Brava photos would fix it.

## Addendum, Dec 4 2026: Ricardo's answers filled

From Ricardo's Dec 4 email, five placeholders are filled in `src/data/january-placeholders.ts`:

- `woodbridge-jobs`: Compass Circle, July 2026, and Southgate Court, November 2023, both full roof replacements. Street names only. Text for now; photos to follow.
- `woodbridge-review`: Jose Escobar's Google review (November 2026), verbatim from the GBP listing. Ricardo named Jose as the Compass Circle customer. With jobs and review both filled, Woodbridge goes live with the others when `JANUARY_PAGES_LIVE` flips.
- `woodbridge-neighborhoods`: all seven confirmed.
- `fairfax-station-date`: October 2022. No review yet.
- `brava-job-details`: October 2026 confirmed (the "recent job" swap is now off), Annandale, Brava Shake in Natural Cedar, four days, HOA approved Brava and DaVinci, homeowners chose Brava, two Brava roofs in that neighborhood. No review yet.

Still empty: `leak-repair-job` (Ricardo is doing a repair the week of Dec 7), `woodbridge-build-dates` (Surge to verify), `brava-price`. Ricardo gave "$2,300 to $2,800, depends on the size of the house" but not the unit, so it stays out until he confirms it is per square.
