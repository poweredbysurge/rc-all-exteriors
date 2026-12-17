# ADR-030: Shorter footer, shortlists plus "View all"

**Date:** 2026-12-16
**Status:** Accepted by Mario (picked option 1 of 3 mockups, Dec 16). Published to main Dec 16, 2026 after Mario approved the built screenshots.

## Context

The footer listed all 16 services, 8 service-area links, 6 company links and 11 resource links. On desktop it had grown to about 1,150px and kept growing with every new page. Mario asked for a shorter footer and chose, from three mockups, the one where each group shows a few links and ends in a "View all" link.

## Decisions

1. **Five columns on desktop:** brand, Services, Service areas, Company, Resources. Resources has its own column again (was under Company, ADR-018).
2. **Shortlists live in `src/data/nav.ts`** (`footerServicePicks`, `footerAreaPicks`, `footerGuidePicks`). Picks follow Search Console impressions for the 90 days to Dec 16, 2026: services Storm Damage 712, Commercial 698, Emergency 516, Windows and Doors 416, plus Roof Replacement and Roof Repair as the core money pages; towns Lorton 2,717, Springfield 1,086, Arlington 410, Fairfax 348, plus Woodbridge (home base); guides by impressions and GA4 views. GA4 does not record footer clicks, so page-level data was the best signal.
3. **"View all" links** go to `/services/`, `/service-areas/` and `/resources/`; the counts ("All 16 services", "All 10 guides") come from the data, so they stay right as pages are added.
4. **Brand column:** the legal name line is dropped (it is in the copyright line), and the ShingleMaster badge sits beside the logo instead of under the licence line (ADR-016 placement changed).
5. **Mobile:** link groups sit two to a row. The services accordion is gone, since the list is now 7 links.
6. **Removed:** the "Coming soon: McLean, Great Falls" line (it stays on the Service Areas hub) and the unused `footerAreas` list.

Every link row stays 44px. Desktop footer 657px (was about 1,150px).
