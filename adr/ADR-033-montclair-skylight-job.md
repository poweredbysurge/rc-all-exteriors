# ADR-033: Montclair skylight leak repair on the Skylights page

Date: 2026-12-30
Status: Accepted. Mario approved Dec 30, 2026; PR 3 merged.

## Context

Ricardo sent RC's first job through the new HQ job form on 2026-12-29: a skylight leak repair in Montclair, 22 photos, saved to Drive (Clients/RC All Exteriors, Jobs, Montclair VA, folder 1RXngylBkppm3mesXZDxRwVpKSKaSnWVd). His words: "Velux FCM 2246 Skylight repair replace flashing kit and vent on top of the skylight and shingles Timberline weathered wood and plywood to stop the leak in the skylight". The Skylights page had no real job on it.

## Decision

- `/skylights/` gets a new section before the FAQ, "A skylight leak fixed without a new skylight", with three of Ricardo's photos (before, during, after). Copy is in `copy/batch-4.md`.
- Every claim comes from Ricardo's form answer or is visible in his photos (old vent against the top of the skylight, stained attic plywood, membrane on the curb, new plywood, new vents set to the sides). No street, customer name, price or review is shown.
- Photos: `mcSkylightBefore`, `mcSkylightDuring`, `mcSkylightAfter` in `src/data/photos.ts`. Before and during stay out of the projects gallery.

## Not done

- No review from this customer yet. Add it under the section when one comes in.
- The page hero still uses a general roof photo.
