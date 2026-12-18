# Source repositories

The codes used in brackets throughout this skill. Snapshot from the ledger of
2 November 2026, updated by the harvest of 18 December 2026 (sizes and new
repos).

| Code | Repository · what it is | Learnings file (18 Dec 2026) | Format · where else lessons live |
| --- | --- | --- | --- |
| YF | yung-foundation-website · NGO site, Astro SSR + Supabase | `lessons.md` (68 KB, 38 entries; unchanged since 2 Nov) | Trigger / Learning / Rule / Promoted, split Collaboration vs Technical. Rules promoted into CLAUDE.md. |
| LCC | low-cost-clinick · clinic site and admin, Workers + D1 + R2 + Hono | `learnings.md` (57 KB, about 209 bullets) | One section per phase, bold-lead bullets. "Never overrides the docs." An SEO-audit section exists only on an unmerged branch. |
| 45D | 45-days · daily reading series, Astro on Cloudflare Pages | `LEARNINGS.md` (41 KB, 24 rules + log) | Part 1 numbered rules, each linked to a Part 2 log entry. |
| ATF | after-the-feed · interactive story (sister of 45-days) | `LEARNINGS.md` (27 KB, 26 rules + log) | Same two-part format as 45-days. |
| RF | run-folio · runners' race portfolio, Astro SSR + Supabase | `lessons.md` (59 KB, 55 entries; 22 on 2 Nov) | Trigger / Learning / Rule / Promoted (YF's template). Parsed by `harvest.mjs`, but untagged. |
| TLWR | the-long-way-around · scrollytelling, Vite + React canvas | `LESSONS.md` (13 KB, 20 lessons; unchanged) | Numbered short essays, ordered by time saved or cost. |
| PW2 | personal-webaite-v2 · voice-first personal site | `learnings.md` (6.6 KB, 18, 10 build; unchanged) | Life lessons from the archive, then build lessons. |
| GB | ghat-batteries · pumped-storage data story | `LEARNINGS.md` (6.9 KB, about 31 bullets) | Newest first; Editorial / Sources / Technical. |
| VT | vtbm · bird-count event site | `learnings.md` (5.7 KB, about 31 bullets) | Data / Assets / Build / Tooling. Two entries exist only on unmerged branches. |
| LH | learning-hub · 60-day plan tracker | `docs/lessons.md` (5.4 KB, 22 bullets) | Dated bullets: what happened, what to do next time. |
| PS | personal-site · the owner's main site, React + Vite SPA on Cloudflare Pages with Pages Functions | none | CLAUDE.md (94 KB, up from 63 KB) records most decisions with their failure; dated audits in `docs/` (SEO, site review, /ask); a `/site-upkeep` project skill. |
| CMS | cms-site-planner · Claude Code plugin | template only | A skill already distilled from YF, RF and LCC (Rule · Why · Evidence), for planning CMS sites. Unchanged since 15 Oct. |
| D01 | daredavil01 · profile repo and Day Island homepage | none | CLAUDE.md / AGENTS.md conventions; build decks; presentation templates. |
| RS | reelsmoth · Remotion video studio | none | CLAUDE.md, `docs/playbook.md`, `docs/reel-blocks.md`; project skills and a reviewer agent. |
| E20 | e20-ka-chakravyuha · ethanol and sugar data story | none | Architecture decision records, maintenance doc. Unchanged since August. |
| DQ | the-divident-question · youth dividend data story | none (STATUS names one) | CLAUDE.md data rules; STATUS open data questions. Unchanged since September. |
| VC | visiting-card · 3D visiting card | none | status.md decision log and known gaps. Unchanged since September. |
| BK | brand-kit · brand kit and prompt engine | none | `feature.md` technical decisions and checks. |
| MF | museum-of-failures · civic museum site | none | README audit and design notes; a `museum-updates` project skill. |
| RB | redrawing-bharat · civic data story, Astro static site with React islands and a three.js scene layer, CSV data with a source per row (new since 2 Nov) | `learnings.md` (1.1 KB, 7 bullets) | Dated bullets; most real failures are in the changelog's "Fixed" lines, nine ADRs and a claim-by-claim verification log. |
| EW | environment-watch · daily open data on environmental clearances: Python scrapers, Claude-skill extraction from government PDFs, Astro static site (new since 2 Nov) | none | Why-notes in code comments, regression tests named after the trap, change notes in `docs/README.md`, a daily-update project skill. |
| PV3 | portfolio-v3 · personal portfolio redesign, React + Vite with a three.js page-turn layer over Supabase data (new since 2 Nov) | none | `docs/recon.md` (brief vs reality), a generated `docs/data-gaps.md`, a measured-only `docs/perf-report.md`. |

## Repos without a learnings file

PS, CMS, D01, RS, E20, DQ, VC, BK, MF, EW and PV3 have no learnings file. The
lessons this skill attributes to them are a ready seed: copy
`templates/LEARNINGS.md` into the repo and add entries for the bracketed lessons
tagged with that repo's code. PS is still the largest gap: its CLAUDE.md grew by
half and holds dozens of rules with their reasons, and nothing marks which were
learned the hard way.

## Shared-format adoption (18 December 2026)

No repo writes entries with the **Tags** line yet. `scripts/harvest.mjs` parses
YF and RF (same Trigger / Learning / Rule / Promoted layout) and reports the
other learnings files as "no entries in the shared format". See
`lessons-loop.md` for the conversion rule.

## Relation to cms-site-planner

| Theme | cms-site-planner | This skill |
| --- | --- | --- |
| Verify on the deploy runtime, check built output, test deploy config | States it (core rules 1, 18, 21) | References it; adds positive controls and repeat runs |
| 375 px, invented content, `[TBD]`, line endings | States it (core 14, 14a, 15, 22) | Same wording where possible, to avoid drift |
| Cloudflare, Supabase, D1, languages, privacy, booking | Full rule files with evidence | Build-time lessons here; planning rules stay there |
| Agent environment and shell traps | Not covered | New |
| Design handoffs, data stories, storytelling, video, AI features | Design exports at planning time only | New |
| SEO, fetching from third parties, agent workflows | Not covered | New in v0.2.0 |
| When it runs | Once, at planning, greenfield CMS sites | Every session, any repo |
