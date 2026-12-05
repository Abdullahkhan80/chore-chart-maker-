---
name: technical-seo
description: Check and fix Chore Chart Maker technical SEO — sitemap, canonicals, hreflang, JSON-LD, redirects, robots, llms.txt and OG images — without changing page content.
---
# Technical SEO

## Rules
1. Use skill: verify-before-deploy FIRST. Read the current state from the repo and from the built `dist/` output, not from memory.
2. Single source of truth: `src/lib/pages.ts` for path, title, description, H1 and lastmod. `src/lib/seo.ts` for canonicals and JSON-LD builders. Never duplicate that data in a page file.
3. Canonical: self-referencing https URL on `chorechartmaker.com`, with trailing slash, no `www`, no `http`. The Worker in `src/worker.ts` 301s `www` → apex and `http` → `https`.
4. Sitemap: built from `src/lib/pages.ts`. Every indexable page must be listed, each with `lastmod`. No retired, redirected or 404 URL belongs in it.
5. Hreflang: only for the pages that have alternates in `src/lib/pages.ts` (`/chore-chart-maker/` ↔ `/pt/` ↔ `/fr/`). Do not invent alternates for other pages.
6. JSON-LD: only from the shared builders in `src/lib/seo.ts`. Exactly one JSON-LD script per indexable page, with a self-contained `@graph`. No hand-written JSON-LD, no fake reviews or ratings.
7. `public/robots.txt` must point at `https://chorechartmaker.com/sitemap.xml`. `public/llms.txt` must list every indexable page and no others.
8. OG images: 1200×630 PNG in `public/og/`, one per main page. Re-run `scripts/generate-og-images.mjs` after changing a page H1.
9. Never add a redirect, a new URL, or a sitemap entry without naming the exact source file and line, and verifying it in the built output and in `git diff`.
