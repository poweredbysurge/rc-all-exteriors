// Ads landing pages (ADR-028): put the searcher's town in the headline.
//
// Google Ads appends rc_loc={loc_physical_ms}&rc_int={loc_interest_ms} to
// every ad click (campaign final URL suffix). Those are Google location
// criterion IDs. GEO maps the ones RC targets to a town below; ?area=<slug>
// sets the town directly (testing, or an ad that should always say one town).
// Anything unknown leaves the headline as built, which says Woodbridge.
// Only names from AREAS are ever written to the page, never URL text.

const AREAS: Record<string, string> = {
  woodbridge: 'Woodbridge',
  'lake-ridge': 'Lake Ridge',
  lorton: 'Lorton',
  'fairfax-station': 'Fairfax Station',
  fairfax: 'Fairfax',
  springfield: 'Springfield',
  alexandria: 'Alexandria',
  arlington: 'Arlington',
  mclean: 'McLean',
  'great-falls': 'Great Falls',
};

// Google Ads location criterion ID -> AREAS slug. Filled from the RC account's
// location report once the campaign's locations are loaded (still open, see
// the build sheet in surge-workspace).
const GEO: Record<string, string> = {};

const BUILT = 'Woodbridge';
const KEY = 'rc_lp_area';

function pick(): string | null {
  const params = new URLSearchParams(location.search);
  const area = params.get('area')?.toLowerCase() ?? '';
  if (AREAS[area]) return area;
  for (const name of ['rc_loc', 'rc_int']) {
    const slug = GEO[params.get(name) ?? ''];
    if (slug && AREAS[slug]) return slug;
  }
  try {
    const kept = sessionStorage.getItem(KEY) ?? '';
    if (AREAS[kept]) return kept;
  } catch {
    // storage blocked: fall through
  }
  return null;
}

const slug = pick();
if (slug) {
  try {
    sessionStorage.setItem(KEY, slug);
  } catch {
    // storage blocked: this view still gets the town
  }
  const town = AREAS[slug];
  if (town !== BUILT) {
    for (const el of document.querySelectorAll<HTMLElement>('[data-geo]')) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.nodeValue?.includes(BUILT)) node.nodeValue = node.nodeValue.replaceAll(BUILT, town);
      }
    }
  }
}
