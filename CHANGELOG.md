# Changelog

A release adds a heading; it never renames the last one.

## [Unreleased]

### Added

- `site/`: an Astro site with a landing page (hero, core rules, traps, packs,
  December findings, interactive done checklist, install), a page per reference
  pack with a pack × repo coverage matrix, and a searchable library of all 197
  harvested lessons. Every number and rule is read from the skill's files at
  build time. Astro 7.4.14 with exact pins, lockfile written with npm 10.9.2.
- Landing page redesigned as "the Bug Tax Office": a receipt printer hero, a
  session simulator, a stack invoice, a repo × pack constellation, a flip-card
  wall of traps and a pre-flight checklist with a "paid in full" stamp.
- `scripts/harvest.mjs`: `parseEntries` records each entry's `##` section, so a
  harvest ledger keeps its pack grouping; the site imports this parser.

## [0.2.0] - 2026-12-18

### Added

- `docs/sources/2026-12-18-lessons-harvest.md`: the Build Lessons Harvest, 197
  lessons recorded between 2 November and 18 December 2026 across 22 repos (the
  19 from the ledger plus redrawing-bharat, environment-watch and portfolio-v3),
  each in the shared entry format with Repo and Promoted lines.
- Three reference packs: `seo.md` (SEO, crawlers and URLs), `fetching.md`
  (fetching from third-party sources and government portals) and
  `agent-workflows.md` (designing pipelines, reviews and scheduled work for
  agents).
- New rules in `stack-cloudflare.md` and `stack-supabase.md` under "Added in
  v0.2.0", and in-place updates to `layout-css-a11y.md` (overflow check, layout
  shift, fonts, contrast, native controls) and `ai-features.md`; existing rules
  keep their numbers. The harvest's other lessons are marked as promotion
  candidates in the ledger for the next release.
- Twelve new rows in *Traps already paid for twice* (28 in all), and new counts
  for six existing rows (the npm 11 lockfile trap is now six times in three
  repos).
- `SKILL.md`: a "this skill may not load" note; core rule 3 now treats a failed
  query, timeout or vanished field as an error state, never an empty result;
  core rule 4 warns that `overflow-x: clip` on the root blinds the `scrollWidth`
  check; core rule 7 requires `npx npm@10.9.2 ci --dry-run` for every lockfile
  change; checklist items for error states and touch/keyboard paths.
- `scripts/harvest.mjs`: accepts a file path as well as a repo directory, and
  reads an entry's optional `**Repo:**` line, so a harvest ledger can be read
  directly.
- `references/repos.md`: codes RB, EW and PV3; current sizes and formats of every
  learnings file; shared-format adoption on 18 December (none).
- `docs/infographic.html`: v0.2.0 numbers, a December-harvest section, three
  new packs and 22 repos in the matrix, 28 traps, a twelfth checklist item, and a
  proper HTML document shell.
- README: December findings, updated rules, traps, packs, harvest options,
  decisions 9–12 and roadmap (licence first).

### Changed

- Harvest examples now use `--since 2026-12-18`, the date of the last harvest.
- RF's description no longer names its third-party integration.

### Held back

- Two lessons describing security fixes that exist only on an unmerged branch of
  their repo. They will be added once the fix is merged.

### Also in this release (previously unreleased)

- Full README: install options, usage, core rules, traps, checklist, packs,
  lessons loop, harvest options, repo codes, decisions and roadmap.
- `docs/infographic.html`: interactive infographic (pack × repo matrix, repeat
  traps, session flow, done checklist, install commands).
- `docs/social-posts.md`: LinkedIn and WhatsApp announcements.
- `docs/social/claude-learnings-share-1080x1350.png`: vertical share image
  (4:5, rendered at 2x), with its HTML source.

## [0.1.0] - 2026-11-02

### Added

- `claude-learnings` skill built from the Build Lessons Ledger (19 repositories,
  2 November 2026).
- `SKILL.md`: session start, ten core rules, traps already paid for twice,
  "before you call it done" checklist, lessons loop, where-to-read table.
- Eighteen reference files covering verification, data and sources, layout and
  accessibility, collaboration, dates and languages, dependencies, the agent's
  environment, design handoffs, privacy and security, AI features, Cloudflare,
  Supabase, D1, Astro, storytelling and video, the lessons loop, disagreements
  between repos, and the repo codes.
- `templates/LEARNINGS.md`: shared entry format with a Tags line.
- `scripts/harvest.mjs`: collects shared-format entries across repos, filters by
  date and tag, flags unpromoted entries.
- Source ledger kept unedited in `docs/sources/`.
