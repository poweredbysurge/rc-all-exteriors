# ADR-029: January pages, launch fixes and re-score

**Date:** 2026-12-16
**Status:** Accepted. On branch `claude/january-pages-launch`. Merging to main publishes the six pages (planned Dec 18, 2026, with Mario's OK).

## Context

The six January pages (ADR-026) were built Dec 3 and filled from Ricardo's answers Dec 4. Draft 1 scored 69 to 78 with surge-copy-max and draft 2 was never re-graded. Six launch issues were open. Mario's rules: only his approval is needed, no RC prices on the site, and where Ricardo has not sent a review for a job, use a real review about similar work and never invent one.

## Decisions

1. **Keyword lanes (data: Ahrefs US volumes, Dec 16).** The homepage keeps "roofing contractor woodbridge va" (150). The Woodbridge city page takes "roofing company woodbridge va" (100) and "roofers in woodbridge va" (50), with Dale City and Lake Ridge: title and H1 now read "Roofing Company in Woodbridge, VA". `/roof-leak-repair/` owns "roof leak repair" (24,000) and "roof leak repair woodbridge va" (60). `/emergency-roof-repair/` owns "emergency roof repair" (8,400) and roof tarping (900), for water coming in right now. The two pages link to each other. `copy/SITEMAP.md` records the split.
2. **House number.** `rc-mansard-shake-front.jpg` showed the number on the brick and on the bin, and the yard-sign frame showed one digit by the door. All are blurred in the files, so every page that uses either photo is fixed at once.
3. **Brava warranty.** The last "50-year limited warranty" lines (`copy/batch-1.md`, `copy/batch-7.md`) now read "covered by Brava's Limited Lifetime Warranty", as Brava's FAQ says.
4. **Woodbridge build dates, verified.** Dale City opened June 19, 1965 and had 1,789 occupied homes by September 1968 (Prince William County GIS, "Post WWII population growth"). The first Lake Ridge neighborhoods were under way by 1969 (Washington Post, Nov 8, 1969, as cited on Wikipedia's Lake Ridge article). The copy states this directly and the `woodbridge-build-dates` placeholder is gone.
5. **No RC prices.** The Bob Gull line ("10-15% less than everyone else's") is off the Woodbridge page. The leak cost guide no longer ties an RC job to a row of Angi's table. Every figure on the six pages is a labeled third-party figure.
6. **Real reviews, word for word (Google Business Profile, pulled Dec 16 through Windsor).** Patricia Byrne (Dec 2026, chimney flashing repair) is the repair-only example on the leak page and the cost guide. Michael McDermott (Nov 2026) backs shingle matching. Tricia Wright (Nov 2026) replaces Bob Gull. Shiji (Dec 2026) sits beside the premium-material doubt on the Brava page and guide. J Bean (Aug 2025) and Rick Day (June 2026) are in the wind guide. Reviews from other jobs are labeled as such. No review exists from the Brava or Fairfax Station customers.
7. **Woodbridge photos.** Ricardo uploaded them to Drive (Media > Woodbridge, VA) on Dec 4. Two are in: `wbCompassTruck` (July 17, 2026 in the camera data) and `wbSouthgateRidge` (Nov 20, 2023). One Southgate frame shows another company's sweatshirt and is not used.
8. **Jobs from before 2025.** Southgate Court (2023) and Fairfax Station (2022) predate RC's 2025 founding. The copy says "Ricardo replaced" and "Ricardo finished", never "we", on those two.
9. **Launch flag.** `JANUARY_PAGES_LIVE = true` on this branch. Merging is the launch.

## Score (surge-copy-max, fresh grader, second pass)

Woodbridge 88, Roof Leak Repair 89, Brava 89, leak cost guide 88, wind damage guide 89, Brava vs cedar guide 88. All six hard gates pass on every page. The grader's last wording flags were applied after that pass.

## Still wanted from Ricardo (none blocks launch)

Before and after photos of the December chimney flashing repair, a review from the Annandale Brava customer, what the Compass Circle roof looked like before, and more Brava photos.
