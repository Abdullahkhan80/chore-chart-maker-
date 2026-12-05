---
name: tool-feature
description: Expand the Chore Chart Maker editor or tool itself safely — privacy, performance and append-only lists. Use for editor, export, theme and chart logic, never for SEO copy.
---
# Tool Feature

## Rules
1. Use skill: verify-before-deploy FIRST. Read `AGENTS.md` in full before any code change. It overrides any other instruction if they conflict.
2. Privacy invariant (non-negotiable): kids' names, chores and chart content NEVER leave the browser. No backend, no accounts. State lives in `localStorage` and share links store the chart in the URL hash (`#`), never in the query string. No third-party scripts except the single GA4 `gtag.js` tag already allowed by the tests. No tracking cookies.
3. `src/lib/renderChart.ts` is the single source of truth for preview, PNG, PDF and print. Do not create a second renderer.
4. `src/lib/*.ts` is pure logic — no Astro/Vite-only syntax, no `astro:*` imports, no `import.meta.env`, no `?raw` / `?url` imports, no path aliases. Use explicit `.ts` extensions in relative imports, so Node can import them in tests.
5. Append-only lists: never reorder or remove entries in `src/lib/icons.ts` or the enum arrays in `src/lib/types.ts` once released. Share-link hashes encode them by index.
6. Performance budget (enforced by tests): HTML ≤ 72 KB raw / 20 KB gzipped per page, initial JS ≤ 50 KB gzipped, PDF libraries lazy-loaded only on export click, icons as external files, never inlined in bulk. Mobile LCP < 2.0 s, CLS < 0.05.
7. Tool UI must NOT use `h1`–`h6` for control labels. Use `<label>`, `<legend>` or styled text.
8. After the change, use skill: verify-before-deploy. Run build, test and check, and confirm no page exceeds the HTML budget and no test regressed.
