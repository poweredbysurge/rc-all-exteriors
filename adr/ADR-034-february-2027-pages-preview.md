# ADR-034: February 2027 pages built as a preview (Lake Ridge, McLean, two guides)

Date: 2026-12-30. Status: built on branch `claude/february-pages-preview`, not merged. Merging publishes.

## Context
Pages for the Jan 18 to Feb 17, 2027 billing month. Copy written with Fable and surge-copy-max, updated Dec 30 with Ricardo's answers in the client copy doc (https://docs.google.com/document/d/1UyfjQNHhB7dKZyibMRuyCG7wNNj9_Fpqpam5bfdNCNE/edit). Mario asked Dec 30 to produce the pages where the answers were enough. Great Falls (needs month, work and photos) and Flat Roof Coating (Ricardo: wait) are not built.

## Decision
- Two city pages from `copy/batch-11.md`: `/service-areas/lake-ridge-va/` and `/service-areas/mclean-va/`. Lake Ridge joins `cities` in `src/data/nav.ts`, so `AreaMap` draws it from there and skips the old fixed Lake Ridge dot. McLean's href is set.
- Two guides from `copy/guides-5.md`: `/guides/how-long-does-a-roof-replacement-take/` and `/guides/siding-replacement-cost/`, `[PUBLISHED] 2027-01-18`.
- Photos: Ricardo's Lake Ridge job (June 2023, from branch `claude/lake-ridge-job-photos`), his McLean TPO job (Shipman Lane, Sept 19 2026, Drive "McLean, VA TPO") and his Fairfax Hardie gables (Nov 2026, Drive "Fairfax, VA", cropped so no house number shows). Metadata stripped. The siding guide's third body image is an illustration (`guideSidingRepair`, captioned "(illustration)", ADR-023 addendum rule) because the guide template needs three.
- Street names, never house numbers, as on Arlington (10th Road North) and Woodbridge (Southgate Court). Lake Ridge keeps the doc's wording with no street, as Mario approved it.
- No RC prices. Third-party figures only, labeled.

## Open
- Check the LRPRA item 41 quotes on Lake Ridge against the Guidelines for Lots PDF (lakeridgeva.com blocks the build container).
- Mario's OK, then merge (publishes), request indexing, Page Tracker rows to Live.
