---
name: expand-page
description: Expand an existing Chore Chart Maker page with a table, worked example and FAQs, without rewriting it. Use for existing tool and guide pages only, never for a new page.
---
# Expand Page

## Rules
1. Use skill: verify-before-deploy FIRST. Read the current title, description, H1, FAQs and lastmod from `src/lib/pages.ts` and the page `.astro` file. Report them before changing anything.
2. Edit ONLY two files: `src/lib/pages.ts` (that page's entry only — description and lastmod only, title/H1/path unchanged) and that page's `.astro` file (additions only).
3. Do NOT touch `src/pages/index.astro`, any other page, `src/lib/seo.ts`, `src/components/SEO.astro`, layouts, CSS, or editor JavaScript, unless the prompt names them.
4. Title ≤ 60 chars, description 140–155 chars (inside the 140–160 test range). One H1 only. Heading order H1 → H2 → H3, no skipped levels.
5. Additions are: one table, one worked example (120–180 words, one specific age / household, no invented names, ages or cities), and exactly the number of new FAQs the prompt states. Keep existing FAQs unchanged and in order.
6. Answer the primary query in the first 100 words. No filler, no duplicate paragraphs across pages, no invented statistics or medical claims.
7. JSON-LD comes only from the shared builders in `src/lib/seo.ts` (`buildFaqPage`, `buildPageGraph`). Never hand-write JSON-LD per page. The FAQPage count must match the visible FAQs.
8. All dates come from the single registry in `src/lib/pages.ts`: byline, JSON-LD `datePublished` / `dateModified`, and sitemap `lastmod` must agree. Update `lastmod` only to the date of the change.
9. Keep every existing internal link and anchor text. Add only the links the prompt names, with the anchor text it gives. Every indexable page must be linked from at least 2 other pages — check this after adding a link.
10. After the change, use skill: verify-before-deploy. Run build, test and check, verify the built HTML, and show the git diff.

## What this skill must NOT do
- Do not target "chore chart maker" on a non-homepage page. That term belongs to the homepage / tool page as the prompt states. Do not create a second page for the same primary keyword.
- Do not add a new page. That is page-launch, not this skill.
