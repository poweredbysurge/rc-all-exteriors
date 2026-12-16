// January 2027 pages (copy/batch-9.md, copy/guides-4.md, ADR-026): the launch
// flag and the facts Ricardo still owes us.
//
// 1. JANUARY_PAGES_LIVE. While false, all six pages are built but carry
//    noindex, stay out of sitemap.xml, and nothing links to them: no menu, no
//    footer, no hub card, no chip, no inline link. Flip it to true on launch
//    day (Dec 18) and all of that switches on. Nothing else changes.
//
// 2. Placeholders. One entry per missing fact. While `value` is null the
//    section that depends on it does not render: no "coming soon", no empty
//    heading. Fill `value` and the section appears with no other code change.
//    Never fill one from a guess. The same list, in plain words, is in
//    PLACEHOLDERS-JANUARY.md at the repo root: keep the two in step.
//
// This file imports nothing from the copy parser or the route registry, so
// both can read it.
import type { PhotoKey } from '@/data/photos';

export const JANUARY_PAGES_LIVE = true;

/** What a filled placeholder can carry. Every field is optional. */
export interface Fill {
  /** Paragraphs, in the copy's inline format (links as [text](/path/)). */
  text?: string[];
  /** Registry photos (src/data/photos.ts). Never one with a visible house number. */
  photos?: PhotoKey[];
  /** A verbatim Google review: "Quote." Name, Google review, Month Year */
  review?: string;
  /** Chip labels (the neighborhood list). */
  list?: string[];
}

export interface Placeholder {
  id: string;
  /** The page or pages it sits on. */
  pages: string[];
  missing: string;
  /** What the page does while value is null. */
  whileNull: string;
  value: Fill | null;
}

export const placeholders: Placeholder[] = [
  {
    id: 'woodbridge-jobs',
    pages: ['/service-areas/woodbridge-va/'],
    missing: '1 or 2 real Woodbridge jobs (street name only, month and year, work done, photos)',
    whileNull: 'The "Recent work in Woodbridge" section is hidden',
    value: {
      // Ricardo, email Dec 4 2026. Photos from his Dec 4 upload (Drive Media > Woodbridge, VA), added Dec 16 (ADR-029).
      photos: ['wbCompassTruck', 'wbSouthgateRidge'],
      text: [
        'In July 2026 we replaced the whole roof on a brick two-story home on Compass Circle, in the 22191 part of Woodbridge. The old shingles came off down to the decking and a new dark architectural shingle roof went on. Jose, the homeowner, left the review below.',
        'In November 2023 Ricardo replaced the full roof on a home on Southgate Court, in 22193. The photo shows the new shingles and ridge cap from the top of that roof.',
      ],
    },
  },
  {
    id: 'woodbridge-review',
    pages: ['/service-areas/woodbridge-va/'],
    missing: 'A Google review from a Woodbridge customer',
    whileNull: 'No review card in "Recent work in Woodbridge"',
    value: {
      // Google review by Jose Escobar (the Compass Circle job), posted November 2026. Verbatim.
      review: '"They do an excellent job. They are very professional. I highly recommend them!" Jose Escobar, Google review, November 2026',
    },
  },
  {
    id: 'woodbridge-neighborhoods',
    pages: ['/service-areas/woodbridge-va/'],
    missing: "Ricardo's check of the neighborhood list",
    whileNull: 'Only Lake Ridge and Dale City show, plus the "still in range" line',
    value: {
      // Ricardo, email Dec 4 2026: "The list looks good."
      list: ['Lake Ridge', 'Dale City', 'Occoquan', 'Belmont Bay', 'Marumsco', 'Rippon Landing', 'Westridge'],
    },
  },
  {
    id: 'leak-repair-job',
    pages: ['/roof-leak-repair/', '/guides/roof-leak-repair-cost/'],
    missing: 'Before and after photos of a repair-only leak job. The copy already tells the December 2026 chimney flashing repair from the customer\'s Google review (ADR-029)',
    whileNull: 'The leak page keeps the Fairfax Station example. The cost guide shows no example',
    value: null,
  },
  {
    id: 'fairfax-station-date',
    pages: ['/roof-leak-repair/'],
    missing: 'Month and year of the Fairfax Station skylight job, and a review from that customer',
    whileNull: 'The example shows without a date or a review',
    value: {
      // Ricardo, email Dec 4 2026: October 2022. No review from this customer yet (he can ask).
      text: ['Ricardo finished that job in October 2022.'],
    },
  },
  {
    id: 'brava-job-details',
    pages: ['/brava-cedar-shake/', '/guides/brava-vs-cedar-shake/'],
    missing: "Month confirmed (we have October 2026), town, Brava color, days on site, the customer's reason for choosing Brava, a review",
    whileNull: 'The job shows as written, with "October 2026" replaced by "a recent job"',
    value: {
      // Ricardo, email Dec 4 2026. October 2026 confirmed. No review yet.
      text: [
        'This one is in Annandale, and the roof took four days. A mansard is slow work, because the steep walls take longer than the top. The color is Brava Shake in Natural Cedar.',
        'That neighborhood was built with real cedar shake roofs. The HOA approved Brava and DaVinci as alternatives to cedar, and after looking at the Brava product, the homeowners chose it. We have now put two Brava roofs on in that neighborhood.',
      ],
    },
  },
  {
    id: 'brava-price',
    pages: ['/brava-cedar-shake/'],
    missing: 'Optional: a published or approved Brava price range per square',
    whileNull: 'Nothing added. "What a Brava roof costs" stays as written',
    value: null,
  },
];

