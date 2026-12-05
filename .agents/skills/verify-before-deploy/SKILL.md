---
name: verify-before-deploy
description: Verify every change against the live files, build, tests and git diff before reporting it as done. Use for every page edit, expansion, new page and tool change.
---
# Verify Before Deploy

## Rules
1. Read the current file first. Report old title, description, H1, FAQ count and lastmod, with character counts, BEFORE changing anything. Never state an old value from memory.
2. Never invent a statistic, a GSC position, a click count, a price, a date, or a file path. If the source is not in the repo, in a file the user uploaded, or on the live page you just fetched, say "not verified" and stop.
3. GSC data comes ONLY from the user's export or screenshot. There is no Search Console MCP in this repo. Do not claim to have checked GSC unless the user gave you the file.
4. After any change, run: `npm run build && npm test && npm run check` — all three must pass (114 tests).
5. In the built HTML in `dist/`, confirm: exactly one H1, title ≤ 60 chars, description 140–160 chars, self-referencing https canonical with trailing slash, FAQPage JSON-LD count matches the visible FAQs, and the sitemap lists the page with the new lastmod.
6. Run `git status --short` and `git diff --stat`. Report exactly which files changed. If a file changed that the prompt did not name, say so and do not hide it.
7. Report old vs new, what you added, and the build/test/check result. Never report "done" from a summary alone.
