# ADR-031: Question answers in the body of a guide

Date: 2026-12-17
Status: accepted

## Context

Question refresh (SEO-16): Google shows `/guides/roof-repair-or-replacement/` for "How do I know if I need a roof repair or a full replacement?", but the guide did not answer that question in those words near the top. The brief gave the heading and the answer word for word, to sit as an H2 with the answer under it after the intro, and to go in the FAQPage schema too.

## Decision

1. **The copy stays the source.** A guide can carry `[FAQ Q]` and `[FAQ A]` in a body section (here "Short answer" in `copy/guides-2.md`). No new tag.
2. **`ArticlePage.astro` draws a body `faq` block as an H2 with its paragraph**, in the same classes as every other H2 and paragraph in the article. The accordion at the foot still draws only the "FAQ" section.
3. **Schema needs no new code.** `faqs(page)` already collects every `faq` block on the page in copy order, so the pair leads the FAQPage entries, word for word.
4. **The gate still holds.** The H2 and paragraph carry `data-faq-question` and `data-faq-answer`, so `scripts/check-integrity` compares them with the schema like an accordion row.
5. **Nothing else moves.** The section has no `[H2]` block, so the "On this page" list and the place of the mid-article call to action are unchanged.
6. **No `[MODIFIED]` date.** It would add an "Updated" line to the hero, and the brief asked for no other change on the page. Add it later if Mario wants the date shown.

## Consequences

The next question refresh on a guide or blog post is a copy edit only: a labelled section with one `[FAQ Q]` and `[FAQ A]` where the answer should sit.