const byId = new Map(placeholders.map((p) => [p.id, p]));

/** The filled value of a placeholder, or null. Throws on an id that is not in the list. */
export function fill(id: string): Fill | null {
  const p = byId.get(id);
  if (!p) throw new Error(`Unknown placeholder "${id}". Known: ${[...byId.keys()].join(', ')}`);
  return p.value;
}

// The Brava job month is unconfirmed, so while brava-job-details is null the
// copy's "October 2026" reads "a recent job". The copy files keep the approved
// sentence; the swap happens when the copy is parsed. Fill the placeholder only
// once Ricardo confirms October 2026. If he names another month, edit the four
// sentences in copy/batch-9.md and copy/guides-4.md first.
export const redactions: { from: string; to: string }[] =
  fill('brava-job-details') === null
    ? [
        { from: 'we put on a brick mansard home in October 2026.', to: 'we put on a brick mansard home on a recent job.' },
        { from: 'A Brava roof we finished in October 2026', to: 'A Brava roof from a recent job' },
        { from: 'we installed a Brava mansard roof that October.', to: 'we installed a Brava mansard roof on a recent job.' },
        { from: 'In October 2026 we replaced a worn mansard roof', to: 'On a recent job we replaced a worn mansard roof' },
      ]
    : [];

// The two new service pages. `after` is where each sits in the services list
// once the flag is on.
export const januaryServices = [
  { href: '/roof-leak-repair/', label: 'Roof Leak Repair', icon: 'droplet', group: 'roofing' as const, serviceType: 'Roof Leak Repair', after: '/roof-repair/' },
  { href: '/brava-cedar-shake/', label: 'Brava Cedar Shake', icon: 'award', group: 'roofing' as const, serviceType: 'Brava Synthetic Cedar Shake Roof Installation', after: '/certainteed-roofing/' },
];

export const WOODBRIDGE_PATH = '/service-areas/woodbridge-va/';
export const JANUARY_PATHS = [
  WOODBRIDGE_PATH,
  '/roof-leak-repair/',
  '/brava-cedar-shake/',
  '/guides/roof-leak-repair-cost/',
  '/guides/roof-wind-damage/',
  '/guides/brava-vs-cedar-shake/',
];

// Surge rule: no city page goes live without a real local job and a local
// review. Woodbridge stays noindex and unlinked after the flag flips until
// both are filled.
export const woodbridgeLive = JANUARY_PAGES_LIVE && fill('woodbridge-jobs') !== null && fill('woodbridge-review') !== null;

/** True while a January page is built but not live: noindex, no sitemap entry, no links to it. */
export function isHidden(path: string): boolean {
  if (!JANUARY_PATHS.includes(path)) return false;
  return path === WOODBRIDGE_PATH ? !woodbridgeLive : !JANUARY_PAGES_LIVE;
}
