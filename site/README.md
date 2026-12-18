# claude-learnings site

The landing page and lessons library for the skill, built with Astro. It has no
content of its own: every page, count and rule is read from the skill's files at
build time (`../skills/claude-learnings/`, `../docs/sources/`, `../README.md`,
`../.claude-plugin/plugin.json`). Edit the skill, rebuild, and the site follows.

| Page | Built from |
| --- | --- |
| `/` | `SKILL.md` (core rules, traps, checklist), README (why, pack tiers), the harvest ledger (findings) |
| `/packs/` and `/packs/<name>/` | `references/*.md`, rendered by Astro's content layer; the matrix reads the repo codes each pack cites |
| `/lessons/` | `docs/sources/2026-12-18-lessons-harvest.md`, parsed with `parseEntries` from `scripts/harvest.mjs` |

## Run it

```bash
cd site
npm ci
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ (build first; stop it before rebuilding)
```

Node 22.23.4 or later (`.node-version` pins it). Versions are exact and were at
least 14 days old when pinned, the Astro peer `@astrojs/markdown-remark`
included. The lockfile was written with `npx npm@10.9.2 install` and proved with
`npx npm@10.9.2 ci --dry-run`, the npm Cloudflare's build uses.

## Deploy (Cloudflare Pages)

Root directory `site`, build command `npm run build`, output directory `dist`.
Nothing is deployed from this repo yet.

## Checked before it shipped

- 375 px and 1280 px, light and dark, reduced motion: no element wider than the
  viewport (checked by element rectangles, after a 600 px probe was seen to fail).
- axe (WCAG 2 A/AA and best practice) clean on the landing page, lessons, packs
  index and two pack pages, in both themes.
- Layout shift 0.000 on the landing page, lessons and packs (fonts are
  self-hosted, preloaded and `font-display: optional`).
- Checklist ticks survive a reload; lesson filters and search narrow the list.
