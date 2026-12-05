# ADR-028: Google Ads landing pages

**Date:** 2026-12-03
**Status:** Proposed. On branch `ads-landing-pages`, not merged. Goes live only after Sam approves the preview.

## Context

The RC search campaign (approved by Sam on Dec 3, launch Dec 14, build sheet in surge-workspace `clients/rc-all-exteriors/ads/2026-12-03-search-campaign-build.md`) sends paid clicks to three landing pages, one per ad group theme: roof repair, roof replacement, and a local roofer page for the contractor and inspection searches. Paid pages need a different shape from the organic pages: one job (call or fill the form), no navigation to wander off through, a tracking number so ad calls can be counted apart from organic calls, and the searcher's town in the headline.

## Decision

1. **Routes:** `/lp/roof-repair/`, `/lp/roof-replacement/`, `/lp/woodbridge-roofer/`, one template (`src/pages/lp/[slug].astro`), copy in `copy/batch-11.md` with fixed section names (Hero, Why us, Details, Process, Reviews, FAQ, CTA). Every line comes from approved copy in batches 1, 2 and 8 and reviews already checked; nothing new is claimed.
2. **noindex, follow.** Not in the route registry, so not in the sitemap, the nav, or breadcrumbs. Exempt from the title, description, inlink and sitemap rules like `/thank-you/`. These pages are exempt from PAGE-TEMPLATES (they are not service, city or hub pages); this ADR is their spec.
3. **Landing chrome** (`Base` `landing`): header with the logo (not a link) and a call button, no nav and no mobile menu, `LandingFooter` (NAP, licence, accreditations, rating, legal links only). The sticky bottom bar stays.
4. **Ads phone:** `business.json` `adsPhone` (empty until the number exists). `ADS_PHONE` and `ADS_TEL` in `site.ts` fall back to the main number, so the pages work before the number is set up. Every call button on an `/lp/` page, the lead card's fallback messages and the footer use it; `Cta`, `CtaBand`, `Hero`, `LeadCard` and `StickyCta` take optional `phone` and `tel` props for this. The copy never types a phone number. JSON-LD keeps the main number. `check-integrity` requires the ads number on `/lp/` routes once it is set.
5. **Town in the headline:** the campaign's final URL suffix adds `rc_loc={loc_physical_ms}&rc_int={loc_interest_ms}`. `src/scripts/lp-geo.ts` maps Google location IDs to RC's towns and swaps "Woodbridge" in the H1 (`data-geo`). `?area=<slug>` sets the town directly. Only names from the script's own list are written to the page. The ID map is empty until the campaign's locations are loaded, so until then the H1 says Woodbridge.
6. **Conversions:** the lead card's `form_id` is `lp-<slug>`. A step 1 success fires GA4 `generate_lead` (as on every page) and, when the build has `PUBLIC_GADS_ID` and `PUBLIC_GADS_SEND_TO`, a Google Ads `conversion` with the lead key as `transaction_id`. Base loads the Ads tag site-wide after page load, only when `PUBLIC_GADS_ID` is set. Calls are counted by the tracking number (separate task).

## Consequences

- Set `adsPhone` and the two `PUBLIC_GADS_*` env vars on Vercel before launch; nothing breaks if they are empty.
- Fill the `GEO` map in `lp-geo.ts` from the account's location IDs.
- Not in the `design/` artboards (DESIGN-DEBT entry). Built from the existing components, so no new tokens.
