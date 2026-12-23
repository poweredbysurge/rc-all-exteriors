# ADR-032: RooferID badge in the footer, hosted on our side

**Date:** 2026-12-23
**Status:** Accepted. Mario asked for the badge in the footer on Dec 23, 2026.

## Context

Ricardo claimed the RC All Exteriors listing on RooferID, a roofer directory, and forwarded their badge code. The email and RooferID's badge page show the badge as "Verified Owner · 2026". The image address in the code, `https://rooferid.com/badge/g2248603.svg`, returned a different badge on Dec 23: "Top 10 in Prince William County". The listing page shows no such ranking.

## Decisions

1. **Footer brand column, under the Google rating chip.** It links to the listing, with the alt text from RooferID's code.
2. **The image is hosted here** (`public/logos/rooferid-verified-owner.svg`), copied from RooferID's badge page. The site makes no external asset requests (`check-integrity`), and a hotlinked image could change its claim on every page without anyone here approving it.
3. **No "Top 10" claim.** Nothing on the listing backs it.

The badge carries the year. When RooferID issues a 2027 version, replace the SVG file; nothing else changes.
