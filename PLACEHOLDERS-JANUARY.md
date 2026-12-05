# January pages: placeholders

Six pages are built and waiting for launch on Dec 18, 2026. Three facts are still missing (five filled Dec 4 from Ricardo's email). Each one is an entry in `src/data/january-placeholders.ts` with `value: null`.

**How it works.** While a value is null, the part of the page that depends on it does not render: no "coming soon", no empty heading, no made-up job, review, date, town or price. Fill the value in that file and the part appears on the next build. No other code changes.

**Never fill one from a guess.** Every value comes from Ricardo or from a source we can show.

Keep this file and `src/data/january-placeholders.ts` in step.

| Placeholder id | Page | What is missing | Section it unlocks | What shows while it is empty | Status |
|---|---|---|---|---|---|
| `woodbridge-jobs` | `/service-areas/woodbridge-va/` | 1 or 2 real Woodbridge jobs: street name only, month and year, work done, photos | "Recent work in Woodbridge" (the whole section) | The section is hidden | Filled Dec 4: Compass Circle (July 2026) and Southgate Court (Nov 2023), both full replacements. Photos still to come |
| `woodbridge-review` | `/service-areas/woodbridge-va/` | A Google review from a Woodbridge customer | The review card inside "Recent work in Woodbridge" | No review card | Filled Dec 4: Jose Escobar, Google review, Nov 2026 (the Compass Circle customer) |
| `woodbridge-neighborhoods` | `/service-areas/woodbridge-va/` | Ricardo's check of the neighborhood list | The full chip list in "Woodbridge neighborhoods we serve" | Only Lake Ridge and Dale City, plus the "still in range" line | Filled Dec 4: Ricardo confirmed all seven |
| `woodbridge-build-dates` | `/service-areas/woodbridge-va/` | The decade Dale City and Lake Ridge were built, verified | An added sentence in "Why so many Woodbridge roofs are coming due" | The copy's own sentence ("built decades ago") | Empty. Surge to verify |
| `leak-repair-job` | `/roof-leak-repair/` and `/guides/roof-leak-repair-cost/` | One repair-only leak job (not a full roof): the cause, what was found, a before and after photo | A repair-only example in "What a fixed leak looks like" (leak page) and in "Cost by what caused the leak" (cost guide) | Leak page keeps the Fairfax Station example. Cost guide shows no example | Empty. Ricardo is doing a repair the week of Dec 7 and will send photos and what he found |
| `fairfax-station-date` | `/roof-leak-repair/` | Month and year of the Fairfax Station skylight job, and a review from that customer | The date and review under the Fairfax Station example in "What a fixed leak looks like" | The example shows without a date or a review from that customer | Filled Dec 4: October 2022. No review yet (Ricardo can ask) |
| `brava-job-details` | `/brava-cedar-shake/` and `/guides/brava-vs-cedar-shake/` | Month confirmed (we have October 2026), town, Brava color, days on site, why the customer chose Brava, a review | The job details in "A Brava roof we finished in October 2026" (Brava page) and in "Looks" (guide), and the month itself | The job shows as written. "October 2026" reads "a recent job" in four sentences | Filled Dec 4: October 2026, Annandale, Natural Cedar, 4 days, HOA story. No review yet |
| `brava-price` | `/brava-cedar-shake/` | Optional: a published or approved Brava price range per square | A price line in "What a Brava roof costs" | Nothing added. The section stays as written | Empty. Ricardo said $2,300 to $2,800 depending on house size; unit unclear (per square or not). Ask before publishing |

## How to fill one

Open `src/data/january-placeholders.ts`, find the id, and replace `value: null` with what you have. All four fields are optional:

```ts
value: {
  text: ['One paragraph, in the copy format. Links look like [this](/roof-repair/).'],
  photos: ['newDecking'],          // keys from src/data/photos.ts
  review: '"The quote." Name, Google review, Month Year',
  list: ['Lake Ridge', 'Dale City'], // chips (the neighborhood list only)
},
```

Then run `npm run build && npm run check`.

Two notes:

- **Photos.** Add the file to `src/assets/photos/` and to `src/data/photos.ts` first, with alt text and a caption. Never use a photo that shows a house number.
- **`brava-job-details`.** Fill it only once Ricardo confirms October 2026. If he names another month, change the four sentences in `copy/batch-9.md` and `copy/guides-4.md` first.

## Going live

One flag in the same file: `JANUARY_PAGES_LIVE = false`.

While it is false, all six pages are built but carry `noindex`, are left out of `sitemap.xml`, and nothing links to them (menu, footer, hubs, lists, other pages).

Set it to `true` on launch day. That removes `noindex`, adds the pages to the sitemap, and turns on every internal link: the links in each page's copy, Roof Leak Repair and Brava Cedar Shake in the services hub and menu, and the three guides in the resources hub.

**Woodbridge is the exception.** It stays `noindex` and unlinked after the flag is on, until both `woodbridge-jobs` and `woodbridge-review` are filled. Once they are, it joins the service areas hub and the "Nearby service areas" lists by itself.

Decisions and reasons: `adr/ADR-026-january-pages.md`.
