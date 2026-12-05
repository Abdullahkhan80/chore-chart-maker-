---
name: page-launch
description: Launch a new Chore Chart Maker guide page, with slug, sitemap, footer, llms.txt and OG image checks. Use for new pages only, never for expanding an existing page.
---
# Page Launch

## Rules
1. Use skill: verify-before-deploy FIRST. Check the proposed slug does not clash with any file in `src/pages/` or any path in `src/lib/pages.ts`. Report the final URL before creating the file.
2. Create ONE new `.astro` page, plus ONE new entry in `src/lib/pages.ts`. Title ≤ 60 chars, description 140–155 chars, one H1, canonical with trailing slash.
3. The sitemap is built from `src/lib/pages.ts` by `src/pages/sitemap.xml.ts` — do not hand-edit the sitemap. Verify the new page appears in it after the build.
4. Update `src/components/Footer.astro`, `public/llms.txt`, and the OG image script (`scripts/generate-og-images.mjs`) as the tests require. A new page must have its own 1200×630 OG image in `public/og/`.
5. Add at least 2 internal links TO the new page from existing pages, and at least 2 links FROM the new page to existing pages, using the anchor text the prompt gives.
6. FAQs go in the page `faq` array only — JSON-LD is generated from it by `src/lib/seo.ts`. Verify the FAQPage count matches.
7. Do NOT edit any existing `src/pages/` page in a page-launch run, unless the prompt names it for a link only.
8. After the change, use skill: verify-before-deploy. Run build, test and check, verify the built HTML and sitemap, and show the git diff.
