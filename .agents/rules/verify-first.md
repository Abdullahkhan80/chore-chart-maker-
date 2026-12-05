# Verify First
- Read `AGENTS.md`, `src/lib/pages.ts` and `src/lib/seo.ts` before any change.
- Report the current title, description, H1, FAQ count and lastmod, with character counts, before changing anything.
- Never state a GSC position, click count, or live-page fact from memory. Read the file or fetch the live page in the same run.
- Run `npm run build && npm test && npm run check` and show `git diff --stat` before reporting a change as done.
- If a skill and `AGENTS.md` conflict, `AGENTS.md` wins. Say so.
