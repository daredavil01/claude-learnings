Consolidated harvest · compiled 18 December 2026

# Build Lessons Harvest, December 2026

What twenty-two of Sanket's repositories recorded about building them between the *Build Lessons Ledger* of 2 November 2026 and 18 December 2026: the nineteen repos the ledger read, plus three created since. It is the source for release 0.2.0 of the `claude-learnings` skill. Every entry below is in the skill's shared format (Trigger · Learning · Rule · Tags · Promoted), so `scripts/harvest.mjs` can read this file.

**22** repositories read (read-only) · **14** contributed new lessons · **197** lessons below · **19** repeats of a recorded lesson · **81** that extend one · **97** new · **55** promoted into the skill

## What the harvest shows

1. **The skill's own check was blinded by a fix.** Core rule 4 says to compare `scrollWidth` with the viewport. RF added `overflow-x: clip` to the root to stop horizontal scrolling, and from then on `scrollWidth` always equalled the viewport: a 600 px probe still measured 375. RF hit it twice. A hidden browser pane reports `innerWidth` 0 (LCC) and a zoomed-out phone reports the zoom (PV3). The rule now says to check element rectangles and prove the check with a probe.
2. **Failures were shown as empty data, in three repos.** A 3-second statement timeout swallowed by `.catch(() => [])` became "nothing in the archive" for 16 of 17 unanswered questions (PS). A failed query rendered as "0 races" (RF). An upstream field that vanished zeroed every photo count on a fresh run (VT). A sync that falls back to cache must fail loudly (EW). Core rule 3 now covers it.
3. **A rule kept only in a learnings file did not stop the repeat.** RF wrote the npm 11 lockfile rule into `lessons.md`; the same break came back 14 days later because the step people follow did not carry it. The lockfile trap now stands at six times in three repos (YF ×2, LH, RF ×3), and npm 11's own `ci --dry-run` passes lockfiles npm 10 rejects.
4. **Nobody adopted the shared entry format.** No repo writes the Tags line. `harvest.mjs` parses two repos (YF and RF share a layout) and reports the rest as "no entries in the shared format"; seven learnings files had to be diffed by hand for this harvest.
5. **Lessons are moving into project skills, without their reasons.** Nine project-local skills appeared in seven repos (MF, RS ×2, RF, GB, RB, EW, PS ×2), plus a reviewer agent in RS. Most are upkeep or data-sync runbooks that state rules without the failure behind them, and a skill may not load at all (RS): must-hold rules belong in CLAUDE.md and a hook.
6. **Three new areas have enough evidence for their own packs.** SEO and crawlers (LCC, PS, RF, D01), fetching from third-party sources and government portals (GB, VT, PS, RB, EW) and designing work for agents (RS, RB, EW).

## Sources

Every repository was read in place at its default branch, and nothing was changed. Learnings files were diffed against their state on 2 November 2026; branches with commits after that date were checked for entries that exist only there. Repos without a learnings file were read through the diff of their CLAUDE.md, AGENTS.md and docs.

| Code | Repository | What changed since 2 November | New lessons |
| --- | --- | --- | --- |
| YF | yung-foundation-website | No new learnings entries | 0 |
| LCC | low-cost-clinick | `learnings.md` +27 lines; an SEO-audit section on an unmerged branch | 23 |
| 45D | 45-days | `LEARNINGS.md` +16 lines | 7 |
| ATF | after-the-feed | `LEARNINGS.md` +14 lines | 5 |
| RF | run-folio | `lessons.md` 26 KB → 59 KB (33 entries); 4 entries only on unmerged branches | 36 |
| TLWR | the-long-way-around | Unchanged | 0 |
| PW2 | personal-webaite-v2 | No new learnings entries | 0 |
| GB | ghat-batteries | `LEARNINGS.md` +11 lines | 7 |
| VT | vtbm | `learnings.md` +8 lines; 2 entries only on unmerged branches | 8 |
| LH | learning-hub | `docs/lessons.md` +13 lines | 11 |
| PS | personal-site | 92 commits: CLAUDE.md +460 lines, six new audit docs, a project skill | 35 |
| CMS | cms-site-planner | Unchanged | 0 |
| D01 | daredavil01 | CLAUDE.md and AGENTS.md +48 lines each, presentation templates | 3 |
| RS | reelsmoth | +645 lines of docs: reel blocks, express lane, reviewer agent | 12 |
| E20 | e20-ka-chakravyuha | Unchanged | 0 |
| DQ | the-divident-question | Unchanged | 0 |
| VC | visiting-card | Unchanged | 0 |
| BK | brand-kit | One redesign commit; feature descriptions only | 0 |
| MF | museum-of-failures | README and a project skill | 1 |
| RB | redrawing-bharat | New: `learnings.md`, ADRs, changelog, research log | 21 |
| EW | environment-watch | New: docs, code comments, tests | 19 |
| PV3 | portfolio-v3 | New: recon, data-gaps and perf docs | 12 |

A lesson recorded by two repos counts once for each.

## Traps now paid for twice or more

These went into *Traps already paid for twice* in `SKILL.md` (new rows and new counts).

| Trap | Seen in | Change |
| --- | --- | --- |
| npm 11 lockfile fails `npm ci` on Cloudflare's npm 10 | YF ×2, LH, RF ×3 | 3 → 6 |
| Overflow visible only at phone width | RF ×5, LCC ×4 | + `overflow-x: clip` blinds the check |
| Shell heredocs mangle generated edit scripts | LCC ×6 | 5 → 6 |
| Stylesheet or class order decides which rule wins | ATF ×2, RF ×3, VT | 3 → 6 |
| A health check, gate or test passes without testing anything | YF ×2, E20, LCC, 45D, RF | 4 → 6 |
| Layout shift from script-revealed or late content | ATF/45D, LCC, E20, PS | 4 → 5 |
| A capped list read as complete | PW2, LH, VT, LCC | widened from PostgREST |
| A third-party host blocks cloud or CI requests and looks broken | E20, GB, VT, PS | new row |
| A search snippet or secondary table taken for the document | E20, VT, GB, RB | new row |
| A failed query, timeout or vanished field rendered as empty or zero | PS, RF, VT | new row |
| Model API fails on the first live calls | YF, PS, RF | new row |
| Worker types merge into the DOM's `Element` | LCC, RF ×3 | new row |
| Unused font bytes dominate LCP | LCC, E20, PS | new row |
| Browser tests time out or race once pages get heavier | LCC ×3, 45D, ATF | new row |
| `astro check` stays green over code it is not checking | YF, RF | new row |
| A 200 that is not the page | VC, RF | new row |
| Cloudflare and the trailing slash | LH, LCC | new row |
| `CLAUDE.md` and `AGENTS.md` drift apart | D01, PS | new row |
| A model answers in the wrong language or script | PW2, PS | new row |

## Lessons

Grouped by the skill reference each belongs in. **Promoted** names the file where the rule now lives; an empty Promoted line marks a promotion candidate for the next release (`harvest.mjs` flags these).

## Proving it works (15)

### 2026-11-03 · Snapshot the local database before testing with made-up data
**Repo:** LCC
**Trigger:** Browser testing with made-up records polluted the local D1, and the audit log table is append-only, so deleting rows could not clean it up. The fix: stop the server, copy the local D1 state folder, restore it afterwards.
**Learning:** An append-only table makes cleanup by delete impossible; a file-level snapshot of local state is the only clean rollback.
**Rule:** With the server stopped, copy the `.wrangler/state` D1 folder before manual test data, and restore it after.
**Tags:** verification, d1, database
**Promoted:** 

### 2026-11-06 · A refusal test posted a field the action had stopped reading
**Repo:** RF
**Trigger:** A hand-run script's "taken username is refused" check failed, unnoticed, for over two months. Username had moved to its own action; the script still posted it to the profile update, Zod stripped the unknown key, and the 302 read as "not refused".
**Learning:** A schema that strips unknown keys turns a moved field into a successful write, not an error. A refusal test should also assert the state is unchanged, so it fails for the right reason.
**Rule:** none yet.
**Tags:** verification
**Promoted:** 

### 2026-11-10 · One WebGL error blanked the whole site
**Repo:** PS
**Trigger:** An external review said the home page renders blank. With WebGL unavailable, the globe's `THREE.WebGLRenderer` threw. The app had no error boundary anywhere, so React unmounted everything and `#root` held 0 characters in both shells.
**Learning:** An optional heavy feature (WebGL, maps, video) must fail on its own. Locked-down browsers, remote desktops and GPU-blocklisted devices are real visitors, and developer machines never see this failure.
**Rule:** Wrap optional heavy features in an error boundary behind a capability check, and test the page in Playwright with `--disable-gpu --disable-3d-apis`.
**Tags:** verification, performance
**Promoted:** 

### 2026-11-13 · A fake clock draws every WebGL frame
**Repo:** ATF
**Trigger:** Two specs ran a paused clock for 10 s and 120 s and timed out on desktop: every skipped animation frame was a real three.js draw. Those specs now run with WebGL made unavailable, which is also the old-phone fallback path.
**Learning:** Fast-forwarding a fake clock runs every animation-frame callback, so long clock jumps cost real rendering.
**Rule:** Switch WebGL off (a `NO_WEBGL` flag) in clock-driven specs, and let that exercise the fallback path.
**Tags:** verification, motion, performance
**Promoted:** 

### 2026-11-14 · A deliberate break that stops the build runs no tests
**Repo:** 45D
**Trigger:** The first deliberate break left an unused variable, the build failed, and no test ran; the output looked like a pass with nothing in it.
**Learning:** A positive control must still compile, or it proves nothing about the guard.
**Rule:** Break things in a way that still builds, and read the count of tests that ran.
**Tags:** verification
**Promoted:** 

### 2026-11-14 · Heavier pages expose old test races
**Repo:** 45D
**Trigger:** A phase test left the intro the instant its URL changed, before the page recorded it as seen; it now waits for load. A keyboard Import test fails about one run in three on the pre-redesign code too, and is still open.
**Learning:** A heavier page widens existing races. Check whether a flake predates the change before blaming the change.
**Rule:** Wait for the page's own load signal, and run a flaky test on the previous commit before attributing it.
**Tags:** verification
**Promoted:** 

### 2026-11-16 · A sync that falls back to cache must fail loudly
**Repo:** EW
**Trigger:** When that endpoint vanished, a peer open-source project's nightly job silently republished cached data for two nights. EW's pipeline fails loudly on zero rows or a missing endpoint and flags any source with errors or no items for 7+ days.
**Learning:** A silent fallback turns an outage into stale data that looks current. Zero rows from a source that usually has some is an error, not a quiet day.
**Rule:** Treat zero rows or a vanished endpoint as a failure that alerts in the same run, never as an empty day.
**Tags:** verification, data
**Promoted:** 

### 2026-11-19 · Slow test suites time out near the default
**Repo:** LCC
**Trigger:** Tests looping over every route and role took about 8 s against Vitest's 5 s default (3 Nov). With three workspaces' suites running, different `getPlatformProxy` tests passed 10–20 s limits each run (19 Nov). October had already raised export tests to 20 s.
**Learning:** Wall-clock timeouts fail at random under load; a failure that moves between tests is load, not the change.
**Rule:** Give loop-over-everything tests their own long timeout; rerun a failing file alone before suspecting the change.
**Tags:** verification, toolchain
**Promoted:** 

### 2026-11-25 · Dead registration links still answered 200
**Repo:** RF
**Trigger:** Two catalog races linked to Townscript event pages. Both URLs, and a made-up one, returned 200 with the same 4.5 KB "services have been discontinued" page, so a status-code check passed all three. One race had moved to another ticketing platform.
**Learning:** A 200 says the server answered, not that the thing exists. A link is alive only if the page it lands on names the event and its date.
**Rule:** Verify an external link by the content it lands on (name and date present), never by status code.
**Tags:** verification, sources, data
**Promoted:** 

### 2026-11-27 · A full-page screenshot does not scroll, so scroll reveals stay hidden
**Repo:** RF
**Trigger:** Full-page Playwright captures of a new page showed blank space where the race table and section headings were. Scrolling in the same browser showed them: the motion layer reveals on viewport entry, and `fullPage: true` never scrolls.
**Learning:** A full-page capture is not a scrolled page. To check layout below the fold on a page with scroll reveals, scroll each element into view and capture the viewport.
**Rule:** none yet.
**Tags:** verification, motion, agent-env
**Promoted:** 

### 2026-11-29 · A model earns presets only by reproducing published tables seat for seat
**Repo:** RB
**Trigger:** The seat-allocation engine was reverse-engineered until tests matched a think tank's two published scenarios state by state (totals 548 and 813) and the ×1.5 rounding totals (824 up, 805 down). Only those appear as presets; any other output is labelled "illustrative".
**Learning:** A model is trusted only where it reproduces published figures exactly. Everything else it computes is an illustration, and the page must say so.
**Rule:** Test a model against every published table it imitates, and label all other outputs illustrative.
**Tags:** data, verification
**Promoted:** 

### 2026-12-04 · A failed database query rendered as "0 races"
**Repo:** RF
**Trigger:** Production and preview returned 200 with empty pages ("No races listed yet", a JSON feed with count 0) because both Supabase projects had been deleted and their hostnames no longer resolved. The pages treated the failed query as an empty result, so nothing alerted.
**Learning:** A page that renders a failed query as an empty state turns an outage into missing content, and nobody gets paged about missing content.
**Rule:** none yet; candidate: a public page shows an error state, never an empty one, when its query fails.
**Tags:** verification, database, supabase
**Promoted:** 

### 2026-12-08 · Validators must block and say exactly how to fix
**Repo:** RS
**Trigger:** RS found Remotion 4 only warns on bad props and Creatomate silently overflows text at its minimum size. RS gives every field a character limit; a PostToolUse hook validates each write and prints the cut (`41 chars > 28; cut 13`).
**Learning:** A check that only warns, or a layout that silently shrinks or overflows, lets bad output reach the render. An error naming the field and the exact fix gets applied in one pass.
**Rule:** Make validators block on save and print the field, the limit and the exact change needed.
**Tags:** verification, agent-env, video
**Promoted:** 

### 2026-12-08 · Prove a cross-language port matches, rounding included
**Repo:** RS
**Trigger:** RS ported its TypeScript validator to Python for a claude.ai skill. Matching totals needed JavaScript's `toFixed` behaviour (exact binary value, ties away from zero) via `Decimal`, not Python's ties-to-even rounding; results are identical on all 35 recipes, and the build re-checks each.
**Learning:** Two implementations of one spec drift at the edges, rounding first. Reading the same data files and comparing every example's output is what proves the port.
**Rule:** When porting logic between languages, match the source's rounding explicitly and compare outputs over every example before shipping.
**Tags:** verification, toolchain
**Promoted:** 

### 2026-12-16 · The obvious suspect was innocent: trace the pipeline
**Repo:** PS
**Trigger:** Essay answers were bad; the assumed cause was missing text. Yet every essay row had body chunks (94/94, plus 213 for 43 other essays). A stage-by-stage replay found five other faults: query building, re-rank, missing roster, swallowed timeouts, a dead rung.
**Learning:** Replay logged questions through each stage. For a fair before/after, bundle the worker with esbuild and run it in Node against production data, writes stubbed, built from `HEAD` and from the working tree.
**Rule:** Before fixing an AI feature, check the obvious cause with a count, then replay logged failures stage by stage through before and after builds.
**Tags:** verification, ai
**Promoted:** 

## Numbers, sources and invented content (24)

### 2026-11-02 · Agent web research needs written source rules
**Repo:** MF
**Trigger:** MF turned its rule "a source for every line, every number carries its date" into a `museum-updates` skill that refreshes 12 exhibits by web search (16 updates so far). No incident recorded; it bars search-result summaries, lone non-primary or AI-written sources, and future events.
**Learning:** An agent refreshing facts needs the sourcing rules spelled out: open the document itself, date the event rather than the report, record "checked, nothing new", and validate entries by script.
**Rule:** In a refresh skill, cite only documents you opened, prefer primary sources, date by event, and list items with no news.
**Tags:** sources, data, verification, lessons-loop
**Promoted:** 

### 2026-11-03 · A search over a capped set must say so
**Repo:** LCC
**Trigger:** Encrypted name fields can only be matched after decryption, capped at the newest 1,000 rows in the current order. Without a note, a record further back looked absent.
**Learning:** When search runs over a capped window, "no results" is ambiguous; the cap is part of the answer.
**Rule:** Show the cap beside any search or list that cannot see every row.
**Tags:** data, privacy, database
**Promoted:** 

### 2026-11-11 · A typo in hand-entered tags inflated a count
**Repo:** PV3
**Trigger:** The site counted 52 technologies because one project's stack listed "Supabas"; normalising at the data layer, with the raw value kept, gives 51. The same admin-entered rows carry trailing whitespace in a role field.
**Learning:** Counts over hand-typed tags count the typos. Normalise and trim once in the data layer, and keep the raw value so the admin can fix it.
**Rule:** Normalise and trim hand-entered values in one data-layer function, and report the raw defects for correction.
**Tags:** data
**Promoted:** 

### 2026-11-11 · Admin placeholders reached the live data
**Repo:** PV3
**Trigger:** A generated data-gaps report found most slide alt values "Test" or null, captions "Slide n", 9 of 26 projects without a cover and no verified metrics. Missing fields are omitted, never padded, and the metrics block stays hidden.
**Learning:** Placeholder text typed into an admin is invented content that ships. A generated gaps report makes it fixable at the source instead of padded on the page.
**Rule:** Generate a data-gaps report from live data, treat placeholder strings as missing, and hide blocks without verified values.
**Tags:** data, a11y
**Promoted:** 

### 2026-11-14 · A redesign reuses words; it does not write them
**Repo:** 45D
**Trigger:** The redesigned day line needed a name, stop labels, a kicker and a link. All four already existed in the string data, so no new copy was written.
**Learning:** A visual redesign is not licence to write copy. If a widget needs words that do not exist, the design is wrong or the owner writes them.
**Rule:** Build every new label from existing strings; send any missing string to the owner before shipping.
**Tags:** design-handoff, scope, data
**Promoted:** 

### 2026-11-15 · Prove a feed was not truncated
**Repo:** VT
**Trigger:** The eBird day-list feed with `maxResults=200` returned 24–183 checklists a day in November, so nothing was cut off. Its display dates read "5 Nov 2026"; the ISO field is `isoObsDate`. (date approx.)
**Learning:** A feed with a page size is complete only if every response is shorter than that size, and display dates are for people.
**Rule:** Compare each response's length with the requested maximum, and parse the ISO date field, not the display one.
**Tags:** data, sources, dates
**Promoted:** 

### 2026-11-15 · Platform leaderboards are not species counts
**Repo:** VT
**Trigger:** eBird's hotspot and region pages count only complete checklists (150, not 151) and, after the 27 Oct 2026 taxonomy update, counted one split form separately (172, not 171). (date approx.)
**Learning:** A platform's summary number applies the platform's rules; the event's count needs the event's rules.
**Rule:** Compute counts from raw records with written roll-up rules (forms rolled up, slashes and spuhs out); never copy a leaderboard.
**Tags:** data, sources
**Promoted:** 

### 2026-11-15 · Strava's API went paid, and its terms bar AI training
**Repo:** PS
**Trigger:** Since June 2026, Strava's API needs a paid subscription (about $11.99 a month) even for a personal project reading its own data. Its terms also bar training AI models on its data, and the chat's retrieval index is the site's closest use (date approx.).
**Learning:** Platform pricing and AI terms change under hobby projects. The free bulk export holds every activity and needs no keys, but importing it is manual. A flag removes Strava data from the AI index.
**Rule:** Recheck a data platform's current pricing and AI-use terms before building; prefer the user's own export, and keep an opt-out for AI use.
**Tags:** sources, ai, privacy
**Promoted:** 

### 2026-11-15 · A bulk export's file names and headers mislead
**Repo:** PS
**Trigger:** In Strava's export the number in `activities/<n>.fit.gz` usually differs from the activity id, so a files-only import stored wrong ids and a later CSV import skipped them as duplicates. The CSV repeats headers (display units, then raw) and has no time zone (date approx.).
**Learning:** Check an export's ids, units and dates against the platform's own view; headers even follow the display language. Dedupe by start time within 60 s; never let a generated name overwrite a real one.
**Rule:** Key imported records on the id inside the record, never a file name, and read the raw-unit column with an explicit time zone.
**Tags:** data, sources, dates
**Promoted:** 

### 2026-11-15 · Baked films go stale and hard-code layout
**Repo:** PS
**Trigger:** The Blueprint film's scene script frames a 960×600 plan from its own constants. The plan has grown to 960×800, so a re-render would crop the new row. The training film still shows two layouts that a redesign replaced (date approx.).
**Learning:** Films and cards bake in numbers and layout at render time. A second copy of a layout constant in a render script diverges just like a second code path for data.
**Rule:** Have render scripts import layout constants from the module that defines them, and list every baked asset to re-render in the upkeep step.
**Tags:** video, data
**Promoted:** 

### 2026-11-16 · Committee minutes are recommendations; totals sum by outcome, not by kind
**Repo:** EW
**Trigger:** Committee minutes record recommendations, while letters and orders record decisions (two bodies' minutes are exceptions). Minutes stay kind "recommendation" even when the committee deferred or refused, so a test asserts that forest and tree totals count approving outcomes only.
**Learning:** Document type and outcome are separate fields. Summing by type would count refusals and deferrals as approvals, and adding recommended to granted double-counts a project.
**Rule:** Sum impact figures by explicit outcome, never by document kind, and never add recommended to granted.
**Tags:** data
**Promoted:** 

### 2026-11-16 · Count regulatory events and projects separately
**Repo:** EW
**Trigger:** Prior analyses of the register found about 22% of entries auto-delisted, only about 49% fresh projects and 22% re-appraisals; one proposal recurs across meetings and stages. EW keys records on proposal number and counts forest land once per project.
**Learning:** A register of events double-counts projects. A total of events is not a total of projects, and land summed per event inflates.
**Rule:** Key records on a stable proposal id, publish event and project counts separately, and deduplicate land totals by project.
**Tags:** data
**Promoted:** 

### 2026-11-19 · An upstream field that vanishes must not zero your data
**Repo:** VT · branch-only
**Trigger:** Around 19 Nov eBird's checklist endpoint stopped returning media counts, and a `--fresh` run zeroed every photo count. The script now keeps the previous run's counts.
**Learning:** A missing field is unknown, not zero; a fresh run can overwrite good data with an upstream outage.
**Rule:** Treat a missing upstream field as unknown and keep the last known value; never write it as 0.
**Tags:** data, sources, verification
**Promoted:** 

### 2026-11-25 · Two pages on one site are one source
**Repo:** RF
**Trigger:** The same verification pass found 30 of 38 catalog races resting on a single source, mostly one aggregator listing page. A sitewide date in a portal's sidebar leaked into hundreds of its pages, so the earliest date on a page was often not the race's.
**Learning:** Independence is counted per site, not per page. A scraped "first date on the page" picks up page chrome such as sidebars; the date has to sit next to the event's name.
**Rule:** Confirm each catalog entry on two different hosts, each showing the event's name and date together.
**Tags:** data, sources, verification
**Promoted:** 

### 2026-11-25 · Shared eBird checklists are copies, and copies get new ids
**Repo:** VT · partly branch-only
**Trigger:** Sharing a checklist with the event account creates a new `subId` in the same eBird group (`groupId`). On 25 Nov the account's copies of 20 checklists were replaced by new ones: new `subId`, same `groupId`.
**Learning:** A shared record's id names the copy, not the observation, and can change while the data does not.
**Rule:** Match eBird checklists by `groupId`, never by `subId` alone.
**Tags:** data, sources
**Promoted:** 

### 2026-11-26 · Source URLs move; cite documents so they can be found again
**Repo:** GB
**Trigger:** The national electricity authority moved its PDFs to a reports dashboard and the old upload URLs now 404. NREL became the National Laboratory of the Rockies: nrel.gov no longer resolves, and the same paths work on nlr.gov.
**Learning:** Government and lab links rot by migration, not deletion; the document still exists under a new path or domain.
**Rule:** Cite documents with enough identity (series, "as on" date, title) to re-find them, and rerun a link check periodically.
**Tags:** sources, data
**Promoted:** 

### 2026-11-26 · A search snippet is not a document
**Repo:** GB
**Trigger:** A conflict over a project's district came from a search snippet of an official file nobody had opened. The current official table gave a different district.
**Learning:** A snippet is secondary evidence of what a document says, and can be stale or misread.
**Rule:** Never mark a value `documented` until the source file itself has been read.
**Tags:** sources, data, verification
**Promoted:** 

### 2026-11-29 · Primary text beats reports and speeches
**Repo:** RB
**Trigger:** The 17 Apr vote was reported as 298–230 of 528 and as 278–211 of 489. A minister said the commission's report needs Parliament's approval; the Bill's s.11(2) says the opposite.
**Learning:** News figures and official statements disagree with each other and with the law. The government's own document and the House record settle it.
**Rule:** Cite the Bill, its Statement of Reasons and the House record, and show remaining conflicts openly.
**Tags:** sources, data
**Promoted:** 

### 2026-11-29 · Round pledges hide impossible arithmetic
**Repo:** RB
**Trigger:** A "uniform 50%" seat increase is impossible for odd seat counts: 543 × 1.5 = 814.5.
**Learning:** A simple-sounding policy number is a claim to compute, not to repeat.
**Rule:** Compute every round number in a claim before publishing it.
**Tags:** data
**Promoted:** 

### 2026-11-29 · Attribute quotes to people, not parties
**Repo:** RB
**Trigger:** A "completely unacceptable" quote was first attributed to a party; it came from one named politician.
**Learning:** A party label overstates who said something.
**Rule:** Attribute every quote to the person who said it and the source that recorded it.
**Tags:** sources, data
**Promoted:** 

### 2026-11-29 · A fresh-context fact check found about fifteen errors in a launch-ready story
**Repo:** RB
**Trigger:** Before v1.0 a fresh-context reviewer checked every page against the verified research and CSVs and fixed about 15 issues on six pages: a government figure shown as a rounding outcome, a stale citation, unlabelled own arithmetic, a one-source partisan date, opinion in a fact paragraph.
**Learning:** The author's own pass misses what a fresh reader finds. Checking prose against the verified tables catches mislabelled figures, stale citations and unlabelled arithmetic.
**Rule:** Before launch, have a fresh-context reviewer check every page against the verified research and data files.
**Tags:** data, sources, verification
**Promoted:** 

### 2026-11-29 · Secondary reports carried stale plans, analogies and sums that do not add up
**Repo:** RB
**Trigger:** The verification pass found news reports giving census dates that were really the 2011 pattern used as an analogy, or a superseded 2025 plan; three outlets quoting three different seat shares for one statement; and "333 votes cast" printed beside 251 + 185 = 436.
**Learning:** A secondary report can present an old plan, an analogy or a typo as current fact. Re-adding its sums and finding the primary notice exposes it.
**Rule:** Re-add every total in a secondary source and date-check it against the primary notice before using it.
**Tags:** data, sources
**Promoted:** 

### 2026-11-29 · A map dataset with no licence was not used
**Repo:** RB
**Trigger:** A ready-made 543-seat hex-map dataset stated no licence, so the project generated its own hex layout from a CC0 seat map; a CC BY-SA variant of the boundaries was also skipped.
**Learning:** Public on GitHub is not licensed for reuse. Checking each geometry source's licence before building on it costs minutes; building your own layout from CC0 data removed the risk.
**Rule:** Check every map or geometry dataset's licence before use, and generate your own layout when none is stated.
**Tags:** data, sources
**Promoted:** 

### 2026-12-16 · A scheduled date was shown as the date the event happened
**Repo:** RB
**Trigger:** (date approx.) The site showed the upper house passing the Bills on the scheduled 2 Dec; it passed on 3 Dec. The scheduled timeline row was replaced by dated rows, and the vote card shows "Passed" with the tally pending the official record.
**Learning:** A scheduled date is a forecast. Once the day passes it must be checked and replaced, or it reads as fact.
**Rule:** Give future events a "scheduled" status that renders as such, and recheck each one the day after.
**Tags:** data, dates
**Promoted:** 

## Fetching from third-party sources (12)

### 2026-11-15 · eBird throttles bursts
**Repo:** VT
**Trigger:** About 200 quick API calls, then HTTP 429; after that roughly 15–20 calls a minute got through. (date approx.)
**Learning:** Public APIs allow a burst and then throttle hard, so a fresh full run can lock itself out halfway.
**Rule:** Cache every API answer on disk and pace calls at about one a second.
**Tags:** data, sources, performance
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-15 · "Notable" sightings expire and include subspecies
**Repo:** VT
**Trigger:** eBird's notable-observations endpoint only reaches back 30 days, and it flags subspecies too, so a common species looks rare unless the exact taxon is kept. (date approx.)
**Learning:** A time-windowed endpoint must be captured inside its window, and a rarity flag applies only to the taxon it names.
**Rule:** Snapshot windowed endpoints while the window is open, and keep the exact taxon name.
**Tags:** data, sources
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-16 · An open government API vanished; the document paths did not
**Repo:** EW
**Trigger:** PARIVESH's unauthenticated register API, which once returned the whole national register in one GET, answered 404 from about 24–26 Oct 2026; search moved to paged routes found in the page's JS bundle. Predictable minutes-PDF paths kept working.
**Learning:** Undocumented portal APIs move without notice. Build the daily feed on the most stable artefact (document URLs) and treat endpoint discovery as code that needs upkeep.
**Rule:** Build scrapers on stable document URLs, and keep a script that rediscovers API routes from the site's JS bundles.
**Tags:** data, sources
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-16 · Government portals report errors as HTTP 200
**Repo:** EW
**Trigger:** A PARIVESH GIS server returns errors as HTTP 200, and portals serve HTML error pages where PDFs should be. The fetcher rejects HTML error pages, and callers validate content rather than status codes.
**Learning:** A 200 from a government host does not mean the payload arrived. The type and schema of what came back are the only proof.
**Rule:** Check content type and payload schema on every fetch; never trust the status code alone.
**Tags:** verification, data
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-16 · A missing intermediate certificate is supplied, not bypassed
**Repo:** EW
**Trigger:** A PARIVESH host omits its intermediate certificate, so TLS verification fails. The fetcher trusts the system roots plus the missing intermediate from a bundled PEM file, installed globally so robots.txt requests use it too.
**Learning:** An incomplete certificate chain is fixed by shipping the missing intermediate; verification stays on for every request.
**Rule:** When a host's chain is incomplete, add its intermediate to a bundled CA file; never disable certificate verification.
**Tags:** security, sources
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-16 · Fetch government portals from an Indian IP, build in CI
**Repo:** EW
**Trigger:** A peer project kept syncing PARIVESH only through many proxy exit IPs, one request per IP every 11 s, suggesting cloud-IP throttling. EW fetches from an Indian-IP machine at 11 s per host, obeys robots.txt, never solves CAPTCHAs; CI only builds and deploys.
**Learning:** Government hosts may block or throttle cloud and foreign IPs. Split the polite, in-country fetch step from the CI build step.
**Rule:** Run government-portal fetches from an in-country machine at a polite pace, and keep CI for build and deploy.
**Tags:** sources, data, agent-env
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-16 · Portal file names contain spaces
**Repo:** EW
**Trigger:** Two wildlife-board minutes PDFs whose paths contain spaces failed with "URL can't contain control characters". The fetcher now percent-encodes every URL while keeping existing `%XX` escapes.
**Learning:** Government portals publish file names with spaces and mixed path forms (site path, full URL, server path). Normalise and encode every scraped URL before requesting it.
**Rule:** Percent-encode scraped URLs, preserving existing escapes, before requesting them.
**Tags:** data, toolchain
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-16 · Price the crawl before starting it
**Repo:** EW
**Trigger:** The 2026 queue held 5,418 documents: at one request per 11 s, about 16 hours of downloading before any extraction. EW pulls in resumable waves, highest value first, and gates scaling on a 30-record hand check (≥95% on core fields, ≥90% on numbers).
**Learning:** Polite pacing turns a large queue into days of work. Per-document status makes runs resumable, and a gate per wave stops a weak extraction prompt being scaled across thousands of files.
**Rule:** Estimate fetch time from queue size and pace, and gate each wave on a hand-checked sample.
**Tags:** data, ai, scope
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-26 · Blocked is not broken
**Repo:** GB, VT
**Trigger:** GB's link check met Cloudflare challenges, 403s to scripts and connection resets from Indian government hosts. VT found eBird checklist pages and the Macaulay Library search answer scripts with a bot check, while the eBird API and leaderboard pages do not.
**Learning:** From a cloud session a blocked request looks like a dead link. Only 404/410, DNS failures and bad certificates are real breakage; documented APIs are not bot-checked where pages are.
**Rule:** Confirm a "broken" link with a browser, fetcher or search index before removing it; prefer the API to scraping pages.
**Tags:** sources, data, verification
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-27 · Substack refused the Worker, then changed its API
**Repo:** PS
**Trigger:** The `/rss-feed` proxy returned 502 on every request because Substack refuses Cloudflare's Worker, which left two home-page sections empty. Substack also sends GitHub runners a 403 challenge, and in November it moved its archive to cursor paging (a 400 with a JSON error).
**Learning:** Platforms refuse cloud and CI addresses and change undocumented APIs. A same-shape fallback from your own table (cached 5 min) kept the page full; the body told a block from an API change.
**Rule:** Give every third-party feed a fallback in the same shape from your own data, and read the error body before calling a failure a block.
**Tags:** sources, cloudflare, verification
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-11-29 · Government document hosts refused automated fetches
**Repo:** RB
**Trigger:** The Gazette PDF needed for assembly-seat counts failed TLS verification for automated fetches, and a government site blocked automated access to the Constitution PDF. Both need a manual download, so those figures remain open items.
**Learning:** Indian government hosts often fail automated fetches (broken certificate chains, bot blocks). Plan a manual-download step instead of falling back on secondary copies.
**Rule:** Budget a manual download for government primary documents, and never disable TLS verification to reach them.
**Tags:** sources, agent-env, security
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

### 2026-12-10 · Two state-code lists on one portal: code 20 is not Maharashtra
**Repo:** EW
**Trigger:** (date approx.) The docs set the Maharashtra pilot to state code 20, but the minutes lists use census codes, where 20 is Jharkhand and 27 Maharashtra; another endpoint numbers states alphabetically (20 = Maharashtra). The pull plan records Jharkhand as already fetched.
**Learning:** Endpoints on one portal can number the same entities differently. A code is verified against the documents it returns, not against another endpoint's list.
**Rule:** Confirm every external code mapping against the documents it returns, and pin it with a test.
**Tags:** data, verification
**Promoted:** claude-learnings `references/fetching.md` (v0.2.0)

## Layout, CSS, accessibility and first paint (37)

### 2026-11-06 · A font or colour token swap reaches past the stylesheet
**Repo:** RF
**Trigger:** Swapping three font families passed `astro check`, 522 unit tests and the overflow sweep. A grep found canvas cards naming old fonts, four palette copies (theme-color metas, share-card colour, fallbacks, favicon), and a mono face ending at weight 500 where 13 rules asked 700.
**Learning:** Tokens are single-source only inside CSS. Canvas drawings, meta tags and SVGs hold copies that fail silently when stale; `document.fonts.load` resolves only families the stylesheet declares, and missing weights are faked.
**Rule:** When a colour or font token changes, grep `src` and `public` for the old values and family names before calling it done.
**Tags:** css, design-handoff, verification
**Promoted:** 

### 2026-11-08 · `min-width: 0` belongs on the grid item that overflows, not its children
**Repo:** RF · branch-only
**Trigger:** A 375 px sweep found the landing hero 32 px too wide, unseen since a phase nobody rendered. The input and its box had `min-width: 0`; their wrapper was a grid item whose implicit `auto` track sized to an unbreakable URL prefix plus the input.
**Learning:** `min-width: 0` has to be on the item of the container that is overflowing, which may sit a level further out than the element that looks too wide.
**Rule:** When something overflows, walk up to the first grid or flex item whose box is too wide, and put `min-width: 0` there.
**Tags:** layout, css
**Promoted:** 

### 2026-11-10 · 9–10 px labels had spread to 514 places
**Repo:** PS
**Trigger:** The review's "10 px uppercase labels" held: `text-[10px]` and `text-[9px]` appeared 514 times in 142 files, and nav links were 10 px with 0.25em tracking.
**Learning:** Tiny utility sizes get copied across a codebase until they are the house style. Controls and decorative eyebrows need different fixes, so a blind replace would be wrong.
**Rule:** Keep control text at 12 px or more (nav 13 px) with 44 px tap targets; fix sizes by pattern, controls apart from decoration.
**Tags:** a11y, css
**Promoted:** 

### 2026-11-11 · What survives a DOM-to-image export
**Repo:** PS
**Trigger:** The share studio's html-to-image exports were tested in Chromium, Firefox and WebKit. `backdrop-filter` was dropped everywhere. In WebKit, a `<canvas>` child came out blank and `-webkit-text-stroke` and `border-radius` were lost. A CSS line-clamp lost its ellipsis.
**Learning:** DOM-to-image re-renders the page through SVG, and each engine drops different CSS. `<img>` filters, blend modes, gradients, `clip-path`, `mask`, `text-shadow` and inline SVG survived. Clip shapes with `clip-path` and trim text in code.
**Rule:** Test image exports in all three engines, and build exported cards only from properties known to survive.
**Tags:** css, verification
**Promoted:** 

### 2026-11-11 · Safari drops a tap that waits on a render
**Repo:** PS
**Trigger:** Safari drops a Copy or Share tap whose handler first waits for the image to render, so the action does nothing. Copying an image to the clipboard accepts PNG only.
**Learning:** Clipboard and Web Share calls must run inside the user gesture. Keep a pre-rendered image ready, re-rendered whenever the design changes, so the tap only hands it over.
**Rule:** Prepare share and clipboard payloads before the tap, and copy images as PNG.
**Tags:** verification
**Promoted:** 

### 2026-11-11 · Two loops that never stopped cost tens of seconds of blocking time
**Repo:** PV3
**Trigger:** Baseline Lighthouse mobile performance was 55 on the home page and 37 on a case study: a WebGL relief rendered every frame, and an idle name animation rewrote `font-variation-settings` on every letter every frame, forcing layout. The rebuild renders 0 frames while nothing moves.
**Learning:** An idle animation that never stops costs main-thread time forever, and animating font variation per letter forces layout on every frame.
**Rule:** Render only while something moves, from one shared loop, and never animate layout-triggering properties at idle.
**Tags:** performance, motion
**Promoted:** 

### 2026-11-13 · A reused class name collided with an old chapter's styles
**Repo:** ATF
**Trigger:** The redesign's reading surface was called `.sheet`. Chapter 3's feed already used `.sheet` with a `max-height`, so every chapter's content overflowed into the next scene. Renamed `.story-sheet`.
**Learning:** Global CSS names collide silently, and the old rule wins wherever it is more specific or later.
**Rule:** Grep the whole stylesheet for a class name before introducing it.
**Tags:** css, layout
**Promoted:** 

### 2026-11-13 · Custom three.js materials skip colour conversion and back faces
**Repo:** ATF
**Trigger:** Tiles coloured from CSS tokens came out deep red instead of coral: `Color` converts to linear light, and a hand-written `ShaderMaterial` does not convert back. Single-sided planes also showed only their near half.
**Learning:** Custom three.js shaders opt out of the renderer's colour-space handling, and planes draw one side by default.
**Rule:** End custom fragment shaders with `#include <colorspace_fragment>`; make materials double-sided where both faces show.
**Tags:** motion, css
**Promoted:** 

### 2026-11-13 · Never tie text opacity to scroll
**Repo:** ATF
**Trigger:** A heading faded in by scroll-linked opacity is low-contrast text while half-arrived, and axe flags it just as readers see it. Scroll-tied motion is now transform only.
**Learning:** Every intermediate opacity of text is a contrast failure for as long as it lasts.
**Rule:** Animate text on scroll with transform, never with opacity.
**Tags:** a11y, motion
**Promoted:** 

### 2026-11-14 · View transitions throw page errors no script can catch
**Repo:** 45D
**Trigger:** Cross-document `@view-transition { navigation: auto }` made Chromium report "Transition was aborted because of invalid state" as an uncaught page error on interrupted navigations, and the test fixture's page-error guard failed.
**Learning:** A CSS-only feature can raise errors outside any script's reach, and the page-error guard is right to fail on them.
**Rule:** If the page-error guard fires on a CSS feature, drop the feature, not the guard.
**Tags:** motion, css, verification
**Promoted:** 

### 2026-11-14 · A tap is not a hover
**Repo:** 45D
**Trigger:** Day stops on the new line previewed on hover. On a phone the first tap now shows the day and the second opens it; the choice reads the pointer type of the press, so a key press on a focused stop opens it at once.
**Learning:** Hover previews need separate touch and keyboard paths, decided per input event, not per device.
**Rule:** For anything that previews on hover, build and test mouse, touch (by `pointerType`) and keyboard (`:focus-visible`) paths.
**Tags:** a11y, layout, motion
**Promoted:** 

### 2026-11-14 · Arrow keys follow the drawing
**Repo:** 45D
**Trigger:** The day line snakes, so odd rows run right to left and Right on Day 14 goes to Day 13. Counting instead of looking would have sent focus the wrong way on every second row; the mapping is now a unit-tested module.
**Learning:** Keyboard navigation must follow visual order, not data order.
**Rule:** Map arrow keys to the drawn layout, not the array index, and unit-test the mapping.
**Tags:** a11y
**Promoted:** 

### 2026-11-15 · Print one page from an SPA: portal it, display:none the rest
**Repo:** PS
**Trigger:** Printing the resume with the rest of the site under `visibility: hidden` kept the site's height and printed blank pages. An unscoped print rule would also hide other pages, because Vite keeps a route's stylesheet loaded after you leave the route (date approx.).
**Learning:** Portal the printable sheet under `<body>`, hide siblings with `display: none` scoped by `body:has(> .portal)`, give paper its own layout, and on `beforeprint` scale it down to one A4 page (floor 0.72).
**Rule:** Print from a portalled element with siblings set to `display: none`, scope global print rules with `:has()`, and measure the page on `beforeprint`.
**Tags:** css, layout
**Promoted:** 

### 2026-11-23 · A finished reveal handed its element back to the pre-hide rule
**Repo:** RF
**Trigger:** A redesign pre-hid `.motion [data-reveal] { opacity: 0 }` and GSAP tweened elements in with `clearProps`. The first full-page screenshot lacked seven landing-page elements: each reveal reached opacity 1, cleared its inline style, and fell back to `opacity: 0`.
**Learning:** A pre-hide keyed on the attribute that asks for motion cannot tell "waiting" from "done". The library's tidy-up exposes it only after an animation that looked right; a mid-reveal screenshot would pass.
**Rule:** Key a pre-hide on a "not yet revealed" state (`:not([data-revealed])`, set when the tween starts); screenshot after the motion settles.
**Tags:** motion, css, verification
**Promoted:** 

### 2026-11-23 · `overflow-x: clip` on the root blinds the `scrollWidth` overflow check
**Repo:** RF
**Trigger:** A redesign clipped `html` and `body` horizontally as a safety net. The 375 px sweep compared `scrollWidth` with the viewport and reported no overflow; an injected 600 px probe still read 375. The next day a 407 px-wide studio page also read 375.
**Learning:** The safety net and the detector measure the same thing. With the root clipping, only element rectangles (`getBoundingClientRect()`, skipping clipped, `aria-hidden` and SVG descendants) reveal overflow.
**Rule:** With the root clipping, check overflow by element rectangles, and prove the check with a probe before trusting a clean result.
**Tags:** layout, css, verification
**Promoted:** 

### 2026-11-23 · Two features had chosen the same `data-*` attribute
**Repo:** RF
**Trigger:** The new motion layer reveals `[data-reveal]`, but the tools already used `data-reveal` to mean "ships `hidden`, a script shows it", and that script unhides every match under a root that can be the whole document. It would have unhidden elements hidden for other reasons.
**Learning:** A `data-*` attribute read with `querySelectorAll` across the document is a global name, as much as a CSS class is. The older one was renamed so each name means one thing.
**Rule:** Grep for a `data-*` name before giving it a new meaning.
**Tags:** css, motion
**Promoted:** 

### 2026-11-24 · `inputmode="numeric"` on a duration field hides the colon on iOS
**Repo:** RF
**Trigger:** On iOS the finish-time field (placeholder `3:24:18`, hint "HH:MM:SS") opened the digit keypad, which has no `:` key, so users could not type the format the form asked for. Five more `H:MM:SS` fields carried the same attribute.
**Learning:** `inputmode="numeric"` means digits only, and iOS takes it literally; no value offers digits plus a colon. `type="time"` is a time of day, capped at 23:59:59 and shown as an AM/PM wheel.
**Rule:** A field that takes text with separators (`H:MM:SS`) carries no `inputmode`; keep `numeric` for digit-only fields.
**Tags:** a11y, layout
**Promoted:** 

### 2026-11-24 · A canvas "measurement" leaked its font into the next draw
**Repo:** RF
**Trigger:** A renderer measured cap height by setting `ctx.font` to a 100 px probe without restoring it. A cache hid it except on each font's first draw, including the redraw after web fonts load, which drew text 4–5× too large. Tests passed; a screenshot showed it.
**Learning:** A 2D context is one shared mutable object. A helper that "only measures" but sets `font`, `filter` or a transform leaks into whatever draws next, and only when its cache misses.
**Rule:** A canvas helper that changes context state restores it before returning, or works inside `save()`/`restore()`.
**Tags:** layout, verification
**Promoted:** 

### 2026-11-25 · An unlayered third-party stylesheet beat every rule in `@layer components`
**Repo:** RF
**Trigger:** A Leaflet map kept its light grey `#ddd` background in dark mode. The override (specificity 0,2,0) sat in `@layer components`; Leaflet's `.leaflet-container` (0,1,0) is unlayered, and unlayered rules beat layered ones whatever their specificity.
**Learning:** Cascade layers rank before specificity. Anything that must beat a library's unlayered CSS cannot live in a layer; the project's own classes never met this because all of them are layered.
**Rule:** Put overrides of third-party CSS in an unlayered `<style is:global>` next to the component that loads it.
**Tags:** css, layout
**Promoted:** 

### 2026-11-27 · Most of a 10-second LCP was bytes the page never showed
**Repo:** PS
**Trigger:** Throttled-phone Lighthouse: LCP 9.3–10.1 s, 90% render delay. A 1.1 MB icon font (284 icons used) and 179 KB of analytics shared the connection; a 203 KB portrait showed at 64–180 px. Fixed: LCP 2.6–3.3 s, performance 44–57 → 77–83.
**Learning:** Subsetting the icon font to the icons used (75 KB), loading analytics after `load` and serving an 11 KB image did more than any code change. A test fails until the subset is regenerated.
**Rule:** Subset icon fonts to the icons the source and database name, guard the subset with a test, and size images to their largest display.
**Tags:** performance, css
**Promoted:** 

### 2026-11-27 · Async slots and a late font shifted the home page (CLS 0.46)
**Repo:** PS
**Trigger:** Home page CLS 0.46: a strip grew as five requests landed, and the name rewrapped when the serif font arrived. /books scored 0.13 because a film pushed the shelf down. Local preview read 0.15, partly because a feed is missing under `vite preview`.
**Learning:** Every async slot needs its final height before its data arrives, and a font swap can rewrap a headline. Fixed slots, a screen-tall loader and `display=optional` took /books to 0.02.
**Rule:** Reserve each async slot's final size, use `font-display: optional` for text fonts, and measure CLS on production, not local preview.
**Tags:** layout, performance, css
**Promoted:** 

### 2026-11-29 · Status colours failed as text in one theme each
**Repo:** RB
**Trigger:** The accessibility audit found claim-verdict labels below 4.5:1: "false" at 2.84:1 in the dark theme and "mixed" at 3.41:1 in the light theme. New text-safe tokens brought every verdict to 5.1:1 or more.
**Learning:** A status colour chosen for fills, or checked in one theme, is not a text colour. Separate text-safe tokens per theme fixed it.
**Rule:** Give every status colour a text-safe token per theme and measure each against its own background.
**Tags:** a11y, css
**Promoted:** 

### 2026-11-29 · axe never scores text inside SVG charts marked role="img"
**Repo:** RB
**Trigger:** axe-core reported 0 violations on 13 pages in both themes at 1200 and 375 px, but text inside chart SVGs with `role="img"` is hidden from the accessibility tree and never scored. Its fill colours were checked with the project's own contrast script.
**Learning:** A clean axe run says nothing about text it cannot see. Chart labels inside `role="img"` need a separate contrast check.
**Rule:** Contrast-check SVG chart text separately, because axe skips everything inside `role="img"`.
**Tags:** a11y, verification
**Promoted:** 

### 2026-11-29 · A pre-launch audit found four markup faults a validator knows
**Repo:** RB
**Trigger:** Auditing 13 pages in both themes at 1200 and 360 px found repeated `<Cite>` markers emitting duplicate ids, a theme toggle whose accessible name left out its visible text, scrolling tables keyboard users could not focus, and no skip link.
**Learning:** A component rendered many times per page must not emit a fixed id; visible text belongs in the accessible name; a scrollable region needs focus and a name.
**Rule:** Run axe on every page in both themes at phone and desktop width before launch, and fix every finding.
**Tags:** a11y
**Promoted:** 

### 2026-11-30 · Inlining CSS moved the layout until the fonts were preloaded
**Repo:** RB
**Trigger:** v1.0 tried inlining CSS and dropped it because the font swap moved the layout. v2.0 preloaded the self-hosted fonts and inlined CSS again: Lighthouse mobile performance 95, accessibility 100, CLS 0.02.
**Learning:** Inlined CSS paints text sooner in fallback fonts, so the later font swap shifts the layout. Preloading the first screen's fonts removes the shift and keeps the inlining gain.
**Rule:** Preload the fonts the first screen uses before inlining CSS, then re-measure CLS.
**Tags:** performance, css, layout
**Promoted:** 

### 2026-12-01 · A component's `display: flex` overrode the `hidden` attribute
**Repo:** RB
**Trigger:** The first-visit notice never hid visually: its `display: flex` rule overrode the `hidden` attribute, so the dismissed notice stayed on screen.
**Learning:** `hidden` is only a user-agent `display: none`; any author `display` rule beats it. Hidden states must be looked at, not assumed.
**Rule:** Give `[hidden]` a base rule that beats component `display` values, and check every hidden state on screen.
**Tags:** css, layout
**Promoted:** 

### 2026-12-02 · A theme toggle pins an override; it does not replace the system theme
**Repo:** GB
**Trigger:** Light-by-default ignored readers whose phones are in dark mode. The page now follows the system; the toggle stores only an override and forgets it when the reader switches back to what the system shows.
**Learning:** The system theme is the default, and a stored choice is an exception that should expire once it matches the system.
**Rule:** Follow `prefers-color-scheme`; store only overrides, and clear one that equals the system value.
**Tags:** css, a11y
**Promoted:** 

### 2026-12-02 · `light-dark()` tokens cannot be read as colours from JS
**Repo:** GB
**Trigger:** `getPropertyValue("--accent")` returned the raw `light-dark(…)` text. The map now resolves it through an element: set `probe.style.color = "var(--accent)"`, then read `getComputedStyle(probe).color`.
**Learning:** A custom property returns its declared text; only a computed property resolves `light-dark()` and `var()`.
**Rule:** Resolve CSS colour tokens for canvas or JS through a probe element's computed style.
**Tags:** css
**Promoted:** 

### 2026-12-02 · Wrapping a sticky element in a landmark breaks the stick
**Repo:** GB
**Trigger:** Wrapping sticky filters in a `<search>` landmark broke the stick. The `<search>` itself now carries the sticky class, and the inner `<form>` is `display: contents` (an unnamed form has no role to lose).
**Learning:** A sticky element is bounded by its parent; a new wrapper of the same size leaves it no room to stick.
**Rule:** Put the sticky class on the outermost new wrapper; use `display: contents` only on elements with no role.
**Tags:** css, a11y, layout
**Promoted:** 

### 2026-12-07 · Collapsed grids use minmax(0, 1fr), never 1fr
**Repo:** PV3
**Trigger:** (date approx.) Every collapsed grid is `minmax(0, 1fr)` so wide content (a skills table, a career dateline) scrolls in its own box instead of widening the page; `overflow-x: clip` is the safety net, and a phone test asserts the page never widens.
**Learning:** A `1fr` track has a min-content minimum, so one wide child widens the whole page at phone width. `minmax(0, 1fr)` lets it shrink and scroll.
**Rule:** Write grid tracks as `minmax(0, 1fr)`, give wide children their own scroll box, and test page width at phone size.
**Tags:** layout, css
**Promoted:** 

### 2026-12-07 · A zoomed-out phone reports the zoom through innerWidth
**Repo:** PV3
**Trigger:** (date approx.) The press sizes its full-screen canvas from `document.documentElement.clientWidth`, because a zoomed-out phone reports the zoom through `window.innerWidth`.
**Learning:** `innerWidth` follows the visual viewport on a zoomed phone; the layout viewport is `documentElement.clientWidth`.
**Rule:** Size full-viewport canvases and layout maths from `documentElement.clientWidth`, not `window.innerWidth`.
**Tags:** layout
**Promoted:** 

### 2026-12-07 · Keep the real page in the accessibility tree under a canvas copy
**Repo:** PV3
**Trigger:** (date approx.) While the press shows a canvas copy, the real page is `opacity: 0` and `pointer-events: none`, not hidden, so screen readers keep reading it and arriving focus lands the paper. Without WebGL, after 9 s or on context loss, the plain edition prints.
**Learning:** A WebGL layer over content must never replace the DOM. Keep text real, readable and focusable, and fall back on a lost context as well as on missing WebGL.
**Rule:** Hide a page under a canvas overlay with opacity, never display or visibility, and fall back when the context is lost.
**Tags:** a11y, motion, performance
**Promoted:** 

### 2026-12-09 · Hover panels must not move the layout
**Repo:** LH
**Trigger:** An `auto`-width hero column with `white-space: nowrap` text that changed on hover re-wrapped the headline on every hover, moving the call to action between mousedown and mouseup, so clicks were lost.
**Learning:** Content that changes on hover can reflow its own trigger. A click is two events, and the target must stay put between them.
**Rule:** Give hover-driven panels a fixed size and `contain: inline-size`.
**Tags:** layout, css
**Promoted:** 

### 2026-12-09 · SVG drawn as an image cannot load web fonts
**Repo:** LH
**Trigger:** The share card draws SVG into an image, then canvas, then PNG, and SVG-as-image cannot fetch web fonts. The woff2 files are imported with Vite `?url`, fetched once and inlined as base64 `@font-face` rules in the SVG's `<style>`.
**Learning:** SVG used as an image is cut off from external resources. Inlined same-origin fonts keep the canvas untainted, and variable fonts work with a weight range.
**Rule:** Inline fonts as base64 `@font-face` inside any SVG that will be drawn to a canvas.
**Tags:** css, layout
**Promoted:** 

### 2026-12-09 · A modal dialog makes toasts inert
**Repo:** LH
**Trigger:** A modal `<dialog>` made everything outside it inert, toasts included, and no `z-index` lifted them over the backdrop. The toast region is now a `popover="manual"` element in the top layer, moved into the topmost open modal.
**Learning:** Modal dialogs sit in the top layer and inert the rest of the page; only another top-layer element can appear above them.
**Rule:** Render toasts and live regions as popovers, and move them into the open modal.
**Tags:** a11y, css
**Promoted:** 

### 2026-12-09 · An `aria-label` that replaces visible text fails axe
**Repo:** LH
**Trigger:** axe's `label-content-name-mismatch` flagged buttons whose `aria-label` differed from their visible text ("Search and commands" on a button showing "Search ⌘K"). Multi-line SVG `<text>` also joined its lines without spaces.
**Learning:** The accessible name must contain the visible label, so voice users can say what they see.
**Rule:** Prefer visible text plus a visually hidden suffix over `aria-label`; end each SVG text line with a space.
**Tags:** a11y
**Promoted:** 

### 2026-12-09 · Contrast pairs pass while a palette still fails
**Repo:** LH
**Trigger:** Dark track colours passed WCAG contrast but sat above the categorical lightness band, and a light cyan fell below the chroma floor, once the dataviz palette validator was run. Retuned in OKLCH; the contrast script now checks text on wells too.
**Learning:** Pairwise contrast is necessary but not enough for categorical colours; telling them apart needs lightness and chroma bands too.
**Rule:** Run the palette validator on categorical colours as well as WCAG pairs, and retune in OKLCH.
**Tags:** a11y, css
**Promoted:** 

## Dates, time zones and languages (3)

### 2026-11-16 · Portal timestamps are IST midnight written in UTC
**Repo:** EW
**Trigger:** PARIVESH returns meeting dates such as `2026-11-01T18:30:00Z`, which is midnight IST on 2 November. Taking the date part gives the wrong day, so the adapter adds 5:30 before taking the date; digest dates use IST too.
**Learning:** A UTC timestamp from an Indian source is usually a local midnight. Slicing the date off it puts every event a day early.
**Rule:** Convert source timestamps to IST before taking the calendar date, and test with an 18:30Z value.
**Tags:** dates, data
**Promoted:** 

### 2026-11-16 · A comment deadline counts from publication, not from the date on the notice
**Repo:** EW
**Trigger:** Draft notifications are open for 60 days from the Gazette publication date, which can lag the issue date by up to 9 days. EW marks a deadline "estimated" when only the issue date is known, and a test pins the rule.
**Learning:** A deadline runs from when the public could see the document. Computing it from the printed issue date shortens it by days.
**Rule:** Compute deadlines from the publication date, and label them estimated when only the issue date is known.
**Tags:** dates, data
**Promoted:** 

### 2026-12-09 · A default start date in the past reads as "complete"
**Repo:** LH
**Trigger:** The plan's default start date was the creator's own, so new workspaces opened as "Plan complete". Fresh workspaces now start today and pin that date with their first progress row; existing ones keep the old default.
**Learning:** A date baked into shared data is a claim about when it will be used. Change such a default without moving existing users' day numbers.
**Rule:** Default start dates to the day of first use, and change defaults only for users with no progress.
**Tags:** dates, data
**Promoted:** 

## Storytelling, video and decks (13)

### 2026-11-07 · Measure PDF exports both ways against the destination
**Repo:** D01
**Trigger:** A 40-page deck as raster PDF (slides at 1.5x, 1920 px) was 6.7 MB; the vector export kept selectable text and live links but weighed about 39 MB, because halftone illustrations stay as drawn. A pitch PDF had to fit a 5 MB form limit.
**Learning:** Raster and vector PDFs trade size against selectable text, links and accessibility, and textured art swings the size about sixfold. Choose by where the file goes.
**Rule:** Before exporting a deck to PDF, check the destination's size limit and whether readers need selectable text and links.
**Tags:** performance, a11y, storytelling
**Promoted:** 

### 2026-11-07 · Size a talk deck for the projector, move detail to notes
**Repo:** D01
**Trigger:** The 3-hour workshop deck was redone the day it was built: type resized for a projector (bullets 36-42 px, leads 44 px), far less text per slide, the detail moved into speaker notes, and prompt cards shortened while Copy still copies the full prompt.
**Learning:** A deck written to be read fails when projected. Slides carry phrases, notes carry the detail, and a copy button can carry the long version.
**Rule:** Set presentation type for the projector, keep slides to short phrases, and put the detail in speaker notes.
**Tags:** layout, storytelling, a11y
**Promoted:** 

### 2026-11-10 · Controls and directories buried the content
**Repo:** PS
**Trigger:** On a 900 px screen the first book cover started at 923 px, below the filters. The home page opened with a globe, a trailer and stats before any writing. The Writing Ledger was 16,388 px tall at 390 px, numbers first.
**Learning:** Five personal sites studied shared one pattern: one specific sentence, newest work visible without scrolling, curated samples instead of a full directory, and heavy features lower down.
**Rule:** Put the first content item above 700 px at every width, collapse filters behind one button, and lead with a few things to read.
**Tags:** storytelling, layout, scope
**Promoted:** 

### 2026-11-11 · SVG turbulence grain: black in exports, slow in video
**Repo:** PS
**Trigger:** An SVG `feTurbulence` noise filter saved as solid black in the share studio's PNG exports. In the Remotion page films, a full-frame turbulence filter looked the same as a noise tile and cost several times the render time.
**Learning:** Procedural SVG filters are expensive and badly supported by rasterisers. A pre-made PNG noise tile (moved every other frame in video) gives the same look everywhere.
**Rule:** Make grain from a PNG noise tile, never an SVG turbulence filter, in anything exported or rendered.
**Tags:** video, css, performance
**Promoted:** 

### 2026-11-29 · Build around the scenarios when the story is still moving
**Repo:** RB
**Trigger:** The first legislative package was defeated on 17 Apr, and a revised one arrived on 27 Nov, mid-build. The site was redesigned around "April vs November", with components that work for either version.
**Learning:** In a live policy story the subject can change during the build, and components bound to one version must be rebuilt.
**Rule:** Make components scenario-agnostic while the subject of a story is still changing.
**Tags:** storytelling, scope
**Promoted:** 

### 2026-11-29 · A fast track beats a big-bang launch when the news peg is days away
**Repo:** RB
**Trigger:** With the revised package arriving on 27 Nov, the project chose a fast-track release over a full launch (ADR-008).
**Learning:** A story's value decays with its news peg; a smaller release on time beats a complete one late.
**Rule:** When the peg is days away, ship the smallest true version first and extend it afterwards.
**Tags:** storytelling, scope
**Promoted:** 

### 2026-12-01 · Decorative 3D values in a data scene were replaced by the data
**Repo:** RB
**Trigger:** The v3.0 3D redesign shipped decorative confetti and hero-map heights not tied to the data. v3.1 removed the confetti, set the heights from real seat counts, and made every scene react to the item being read.
**Learning:** A picture that looks like data is read as data. Decorative values in a data scene are invented content, and motion that encodes nothing distracts from the motion that does.
**Rule:** Drive every height, count and position in a data scene from the data, and cut motion that encodes nothing.
**Tags:** storytelling, motion, data
**Promoted:** 

### 2026-12-07 · A rendered film freezes the numbers it shows
**Repo:** PV3
**Trigger:** (date approx.) The 60-second portfolio film takes every name and number from the site's snapshot and data model, but the numbers are baked in when it renders, so capture, score and render must all re-run when content moves.
**Learning:** One data path keeps film and site consistent only at render time. A video is a snapshot that goes stale silently.
**Rule:** Stamp each rendered video with its data-snapshot date, and re-render when the source data changes.
**Tags:** video, data
**Promoted:** 

### 2026-12-08 · Review one phone-width contact sheet, not full stills
**Repo:** RS
**Trigger:** An image costs ⌈w/28⌉×⌈h/28⌉ tokens: a 1080×1920 still is about 2.7k, a 360 px tile about 300. RS's sheet (frame 0 plus each beat at its settled frame) costs about 2.5k against 32k for 12 stills; it forced block text sizes up.
**Learning:** Downscaled tiles in one image are cheaper and double as the legibility test: if it reads at 360 px it reads on a phone. Sample each beat after its entrance settles, not mid-fade.
**Rule:** Review visual output as one contact sheet of phone-width tiles sampled at settled frames.
**Tags:** verification, video, layout, performance, ai
**Promoted:** 

### 2026-12-08 · Templated, mass-produced content gets demoted
**Repo:** RS
**Trigger:** YouTube's inauthentic-content policy (renamed July 2025, clarified July 2026) names templated, mass-produced videos as non-monetisable; Instagram demotes accounts that mostly repost. RS's 2,254-idea library therefore ships angles, not copy, and its validator warns on unsourced numbers.
**Learning:** A generator of many near-identical items risks platform penalties as well as invented content. Each output needs its own narrative and a real source; examples never ship as they are.
**Rule:** Treat generated ideas as angles: give each output its own narrative and source, and never ship a template's example copy.
**Tags:** storytelling, sources, video, ai
**Promoted:** 

### 2026-12-08 · One text-safe box for every vertical platform
**Repo:** RS
**Trigger:** Safe areas differ on a 1080×1920 frame: Shorts keeps top 288, bottom 672 and right 192 px clear; TikTok top 240, bottom 660, sides 120; Reels top 14%, bottom 35%. RS puts all text inside their intersection, x 120-960, y 288-1248.
**Learning:** Vertical video and status cards lose text under platform chrome. Text inside the intersection of every target's safe area lets one render serve all platforms.
**Rule:** Keep text inside the intersection of all target platforms' safe areas and draw that box on review frames.
**Tags:** layout, video
**Promoted:** 

### 2026-12-08 · Bundle once, render many
**Repo:** RS
**Trigger:** Remotion's docs call running `bundle()` for every video an anti-pattern. RS's CLI caches one bundle keyed by a hash of `src/`, `library/` and `public/`, and rebuilds only when those change.
**Learning:** Renders pay a large fixed bundling cost; caching the bundle by content hash makes batch renders and re-ships cheap without serving stale code.
**Rule:** Cache the Remotion bundle under a content hash of its inputs; never re-bundle per render.
**Tags:** video, performance, toolchain
**Promoted:** 

### 2026-12-10 · A schematic tile grid instead of a map of India
**Repo:** EW
**Trigger:** (date approx.) The state view draws equal tiles in rough position with no boundaries, because India's boundary depiction is legally sensitive and equal tiles stop large states from dominating; the page says it is "not a map".
**Learning:** India's borders are a legal question, not a styling one. Use a schematic grid, or licensed geometry following the official depiction as [RB] does; never hand-draw the outline.
**Rule:** Show Indian states as a labelled schematic grid or official-depiction geometry, never a hand-drawn outline.
**Tags:** data, storytelling
**Promoted:** 

## SEO, crawlers and URLs (9)

### 2026-11-07 · A published URL is an interface: keep the path
**Repo:** D01
**Trigger:** Renaming a workshop deck moved it to a new path with redirect pages, and the QA script had to learn redirects. The same day it went back to its original address so a site admin row and every shared link kept working; redirects were removed.
**Learning:** A public page's path is referenced from places the repo cannot see: database rows, shared links, deep-link ids. A rename can change the title without moving the address.
**Rule:** Rename a published page's title and content, never its path; if a move is unavoidable, update every referrer first.
**Tags:** seo, docs
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

### 2026-11-27 · Structured data went on the pages that could not earn a rich result
**Repo:** RF
**Trigger:** An SEO audit found JSON-LD on profiles, results, groups, FAQ and directory, and none on the 230 race catalog pages, the only page type eligible for a Google rich result in India (Events). FAQ rich results were withdrawn in May 2026. Markup followed build order.
**Learning:** Structured data is worth exactly what the search engine currently renders from it, and that list changes (FAQ, HowTo, Course and Practice problem went in 2025–26).
**Rule:** none yet; the entry says to check Google's supported-features list against the page types before choosing markup.
**Tags:** seo, data
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

### 2026-11-27 · Google needs nothing special for AI search, and FAQ rich results are gone
**Repo:** LCC · branch-only
**Trigger:** An SEO audit read Google's May 2026 guidance: AI Overviews and AI Mode use the normal index; server-rendered HTML, snippet-eligible pages and original content matter; llms.txt and AI-specific markup are ignored. FAQ rich results stopped on 7 May 2026 for every site.
**Learning:** Ranking in Google's AI features is ordinary SEO. llms.txt and Content Signals serve other assistants: cheap and harmless, but not for Google.
**Rule:** Build no FAQ or AI-specific markup for Google; ship server-rendered, snippet-eligible original content.
**Tags:** seo
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

### 2026-11-27 · A CSS-mask logo is invisible on white
**Repo:** LCC · branch-only
**Trigger:** The header logo is a white image used as a CSS mask, so structured data and anything shown on a white background needed the separate square logo.
**Learning:** An asset made for masking is not a logo for third parties.
**Rule:** Point structured data and share metadata at a logo that renders on white.
**Tags:** seo, design-handoff
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

### 2026-11-27 · Crawl every sitemap URL: thin pages and unbounded descriptions
**Repo:** PS
**Trigger:** Fetching every sitemap URL found ~12 fixed pages giving crawlers ~110 words, mostly navigation. One book's meta description ran 914 characters while races shipped 18–51 ("Finished 22 Kms"). ~190 icon spans without `aria-hidden` put ligature words like "arrow_right_alt" into indexed text.
**Learning:** An SPA's crawler fallback is a page of its own and needs its rows (now 950–2,100 words). Descriptions need one word-boundary clip at 160 characters that leads with concrete facts.
**Rule:** After SEO changes, crawl every sitemap URL and check each route's body word count, description length (≤160) and stray icon-ligature text.
**Tags:** seo, verification, a11y
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

### 2026-11-27 · Readable slugs without the redirect risk
**Repo:** PS
**Trigger:** In October, title slugs in detail URLs were judged "a small gain, a redirect risk". November added them for seven kinds, while 84 in-app link templates still used bare ids and RSS readers were keyed on the old URLs.
**Learning:** Let the leading id alone pick the row. 301 every other spelling, keeping the query. Keep feed GUIDs unchanged so readers don't re-show items. Non-ASCII titles keep the bare id.
**Rule:** When adding slugs, key on the id, 301 every other spelling to the canonical, and never change existing feed GUIDs.
**Tags:** seo
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

### 2026-11-27 · AI answer engines want clean text, not special markup
**Repo:** PS
**Trigger:** Research for the audit: Google dropped FAQ rich results (May–June 2026), says AI Overviews need no special markup, and does not use llms.txt. Cloudflare's zone-level Markdown for Agents would have converted the SPA's empty shell, not the page.
**Learning:** Serve your own Markdown of the crawler text (`.md` or `Accept: text/markdown`, same words, canonical `Link`, `Vary: Accept`) and keep entity JSON-LD. Put an MCP endpoint outside the `/api/` path robots.txt disallows.
**Rule:** Skip FAQ/HowTo markup and don't rely on llms.txt; give agents the same words as the HTML, served by your own code.
**Tags:** seo, ai, cloudflare
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

### 2026-12-08 · A link that adds a filter value is an endless crawl space
**Repo:** RF
**Trigger:** Closing `/api/` to bots did not drop traffic; nobody had checked which paths bots hit. Logs showed `/races?city=…` with up to six cities, 1,300 requests an hour, 21% failing at the CPU limit. 71 cities give 57,155 three-city and 971,635 four-city URLs, each rendered fresh.
**Learning:** A filter link that adds one value makes the URL space exponential, and crawlers never stop. A per-URL cache, `nofollow` and robots.txt do not stop non-compliant crawlers. Read request paths before choosing a defence.
**Rule:** A link may set a filter to one value; picking several belongs to a form, which crawlers do not submit.
**Tags:** seo, performance, cloudflare
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

### 2026-12-08 · A blank line inside a robots.txt group
**Repo:** RF
**Trigger:** A generated `robots.txt` put a blank line after `Allow: /` in all ten groups, before twelve `Disallow` lines. RFC 9309 reads it as meant; the 1994 convention ends a record at a blank line, leaving ten allow-everything groups. The test's parser skipped blank lines.
**Learning:** A file read by many independent parsers should be written for the strictest of them, and the test's parser should be that strict one, or it agrees with the bug.
**Rule:** none yet.
**Tags:** seo, verification
**Promoted:** claude-learnings `references/seo.md` (v0.2.0)

## Cloudflare Workers and Pages (16)

### 2026-11-06 · `wrangler deploy --env` is ignored after an Astro build
**Repo:** RF
**Trigger:** A dry run of `wrangler deploy --env preview` still bound the photo bucket to production. The Astro Cloudflare adapter writes a flattened `dist/server/wrangler.json` during the build, and the deploy reads that, not the root config's environments. Every preview upload would have reached production.
**Learning:** With the Astro adapter the Wrangler environment is chosen when the build runs (`CLOUDFLARE_ENV=preview astro build`); the deploy only ships what was built.
**Rule:** Select a Wrangler environment with `CLOUDFLARE_ENV` at build time, and read the bindings a `--dry-run` prints before trusting any new environment.
**Tags:** cloudflare, astro, verification
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-11 · A 404.html would switch off Pages' SPA fallback
**Repo:** PV3
**Trigger:** Pages serves `index.html` for any path only while no `404.html` exists. Adding one would break deep links to case studies added in the admin after the last build, so the app renders its own not-found page, marked noindex.
**Learning:** On Pages, the presence of `404.html` changes routing for every unknown path. A single-page app whose routes come from live data must render not-found itself.
**Rule:** For a Pages single-page app with data-driven routes, omit `404.html` and render a noindex not-found view in the app.
**Tags:** cloudflare, seo
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-19 · Wrangler reaches remote bindings by default
**Repo:** LCC
**Trigger:** In wrangler 4.149 `remoteBindings` defaults to true, so `"remote": true` on a top-level binding would point `wrangler dev`, `astro dev` and every `getPlatformProxy` test at a deployed database. Remote reads moved into a named env that only the export selects.
**Learning:** Dev tooling honours remote flags by default, so a top-level remote binding turns local development and tests into traffic against shared data.
**Rule:** Keep `remote: true` off top-level bindings; put remote reads in a named env that only the export uses.
**Tags:** cloudflare, d1, toolchain, privacy
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-19 · Named Wrangler envs inherit nothing, and `wrangler types` merges them all
**Repo:** LCC
**Trigger:** A named env with only two bindings made a third binding and every variable optional in the generated `Env`, and the typecheck failed. `--env=` with an empty name does not limit `wrangler types` to the top level.
**Learning:** Named envs copy no vars or bindings from the top level, yet generated types union every env.
**Rule:** Copy all vars and bindings into each named env, with a test that keeps them equal to the top level.
**Tags:** cloudflare, toolchain, dependencies
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-19 · Wrangler commands rewrite your config
**Repo:** LCC
**Trigger:** `wrangler r2 bucket create` offered to add a binding and rewrote the config file (tabs, a new binding).
**Learning:** Some Wrangler commands edit the config as a side effect, as `wrangler secret put` redeploys.
**Rule:** Run `git diff` after any Wrangler command that creates a resource.
**Tags:** cloudflare, toolchain
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-19 · Choose the build's data source explicitly, not from `CI`
**Repo:** LCC
**Trigger:** The content export picks its source database at build time. Workers Builds may set `CI`, so a `CI`-based fallback to local D1 would ship the build machine's empty or stale content. The source now comes from `npm_lifecycle_event`; an explicit `:prod`/`:preview` suffix beats `CI`.
**Learning:** Heuristics like `CI` are set by more systems than you expect, and a silent fallback ships empty content.
**Rule:** Select build-time data sources by an explicit script suffix that beats `CI`; never fall back silently to local data.
**Tags:** cloudflare, toolchain, data
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-27 · A page cache that works in development makes every edit look broken
**Repo:** RF
**Trigger:** After adding a signed-out edge cache, a page edit stayed invisible in the dev server through two restarts: `npm run dev` runs in workerd, which has a real Cache API, and had cached the page for ten minutes. A session-cookie request showed the edit.
**Learning:** A cache that is live in development looks like a stale build. An `x-edge-cache` response header made the cause visible in one request.
**Rule:** Caches that hold rendered pages are off under `import.meta.env.DEV`.
**Tags:** cloudflare, astro, toolchain
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-27 · A failed preview deploy means a non-production branch was built
**Repo:** LCC · branch-only
**Trigger:** In Workers Builds the build passed and `npx wrangler preview` failed asking for a `previews` block: a non-production branch had been built. Adding the block was rejected because the preview database is not disposable test data.
**Learning:** Preview deploys share whatever their bindings point at; enabling them is a data decision, not a config fix.
**Rule:** Turn off non-production branch builds rather than add a `previews` block when bindings reach real data.
**Tags:** cloudflare, privacy
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-27 · Cloudflare's Managed robots.txt overrode the repo's file
**Repo:** PS
**Trigger:** The live robots.txt began with Cloudflare's block: `ai-train=no` and `Disallow: /` for GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended and ~25 more, above a file that welcomed them. In October, AI Crawl Control had already returned 403 to the same bots.
**Learning:** A zone setting can prepend to a file the repo owns. This is the second Cloudflare bot setting in one repo to contradict robots.txt without any code change.
**Rule:** After any Cloudflare bot or crawler setting changes, `curl` the live robots.txt and confirm its first lines are the repo's own.
**Tags:** cloudflare, seo, verification
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-11-27 · The www host answered Cloudflare 522
**Repo:** PS
**Trigger:** The audit found the `www.` host returning 522. The DNS record existed but nothing served it, so every www link and typed address failed while the apex domain worked.
**Learning:** A proxied DNS record with no origin or Pages custom domain behind it is worse than having no record. Check both hostnames after any DNS change.
**Rule:** After DNS changes, `curl` both apex and `www`, and redirect `www` to the apex with a 301 that keeps path and query.
**Tags:** cloudflare, verification, seo
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-12-07 · Bot protection inside the Worker still pays for every bot request
**Repo:** RF
**Trigger:** Production logged 124.3k requests and 25.9k errors in a day, four distant cities at 13–22k each against Mumbai's 2k. The ask was "put the API behind Turnstile", but verifying a token in the route still runs the Worker per bot hit, and tokens are single-use.
**Learning:** Bot protection that counts belongs at the edge (a WAF challenge); code can only refuse cheaply. An edge challenge breaks the page's own `fetch()` calls unless they earn clearance first through a pre-clearance widget.
**Rule:** none yet.
**Tags:** cloudflare, security, performance
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-12-07 · Edge bot rules: order, scope and what they miss
**Repo:** PS
**Trigger:** After a sibling site took ~125k requests a day (none seen here), planning found: a WAF Managed Challenge breaks plain `fetch()` until a Turnstile pre-clearance client is live; a site-wide rate limit 429s real page loads; Bot Fight Mode cannot exempt a CI read.
**Learning:** Zone rules and pre-clearance don't cover `*.pages.dev` previews, so the in-app same-origin guard (`Sec-Fetch-Site`, then `Origin`) still matters. It can be forged, and refused requests still count toward the Pages quota.
**Rule:** Ship the pre-clearance client before the challenge rule, scope challenges and rate limits to API paths, and keep an app-level guard for previews.
**Tags:** cloudflare, security
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-12-07 · Pages `[env.production.vars]` replaces `[vars]`, it does not extend it
**Repo:** PS
**Trigger:** An `[env.production.vars]` block holding only the Turnstile build key would have dropped the Supabase variables from production builds: in Pages, environment `vars` are not inherited from the top level. The key went into `[vars]` and was checked in the live bundle.
**Learning:** Public keys are baked into the bundle at build time, so a missing variable fails silently in production. An environment block must repeat every variable.
**Rule:** Keep build variables in one `[vars]` block or repeat all of them per environment, then grep the deployed bundle for the value.
**Tags:** cloudflare, toolchain
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-12-08 · Cloudflare and the trailing slash
**Repo:** LH, LCC (branch-only)
**Trigger:** LCC's SEO audit: Workers Static Assets answers a missing trailing slash with a 307. `_redirects` runs before `html_handling`, so a `/page /page/ 301` line per page makes it permanent. LH's Astro `build.format: 'file'` emits `w3.html`, served at `/w3` with no redirect.
**Learning:** Cloudflare's default slash handling gives temporary redirects. Choose the URL shape at build time, or make the redirect permanent explicitly and check it with `wrangler dev`.
**Rule:** Decide the trailing-slash policy deliberately; request one URL with and without the slash and read the status code.
**Tags:** cloudflare, astro, seo
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-12-08 · `wrangler deploy` rebuilds a static Astro site in server mode unless configured
**Repo:** EW
**Trigger:** (date approx.) Without a wrangler config, `wrangler deploy` autoconfigures Astro: it adds the Cloudflare adapter and rebuilds in server mode. EW added a minimal `wrangler.jsonc` whose assets point at `dist/`, so the static build deploys as built.
**Learning:** Wrangler's framework detection changes how a static Astro site is built. An explicit assets config keeps it static.
**Rule:** Commit a minimal wrangler config with an assets directory before deploying a static Astro site with `wrangler deploy`.
**Tags:** cloudflare, astro, toolchain
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

### 2026-12-16 · Unknown URLs got the 404 page only after `not_found_handling` was set
**Repo:** EW
**Trigger:** Unknown URLs did not show the site's 404 page until the Workers assets config set `not_found_handling: "404-page"` (commit "Serve the 404 page for unknown URLs").
**Learning:** What a static Cloudflare deploy does with an unknown path is configuration, not a property of the build; the default does not serve your 404 page.
**Rule:** Set not-found handling explicitly in the Cloudflare config, and request a made-up URL after every deploy.
**Tags:** cloudflare, verification
**Promoted:** claude-learnings `references/stack-cloudflare.md` (v0.2.0)

## Supabase, Postgres and PostgREST (9)

### 2026-11-11 · Supabase Storage originals are heavy and uncached
**Repo:** PV3
**Trigger:** The Storage render endpoint turned a 78 KB original into a 33 KB JPEG, or 17 KB WebP, at 640 px; object responses carry `Cache-Control: private, no-cache`. Every image now requests its drawn width through a `srcset`.
**Learning:** Serving Storage originals wastes bytes and egress. The transformation endpoint returns images sized and encoded for the slot.
**Rule:** Request Supabase Storage images through the render endpoint at their drawn width, with a srcset, never the original.
**Tags:** supabase, performance
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

### 2026-11-11 · The PostgREST schema root is closed to the publishable key
**Repo:** PV3
**Trigger:** The API's OpenAPI root returned 401 for the publishable key, so recon inferred the schema from returned rows; the anonymous role sees only visible rows (26).
**Learning:** With a publishable key the API catalogue is unreadable; rows the role can see are the only schema evidence, and hidden rows are invisible.
**Rule:** Document a Supabase schema from migrations or a privileged read, not from what the anonymous key returns.
**Tags:** supabase, database
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

### 2026-11-21 · A column-level select grant broke every `select=*` on the table
**Repo:** RF
**Trigger:** To hide a new token column, a migration replaced a table's select grant with a column list. Ten integration tests then failed with 403/42501: PostgREST's `select=*` and `Prefer: return=representation` request every column, and one ungranted column refuses the whole request.
**Learning:** On a table PostgREST serves, a column-level grant turns "hide one column" into "break every wildcard read". A secret belongs in its own table with RLS on and no policies.
**Rule:** Never hide a column with a column-level select grant; put the value in its own zero-policy table.
**Tags:** supabase, database, security
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

### 2026-11-21 · Supabase CLI 3 changed a config key and the default push target
**Repo:** RF
**Trigger:** CLI 3.2 rejected `[inbucket]` (now `[local_smtp]`) while the machine's other install, CLI 2.106, rejected `[local_smtp]`. With CLI 3.3, `db push --dry-run` targeted the local stack (127.0.0.1:54322) and failed: CLI 3 pushes locally unless given `--remote`. Setup docs still said 2.x.
**Learning:** The config file decides the CLI major, not the docs. `--remote=<ref>` reaches another project, such as a test project, without relinking or its database password.
**Rule:** Run `npx -y supabase@3.3.0 db push --remote[=<ref>] --dry-run` before every push, and read the target line it prints.
**Tags:** supabase, toolchain, dependencies
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

### 2026-11-24 · A migration tested as superuser cannot see a permission bug
**Repo:** RF
**Trigger:** A migration passed on scratch Postgres 16 as owner and shipped. Its new trigger ran as the caller, while the same migration revoked execute on the trigger's helper from `public`: every insert by `authenticated` or `service_role` failed. A seed script caught it that day.
**Learning:** A revoke and a trigger in one migration must be tested together, by a non-owner role; a superuser skips execute checks. The table's other trigger was already `security definer`.
**Rule:** Check a migration's triggers and RPCs as `authenticated` (`set local role authenticated` plus `request.jwt.claims`), not only as the owner.
**Tags:** supabase, database, security, verification
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

### 2026-11-25 · `= any ((select …))` compares with each row, not the array
**Repo:** RF
**Trigger:** A migration failed with "operator does not exist: text = text[]" at `btrim(x) = any ((select arr from cte))`, `arr` being a `text[]` in a one-row CTE: Postgres reads `any (subquery)` as any row. One transaction, so nothing was half-applied.
**Learning:** `any (subquery)` iterates rows. To test against an array held in a CTE, put the comparison inside the subquery: `(select x = any (c.arr) from cte c)`.
**Rule:** none yet.
**Tags:** database, supabase
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

### 2026-12-04 · A free-tier database with no dump of your own is one click from loss
**Repo:** RF
**Trigger:** A free-tier managed database project was deleted (date approx.). The plan offers no downloadable backup and no audit log, and nothing had taken a dump, so the data could not be restored. Migrations and seeds in git rebuilt only the schema.
**Learning:** On a free tier the backup is yours to take; deletion gives no warning and leaves no audit trail. Migrations in git rebuild the schema the same day, never the users' data.
**Rule:** Schedule a `pg_dump` kept outside the platform, and keep a single Owner on the organisation.
**Tags:** supabase, database, security
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

### 2026-12-04 · Supabase's default auth emails link to a route that rejected them
**Repo:** RF
**Trigger:** Rebuilding showed that free-tier projects refuse custom email templates without custom SMTP, and Supabase's default templates link to `/auth/confirm` with `?code=`, which that route rejected. It now forwards such links to `/auth/callback`.
**Learning:** Without custom SMTP you get the default templates, so every auth route must accept the links those templates generate, not only the ones a custom template would.
**Rule:** none yet.
**Tags:** supabase, auth
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

### 2026-12-16 · A swallowed 3 s timeout became "nothing in the archive"
**Repo:** PS
**Trigger:** 16 of 274 answers had no sources; 16 of the 17 sourceless ones took 3.33–4.23 s to retrieve, none 0.2–3.3 s. Supabase gives the anon role a 3 s `statement_timeout`, and `.catch(() => [])` turned each timeout into a refusal.
**Learning:** A gap in a latency distribution points at a timeout. The vector half had no index-usable `ORDER BY … LIMIT`, so it scanned every row and passed 3 s when cold (0.4–0.75 s warm).
**Rule:** Never map a failed query to an empty result; retry once with a role without the 3 s cap, and log what still fails.
**Tags:** supabase, database, ai, verification
**Promoted:** claude-learnings `references/stack-supabase.md` (v0.2.0)

## Cloudflare D1 (3)

### 2026-11-19 · Seed files must be safe to rerun as a sequence
**Repo:** LCC
**Trigger:** One seed adds a video block whenever a condition page lacks it; after a later seed moved the block, rerunning the series put it back. Recorded on 3 Nov (a test now runs the pair twice) and again on 19 Nov.
**Learning:** A guarded seed can be idempotent alone and still undo its successors when the whole series is replayed.
**Rule:** Test update files as a sequence run twice; on a remote database that has the earlier files, apply only the new one.
**Tags:** d1, database, verification
**Promoted:** 

### 2026-11-19 · Editing JSON arrays inside SQLite
**Repo:** LCC
**Trigger:** `json_insert('$[#]')` only appends. Prepending needed `json('[' || new || ',' || substr(trim(col), 2))`; inserting mid-array needed a rebuild from `json_each` with keys doubled and `json_group_array(json(v) ORDER BY k)`. Local workerd and remote D1 both accept it.
**Learning:** SQLite's JSON functions append but do not insert; position-sensitive edits rebuild the array, guarded on a phrase of the new text so reruns skip.
**Rule:** Guard every JSON-array edit on the content it adds, and check the result after the first run.
**Tags:** d1, database
**Promoted:** 

### 2026-11-19 · The local D1 file is keyed by `database_id`
**Repo:** LCC
**Trigger:** Pointing the default config at another database's id left local state with an empty D1 ("no such table" on a local build). The old local data stayed in the previous id's file.
**Learning:** Changing a binding's `database_id` silently switches local development to a fresh, empty database.
**Rule:** After changing a `database_id`, rerun local migrations and seeds before building.
**Tags:** d1, cloudflare
**Promoted:** 

## Astro (7)

### 2026-11-07 · Prettier reflows a `<textarea>` once it moves inside an expression
**Repo:** RF
**Trigger:** Wrapping a form's optional fields in `{!fieldsOnly && (<>…</>)}` made Prettier format the markup as JSX and move `{value}` onto its own indented line inside `<Textarea>`. Every edit page would have opened the stored text with twelve leading spaces. `astro check` and unit tests passed.
**Learning:** The same Astro markup is whitespace-sensitive at the template's top level and not inside an expression, so moving it into a conditional silently changes Prettier's rules.
**Rule:** When a `<textarea>` or `<pre>` moves inside an expression, pin it with `{/* prettier-ignore */}` and re-read it after formatting.
**Tags:** astro, toolchain
**Promoted:** 

### 2026-11-20 · `astro check` passed an undeclared variable, and eight actions returned 500
**Repo:** RF
**Trigger:** Two group pages redirected to `` `${here}?…` `` after successful actions, and `here` was never declared. Eight actions ran, then threw a ReferenceError on the redirect. `astro check` reported 0 errors; declaring it drew "declared but never read", so template uses were never resolved.
**Learning:** A clean `astro check` does not prove a frontmatter identifier used in the template exists. The redirect after a successful signed-in mutation is a path no unit or accessibility test reaches.
**Rule:** none yet; the repo now redirects to `Astro.url.pathname` directly.
**Tags:** astro, verification, toolchain
**Promoted:** 

### 2026-11-24 · A component's script exists only on pages that render that component
**Repo:** RF
**Trigger:** The share sheet's close button carried `data-modal-close`, handled in `Modal.astro`'s `<script>`. Layouts render the share dialog without `<Modal>`, so Astro bundled the handler on only two pages; elsewhere close and backdrop taps did nothing. Users reported it; type, unit and HTML accessibility checks passed.
**Learning:** A delegated `data-*` handler looks global but is only as global as the script that reads it. Shared behaviour belongs in a module each component imports; Astro evaluates it once.
**Rule:** A component that depends on a delegated handler imports the module that defines it, never relying on another component being on the page.
**Tags:** astro, a11y, verification
**Promoted:** 

### 2026-11-27 · Vitest starts Astro's dev hooks
**Repo:** LCC · branch-only
**Trigger:** `getViteConfig` starts the Astro dev hooks, so `npx vitest` without `CI=1` ran the content export and tried to reach the remote preview D1.
**Learning:** Tests built on Astro's Vite config run its integration hooks too, including ones that reach remote data.
**Rule:** Run local tests and builds with `CI=1`, and unset site URL overrides, when integrations can reach remote data.
**Tags:** astro, verification, d1
**Promoted:** 

### 2026-12-08 · Ship shared content once, not per page
**Repo:** LH
**Trigger:** Passing the roadmap to an island as props would serialise it into each of 108 pages. A small Vite plugin exposes the validated YAML as one cached virtual module, and a bad YAML still fails the build.
**Learning:** Island props are inlined into every page; data shared across pages belongs in one module.
**Rule:** Load shared island data through a validated virtual module, not through props.
**Tags:** astro, performance
**Promoted:** 

### 2026-12-08 · Pre-rendered pages need a fixed clock until hydration
**Repo:** LH
**Trigger:** Pages are pre-rendered, so "today" in the HTML is the build date, and React reported a hydration mismatch whenever the day had changed since the build. The island now starts from a `builtAt` prop and switches to the real clock after mount.
**Learning:** Build time is a clock too; the first client render must reproduce the build's "now".
**Rule:** Pass the build timestamp into islands, and read the real clock only after mount.
**Tags:** astro, dates
**Promoted:** 

### 2026-12-10 · Astro scoped styles miss markup built by client script
**Repo:** EW
**Trigger:** (date approx.) The map's state panels are rendered in the browser and carry no scoped-style attribute, so their styles had to be global, with every selector prefixed `.sp`.
**Learning:** Astro's scoped CSS reaches only elements Astro rendered. HTML built by client script needs global, prefixed styles.
**Rule:** Style client-rendered markup with global, prefixed selectors, and check its computed style in the browser.
**Tags:** astro, css
**Promoted:** 

## Dependencies, toolchain and dev servers (4)

### 2026-11-06 · npm 11 on Windows dropped lockfile entries Cloudflare's npm 10 needs, three times
**Repo:** RF
**Trigger:** Workers Builds failed `npm ci` three times in 14 days (6 and 20 November). Version bumps via `npm install --package-lock-only` dropped `@emnapi/*`; installing `fabric` dropped two `@csstools/*` peers of an optional dependency. npm 11's own `ci --dry-run` passed; npm 10.9.2's reproduced the error.
**Learning:** A lockfile regenerated on another OS or npm major silently drops optional and peer entries, invisibly on the machine that wrote it. Only the build's own npm version is a valid check.
**Rule:** Check every lockfile change (bump, install, upgrade) with `npx npm@10.9.2 ci --dry-run` in a scratch copy; bumps hand-edit only the version fields.
**Tags:** dependencies, toolchain, cloudflare
**Promoted:** 

### 2026-11-19 · Never run a formatter the repo does not configure
**Repo:** LCC
**Trigger:** `npx prettier --write` in a repo with no Prettier config applied the defaults (double quotes, 80 columns) and rewrote whole files: 7,000 changed lines in one test file.
**Learning:** A formatter with no config formats to its own defaults, not to the repo's style.
**Rule:** Run a formatter only if the repo configures it; otherwise edit in the existing style and rely on the lint script.
**Tags:** toolchain, agent-env
**Promoted:** 

### 2026-11-23 · Workers types hijacked the DOM's `append`, again
**Repo:** RF
**Trigger:** `host.append(span)` in a client motion script failed `astro check` ("not assignable to … string | Response | ReadableStream"): `worker-configuration.d.ts` declares HTMLRewriter's global `Element`, which merges into every DOM element. RF first hit this merge on 15 October, and again on 24 November (`document.body.append`).
**Learning:** When client code shares the Worker's generated types, DOM code is checked against Workers globals too. `appendChild` (a `Node` method) and `HTMLElement` annotations escape the merge.
**Rule:** In browser scripts, annotate with `HTMLElement` rather than `Element`, and use `appendChild` rather than `append`.
**Tags:** cloudflare, toolchain, astro
**Promoted:** 

### 2026-12-08 · `import.meta.env` is undefined under `node --test`
**Repo:** LH
**Trigger:** Store helpers read `import.meta.env`, which is undefined under Node's test runner; reading it with a fallback to `{}` let them be unit-tested.
**Learning:** Vite injects `import.meta.env`; plain Node does not.
**Rule:** Read `import.meta.env` with a fallback in modules unit-tested outside Vite.
**Tags:** toolchain, verification
**Promoted:** 

## Privacy and security (8)

### 2026-11-06 · A platform's terms changed under a paused integration
**Repo:** RF
**Trigger:** An audit re-read a third-party platform's current API terms, which had changed since the integration was designed. Of 30 compliance checklist rows, 4 conflicted with the new terms and 8 were missing.
**Learning:** An integration with someone else's platform has two specs, the API and the terms, and only the API breaks loudly when it changes. No code or test can notice a terms change.
**Rule:** Before re-enabling a paused third-party integration, re-read its current terms and update the compliance checklist.
**Tags:** privacy, sources, scope
**Promoted:** 

### 2026-11-06 · A kill switch that fakes "unconfigured" also kills the clean-up paths
**Repo:** RF
**Trigger:** Pausing an integration made its config helper report "unconfigured" everywhere. Disconnect revoked access on the platform's side only when configured, so for three weeks disconnecting deleted local tokens without revoking them. The audit row had been ticked from reading the code, not tracing the flag.
**Learning:** A kill switch built as "pretend we are unconfigured" also disables revocation and deletion, which need credentials precisely while the feature is off. A checklist row needs the config state the code runs under.
**Rule:** When pausing an integration, list the paths that must keep working (revocation, deletion) and give them their own access to credentials.
**Tags:** privacy, security, verification
**Promoted:** 

### 2026-11-08 · A privacy sentence that depends on a billing setting
**Repo:** RF · branch-only
**Trigger:** Writing a privacy page for an AI upload feature: whether the model provider may train on uploads depends on the API key's billing tier, and one environment variable can hold either kind of key. Nothing in the code shows which.
**Learning:** A public promise can rest on account configuration that no test, type or diff review can see. The code was correct with either key; the privacy page was not.
**Rule:** When a privacy or terms sentence depends on a setting outside the repo, document that setting where the secret is documented.
**Tags:** privacy, ai
**Promoted:** 

### 2026-11-15 · Exported GPS starts at the front door
**Repo:** PS
**Trigger:** Strava's export files carry raw GPS without the account's privacy zones, so a route begins at home. The export may also omit which activities are private, and the import then publishes everything until each one is hidden by hand (date approx.).
**Learning:** Privacy settings applied in an app's interface often don't travel with exports. Raw tracks went to an owner-only table; public routes are trimmed 400 m around start and finish, and thinned streams carry no positions.
**Rule:** Treat raw location from any export as private, publish only routes trimmed at both ends, and default unknown visibility to hidden.
**Tags:** privacy, data
**Promoted:** 

### 2026-11-16 · Government minutes name private individuals; publish organisations only
**Repo:** EW
**Trigger:** India's open-data licence excludes personal information, and committee minutes routinely name individual representatives. The extraction prompt forbids individuals' names, phones and emails, and the data licence states the exclusion.
**Learning:** Public government documents still carry personal data. Republish organisations, projects and decisions, not people, and keep a takedown channel.
**Rule:** Strip individuals' names and contacts at extraction, and state the exclusion in the data licence.
**Tags:** privacy, data
**Promoted:** 

### 2026-11-19 · Local dev may read shared data but must write locally
**Repo:** LCC
**Trigger:** Running `wrangler dev` against the preview database would store personal rows encrypted with the local key, which preview Workers cannot decrypt, and the dev sign-in stand-in would skip Cloudflare Access on shared data.
**Learning:** Encryption keys and dev-only auth shortcuts belong to one environment; mixing local code with shared data breaks both.
**Rule:** Let local dev read shared content but write only locally; `wrangler dev --env <name>` reads `.dev.vars.<name>`.
**Tags:** privacy, security, cloudflare, d1
**Promoted:** 

### 2026-12-14 · A lasting reward collided with a promise to delete within a year
**Repo:** RF
**Trigger:** A research survey's consent notice was written first: answers deleted within 12 months. The reward then chosen for finishing it lasts for life, so the respondent's email must outlive those 12 months. The clash surfaced while wording the rewards, not in a review.
**Learning:** Each purpose needs its own retention period. A promise made to a person (a reward, an interview) keeps their contact details as long as the promise lasts, whatever the research data's limit.
**Rule:** When a feature adds a purpose for personal data, reread the notice's "how long" line against it in the same change.
**Tags:** privacy
**Promoted:** 

### 2026-12-16 · Analytics now waits for consent, but the design doc still says "no trackers"
**Repo:** RB
**Trigger:** (date approx.) Google Tag Manager analytics now loads only after Accept in a Consent Mode v2 banner; Reject keeps consent denied and clears `_ga` cookies; a footer link reopens the choice. The technical design still promises "no cookies, no trackers".
**Learning:** Consent was settled in code and on the privacy page, but a design document kept the older promise. A privacy claim must change everywhere the behaviour changes.
**Rule:** Load analytics only after explicit consent, and update every document that describes tracking in the same commit.
**Tags:** privacy, docs
**Promoted:** 

## AI features (12)

### 2026-11-21 · Gemini's free tier and default thinking broke the first live AI calls
**Repo:** RF
**Trigger:** First live calls failed as "busy": the flash model took 16–17 s with default thinking (3 s at `thinkingLevel: "low"`), breaching a 25 s timeout; then came intermittent 503s, then 429 at the free tier's 20 requests a day. Strict `.max()` lengths rejected valid replies.
**Learning:** An AI feature's failure modes are latency, overload and quota, and none show in a unit test with a stubbed `fetch`. Parse model output leniently on length and strictly on shape.
**Rule:** Before AI features ship, move the key's project to a paid tier or enough quota, and exercise every AI path against the real API.
**Tags:** ai, verification
**Promoted:** 

### 2026-12-10 · Fill failed model summaries with another model, then check every name
**Repo:** PS
**Trigger:** Changelog summaries fail when Gemini returns 503, and the Workers AI rungs cannot run under Node. The upkeep skill exports each missing prompt, has a Haiku subagent answer it, and imports the answers with the script's own hash (date approx.).
**Learning:** A batch job's model ladder needs an offline path, and model-written summaries invent. Every name, place and feature an answer mentions must appear in its source entries, and a sentence that invents one is rewritten.
**Rule:** When a generation step fails, export its prompts for another model, check each proper noun against the source, and import through the script.
**Tags:** ai, docs, verification
**Promoted:** 

### 2026-12-10 · Chunk documents by agenda item, and test that trimming drops no proposal
**Repo:** EW
**Trigger:** (date approx.) Comments and regression tests record three chunker traps: table rows like "2.6 MTPA" read as agenda items, every numbered sub-section becoming its own chunk, and trimming 200-page items dropping whole wildlife-board proposals.
**Learning:** Chunk documents for AI extraction by their own unit, so a project and its outcome stay together. Any trimming of long items needs a test that nothing whole is lost.
**Rule:** Split documents by their natural unit, and test that every proposal id lands in exactly one chunk.
**Tags:** ai, data, verification
**Promoted:** 

### 2026-12-10 · OCR page by page: minutes mix text tables and scanned pages
**Repo:** EW
**Trigger:** (date approx.) PARIVESH minutes often start with a text summary table followed by scanned detailed minutes. Prep OCRs blank pages one by one, keeps going past damaged pages, and flags a document when over 20% stays unreadable.
**Learning:** A PDF can be part text, part scan, so a per-document "has text" check misses most of it. Detect scans per page and record what OCR could not read.
**Rule:** Detect and OCR blank pages individually, and flag documents whose unreadable share passes a threshold.
**Tags:** ai, data
**Promoted:** 

### 2026-12-16 · Follow-up handling dragged old topics into retrieval
**Repo:** PS
**Trigger:** The chat searched any question under 80 characters together with the previous question. A question about the latest micro-post was searched with an unrelated hiking question and returned nine changelog entries. An "October" question was searched with "September" and returned decks.
**Learning:** Prepending history to every short query lets the old topic dominate keyword search. Carry it only when the question points back ("this", "it", "more") or is one or two words; never with a quoted title.
**Rule:** Add conversation history to a retrieval query only when the new question refers back to it.
**Tags:** ai
**Promoted:** 

### 2026-12-16 · The site's own changelog crowded out essays
**Repo:** PS
**Trigger:** For "latest blog post", the top eight unscoped results were changelog entries; all 162 of them use "blog post", "latest" and "page" constantly. "Write/wrote" named no content type, "micro-post" with a hyphen matched nothing, and naming `blog` never reached 43 essays stored as another type.
**Learning:** Site meta-content matches content questions by vocabulary. A type map needs verbs, spelling variants and every store holding that kind. After the fixes, changelog sources fell from 22 to 1 across 17 replayed questions.
**Rule:** Sink changelog and site-meta chunks unless the question is about the site, and map verbs and spelling variants to every store of a kind.
**Tags:** ai
**Promoted:** 

### 2026-12-16 · List and "latest" questions need a roster, not search
**Repo:** PS
**Trigger:** "What did the owner write in September 2026?" got "no blog posts for September"; there were ten. Books, treks and races had a roster, essays none. Readers also kept pasting answer titles back, which works only if search refinds them.
**Learning:** Similarity search cannot answer list, newest or date-range questions. A roster in the prompt (137 essays; "None" for an empty period) and pinning known items by key fixed them. Source cards gained an Ask button.
**Rule:** Answer list, latest and period questions from a structured roster in the prompt, and pin a named or clicked item by key.
**Tags:** ai, data
**Promoted:** 

### 2026-12-16 · A similarity floor of 0.35 dropped nothing
**Repo:** PS
**Trigger:** bge-m3 scored off-archive questions high: "capital of France" topped at 0.415, a cake recipe at 0.456 and a Java hello world at 0.523. Real archive questions topped at 0.564–0.766, and the configured floor of 0.35 removed nothing.
**Learning:** Embedding scores are model-specific and compressed, so measure the floor. 0.45 cut off-topic questions without touching a real question's 30th candidate, but 0.45–0.52 still overlaps, so a floor alone can't separate them.
**Rule:** For each embedding model, set the similarity floor from the measured top scores of off-topic probes and the 30th candidate of real questions.
**Tags:** ai
**Promoted:** 

### 2026-12-16 · A fallback rung failed on every call, unnoticed
**Repo:** PS
**Trigger:** The ladder's second rung, Workers AI `gpt-oss-20b`, returned "empty response" on all 15 logged calls. It answers in the OpenAI chat shape (`choices[0].message.content`), and the code read only `response`. Gemini 429/503s fell to a 3B model, which pasted raw chunks.
**Learning:** A fallback that runs only when the primary fails is untested by default. Workers AI response shapes differ by model; once the code read all three shapes, gpt-oss answered in 5.9–7.3 s.
**Rule:** Call every rung of a model ladder directly in a test, and parse each provider's response shapes, streamed and not.
**Tags:** ai, cloudflare, verification
**Promoted:** 

### 2026-12-16 · "In Marathi, write it exactly…" was read as "always"
**Repo:** PS
**Trigger:** 28 logged answers opened in Devanagari. 24 were English questions answered in Marathi before a reply-language fix (2 November). Three later English answers wrote the owner's name in Devanagari, because the model read a prompt line about Marathi spelling as unconditional.
**Learning:** Models read a conditional prompt rule as a general one unless the other branch is stated. The fix added that English answers use the English spelling.
**Rule:** Write every language-conditional prompt rule with both branches spelled out, and check the script of a sample of answers in each language.
**Tags:** ai, i18n
**Promoted:** 

### 2026-12-16 · Judge verdicts contradicted their own reasons
**Repo:** PS
**Trigger:** 249 of 274 answers had an automatic grade. 205 were tagged hallucination, and most of those grades' "Why:" lines began "The answer looks correct…". So the 172 "fail" verdicts were not a reliable count of bad answers.
**Learning:** An LLM judge's label and its rationale can disagree. Counting labels without reading the reasons measures the judge, not the answers. A before/after comparison needs the same judge and rubric on both sides.
**Rule:** Read a sample of judge rationales against their verdicts before counting verdicts, and re-grade old answers on the current rubric.
**Tags:** ai, verification
**Promoted:** 

### 2026-12-16 · An evaluation replay used up production's AI allowance
**Repo:** PS
**Trigger:** Replaying 38 questions through the before and after builds used up the account's daily Workers AI allowance (10,000 neurons). Only 17 "after" answers were comparable and grading stopped. Production chat ran keyword-only, with no reranker or Workers AI rungs, until 00:00 UTC.
**Learning:** A free-tier quota shared with production is a production resource, and an evaluation run can take the live feature down.
**Rule:** Run evaluation replays on a separate account or a small sample, never on the allowance production uses.
**Tags:** ai, cloudflare, verification
**Promoted:** 

## Designing work for agents (9)

### 2026-11-29 · The session could not create the repository
**Repo:** RB
**Trigger:** The session's GitHub token was invalid, so the owner had to create the repository by hand.
**Learning:** A cloud session may lack the rights to create repositories; that step needs the owner.
**Rule:** Plan repository creation as an owner step at the start of a new project.
**Tags:** agent-env, collaboration
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

### 2026-11-29 · A desktop scheduled task runs only while the Claude app is open
**Repo:** RB
**Trigger:** The daily news sync runs as a Claude scheduled task on the owner's machine at 21:43 IST. It runs only while the Claude app is open; a missed run fires on the next launch.
**Learning:** A desktop scheduled agent task is not a server cron. It skips while the machine or app is closed and catches up later, so "daily" content can arrive late or in bursts.
**Rule:** Treat desktop scheduled tasks as best-effort, and make each run idempotent so a late catch-up run is safe.
**Tags:** agent-env, ai
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

### 2026-11-29 · Agent-published news is checked by the build, not by the prompt
**Repo:** RB
**Trigger:** The owner chose auto-publish over a review queue for a daily AI news sync. Allowlisted domains, partisan corroboration, summaries under 40 words, one quote under 15 words and no duplicates are enforced in build code; a bad file fails the build and never deploys.
**Learning:** When an agent publishes without review, the rules must live in code that blocks the deploy. News items never feed numbers into charts; candidates go to a human as an issue.
**Rule:** Validate agent-written content files in the build so any rule break fails the deploy.
**Tags:** ai, verification
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

### 2026-12-08 · Let the agent write data, not code
**Repo:** RS
**Trigger:** RS's express lane has Claude write one `reel.json` (2-14 scenes from 21 blocks); scripts compute timing, layout, music, loudness and exports. Estimated cost: about 15-20k tokens a video against 150-250k for scene code written from scratch (8-15x less).
**Learning:** When an agent makes the same kind of artefact again and again, a validated data spec plus deterministic renderers removes most of the render-look-fix loop; the agent supplies words and choices only.
**Rule:** For repeated agent-made artefacts, define a data spec with limits and let scripts own every derived number, layout and timing.
**Tags:** ai, video, performance, agent-env
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

### 2026-12-08 · Cap the fix loop and approve the plan in words
**Repo:** RS
**Trigger:** Public write-ups RS studied describe a 39 s Remotion video taking 191 feedback rounds, "make it bigger" asked 23 times, and context drifting by scene 8-9. RS now stops once (plan plus one contact sheet), waits for "go", and allows at most 2 fix rounds.
**Learning:** Unbounded look-and-fix loops burn budget and drift. One approval stop before the build and a hard cap on review rounds keep cost and quality predictable.
**Rule:** Get the plan approved before building, then cap review at two fix rounds and report what remains.
**Tags:** ai, video, scope, collaboration
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

### 2026-12-08 · Skills may not load: keep hard rules in CLAUDE.md and a hook
**Repo:** RS
**Trigger:** RS's research listed "skills not loaded" among the failure modes of agent video tools. So the express lane's hard rules (the user's words only; every number sourced or labelled "Example data") also live in CLAUDE.md and are enforced by a validation hook.
**Learning:** A skill is advice that may never enter the context. A rule that must hold needs a home that always loads (CLAUDE.md) and code that refuses the bad state.
**Rule:** Put every must-hold rule in CLAUDE.md and enforce it with a hook or check, never only in a skill.
**Tags:** lessons-loop, agent-env, verification
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

### 2026-12-08 · Keep images out of the main context
**Repo:** RS
**Trigger:** RS's research (prompt-caching docs) found images in the main context invalidate the cache as they are evicted, and a `model:` line in skill frontmatter breaks it. Batch sheet reviews now go to a `reel-reviewer` subagent that returns a scorecard of at most 12 lines.
**Learning:** Visual review costs twice: the image tokens, then the cache misses. A subagent that sees the images and returns text keeps the main session cheap. Keep CLAUDE.md under 200 lines.
**Rule:** Send image-heavy reviews to a subagent that returns a short text verdict with fixes.
**Tags:** ai, agent-env, performance
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

### 2026-12-08 · Agent-facing commands block and print a few lines
**Repo:** RS
**Trigger:** A video tool RS studied found agents poll long jobs badly. Every `reel` command now blocks, prints a few lines and writes full logs to a cache folder; output was made EPIPE-safe so piping into `head` exits cleanly.
**Learning:** An agent reads every line a tool prints and is poor at polling; short blocking commands with logs on disk cost less context and cause fewer mistakes.
**Rule:** Make agent-facing commands block until done, print a short summary and the log path, and exit cleanly on EPIPE.
**Tags:** agent-env, toolchain, performance
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

### 2026-12-08 · Packaging a skill or plugin: limits that bite
**Repo:** RS
**Trigger:** Checking docs for RS's plugin found: claude.ai skill uploads accept only `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools` frontmatter, description ≤1,024 characters (the build now fails above it); `${CLAUDE_PLUGIN_ROOT}` is substituted in skill text, not exported to Bash.
**Learning:** A repo can be its own plugin marketplace (`"source": "./"`) and a plugin's `bin/` joins PATH; whether cloud sessions apply `enabledPlugins` stayed unconfirmed. Guard upload limits in the build.
**Rule:** Check skill frontmatter keys and the 1,024-character description limit in the build before publishing a skill or plugin.
**Tags:** toolchain, agent-env, lessons-loop
**Promoted:** claude-learnings `references/agent-workflows.md` (v0.2.0)

## The agent's own environment (7)

### 2026-11-03 · A `\b` in a regex broke through heredoc and `sed` again
**Repo:** LCC
**Trigger:** Phase 19 recorded Python turning `\b` into a backspace. On 3 Nov it happened again, then `sed` turned it into a plain `b`; the second version passed lint while matching nothing useful.
**Learning:** Escape sequences do not survive layers of shell, Python and `sed`, and a mangled regex can lint clean while testing nothing.
**Rule:** Change regexes with the Edit tool and read the resulting line.
**Tags:** agent-env, toolchain
**Promoted:** 

### 2026-11-03 · `innerWidth` is 0 in a hidden browser pane
**Repo:** LCC
**Trigger:** After viewport emulation was cleared, the hidden pane reported `innerWidth` 0, so `scrollWidth - innerWidth` showed overflow that did not exist. Headless Edge also could not write to the temp scratchpad; a folder inside the project worked.
**Learning:** An overflow check is only as good as its viewport reading, and a hidden pane reads zero.
**Rule:** Assert `innerWidth > 0` before trusting any `scrollWidth` overflow check.
**Tags:** agent-env, layout, verification
**Promoted:** 

### 2026-11-03 · `npx` is never a no-op
**Repo:** LCC
**Trigger:** A stray `npx --prefix site true`, meant to do nothing, downloaded and ran the npm package named `true`.
**Learning:** When no local binary matches, `npx <name>` fetches and executes whatever package has that name. It is a remote-code path, not a shell builtin.
**Rule:** Never use `npx` as a placeholder or no-op; call only binaries you know are installed.
**Tags:** agent-env, security, toolchain, dependencies
**Promoted:** 

### 2026-11-15 · Node's `fetch` ignores `HTTPS_PROXY`
**Repo:** VT
**Trigger:** For the eBird scripts, Node's built-in `fetch` ignored `HTTPS_PROXY` unless `NODE_USE_ENV_PROXY=1` was set (Node ≥ 22.21). (date approx.)
**Learning:** Node's native `fetch` does not read proxy variables by default, unlike curl and npm.
**Rule:** Set `NODE_USE_ENV_PROXY=1` for Node scripts in proxied sessions, and test the transport before the script.
**Tags:** agent-env, toolchain
**Promoted:** 

### 2026-11-27 · A pattern edit put `--local` into remote database scripts, twice
**Repo:** LCC · partly branch-only
**Trigger:** On 3 Nov a scripted `sed` aimed at the local seed line also matched the remote update lines and wrote `--local` into them. On 27 Nov an audit found the preview and production scripts had run a seed with `--local`, silently skipping the remote database.
**Learning:** `--local` makes a remote D1 command succeed while changing nothing remote, and a pattern edit over near-identical `package.json` lines changes all of them.
**Rule:** After any scripted edit to `package.json`, read every changed line, flags included, before running remote scripts.
**Tags:** agent-env, d1, cloudflare, toolchain
**Promoted:** 

### 2026-12-07 · A GPU-less container measures the CPU rasteriser, not the page
**Repo:** PV3
**Trigger:** (date approx.) In a cloud container without a GPU, WebGL runs on SwiftShader: an empty 1440×900 frame takes about 67 ms, so the press's frame times sat at that floor. Playwright and Remotion run on SwiftShader; Lighthouse was deferred to a deploy.
**Learning:** Headless WebGL timings in a sandbox say nothing about a real GPU. Report what carries over (idle frames, one-off costs); screen recordings stay smooth if page animations are slowed during capture.
**Rule:** In a GPU-less sandbox, measure only idle and one-off costs, and run Lighthouse against a real deploy.
**Tags:** performance, agent-env, verification
**Promoted:** 

### 2026-12-10 · Cloud sessions get shallow clones that history steps refuse
**Repo:** PS
**Trigger:** The refresh's commit-graph step refuses a shallow clone, which is what cloud sessions start with, so the upkeep skill checks first. This harvest's own checkout listed 1 commit since 2 November, where 92 exist (date approx.).
**Learning:** Any step that reads git history (commit graphs, changelogs, blame, `--since`) fails or silently undercounts on a shallow checkout.
**Rule:** Run `git rev-parse --is-shallow-repository` before steps that read history, and `git fetch --unshallow origin` when it prints `true`.
**Tags:** agent-env, toolchain
**Promoted:** 

## Working with Claude (3)

### 2026-11-10 · Audit a review's claims before planning from it
**Repo:** PS
**Trigger:** A site review listed nine problems. Checked against code and the live site at 1440 and 390 px, about half held: "mobile hamburger missing" was false (tested at 1920 px), "/ask stacks badly on mobile" mostly false, empty book cards unreproduced.
**Learning:** A review's mobile findings may be inferred from desktop, so each claim needs evidence before it earns work. The confirmed half (blank page, controls before content) still became three shipped phases.
**Rule:** Before planning, verify each claim in an external review against the code and the live site at phone and desktop widths, and record the verdict.
**Tags:** collaboration, scope, verification
**Promoted:** 

### 2026-11-11 · The brief described a codebase that did not exist
**Repo:** PV3
**Trigger:** Recon found the redesign brief assumed a Supabase client, env vars, Zod schemas, GSAP and a particle terrain; none existed. Its 114 KB first-load JS predated a commit (119 KB measured), and its "52 technologies" counted a typo.
**Learning:** Briefs and case studies drift from the code within a few commits. A recon pass that measures the repo before design stops work starting from false premises.
**Rule:** Start a redesign with a recon that checks each brief assumption against the repo and re-measures every quoted figure.
**Tags:** collaboration, scope, docs
**Promoted:** 

### 2026-11-14 · An owner's redesign changes the written rules first, then the code
**Repo:** 45D, ATF
**Trigger:** Both sister projects got "full creative autonomy" redesigns on 13–14 Nov. Each conflicted with CLAUDE.md, PLAN.md or the canvases (motion limits, layout authority, "one moving thing per screen"). Each logged the conflict and edited the rule documents before any code.
**Learning:** An owner's word can override a written rule, but only once the document says so. Otherwise the next session enforces the old rule against the new code.
**Rule:** When the owner overrides a documented rule, change and log the document before writing the code.
**Tags:** collaboration, scope, docs
**Promoted:** 

## Docs and the lessons loop (3)

### 2026-11-20 · A rule kept only in the lessons file did not stop the same failure 14 days later
**Repo:** RF
**Trigger:** The 6 November lockfile entry had the right rule, but CLAUDE.md's release step still said to run `npm install --package-lock-only`. The next bump followed the step list and broke identically. A third break came from a new dependency the bump-only rule missed.
**Learning:** The step list is what gets executed; a rule left in a lessons file is not followed. A rule scoped to one operation misses the other operations that create the same bad state.
**Rule:** Once a lesson has a rule, promote it into the workflow step that creates the bad state, covering every operation that can cause it.
**Tags:** lessons-loop, docs, dependencies
**Promoted:** 

### 2026-12-02 · Record the audit hits you keep on purpose
**Repo:** GB
**Trigger:** A Modern Web Guidance audit left `legacy-scan` hits (NodeList spreads before `.sort()`, a JSON round trip that drops `undefined` from JSON-LD) and axe contrast flags on large decorative numerals. Each was kept, with its reason written down.
**Learning:** An audit finding kept on purpose needs its reason recorded, or the next audit "fixes" it. Contrast on display numerals is a design decision.
**Rule:** List accepted audit findings, with the reason, in the learnings file.
**Tags:** verification, a11y, docs
**Promoted:** 

### 2026-12-18 · AGENTS.md drifted a third behind CLAUDE.md
**Repo:** PS
**Trigger:** Observed during this harvest: CLAUDE.md is 94 KB and AGENTS.md is 63 KB. AGENTS.md lacks the bot-protection rule (browser API calls must use `apiFetch`, or the WAF challenge breaks them) and the page speed, training, share studio and upkeep sections.
**Learning:** Two hand-synced rules files drift apart, and an agent reading the stale one breaks rules the other enforces. Generate one from the other, or keep one file and point to it.
**Rule:** Keep one source agent-rules file, and generate or symlink the other with a test that fails when they differ.
**Tags:** docs, lessons-loop, collaboration
**Promoted:** 

## Smaller web-app patterns (ledger only) (3)

### 2026-11-03 · A block type that sorts itself first
**Repo:** LCC
**Trigger:** Checklist blocks always render first on a page (a rank in the block renderer), so a list written as a checklist jumped out of its place in long copy.
**Learning:** A content type with built-in ordering is wrong for content whose position matters.
**Rule:** Use the plain list type wherever position in the copy matters.
**Tags:** docs, database
**Promoted:** 

### 2026-11-03 · Carry a search through pagination and return paths
**Repo:** LCC
**Trigger:** The pager's plain links dropped a posted search, so "Next" showed the unfiltered list and a search from page 3 could land past its results. A return-path allow-list also sent row actions on a new screen back to the wrong page.
**Learning:** State held in a POST body or an allow-list is lost by every link and screen not written to carry it.
**Rule:** When adding a screen or pager, list every link that must carry the search and every allow-list it must join.
**Tags:** verification, scope
**Promoted:** 

### 2026-12-08 · Legacy hash routes are not plain anchors
**Repo:** LH
**Trigger:** Old `#/page` routes redirect to new pages; also matching a plain anchor like `#creator` would loop on `/about#creator`.
**Learning:** Only the old routing syntax should redirect; in-page anchors are not routes.
**Rule:** Match legacy hash routes by their exact prefix (`#/`), never any hash.
**Tags:** verification, scope
**Promoted:** 

## Held back

2 lessons from an unmerged branch describe security fixes that have not reached that repo's default branch. They will be added once the fix is merged.

## Method and redaction

Five extraction passes read the diffs and new documents and wrote each lesson in the shared format with a novelty label against the 2 November ledger and the skill's references. The skill's repo is public, so names of people, clients and patients, contact details, internal URLs, account and project ids, table and column names and anything that reads as unreleased work were removed or made generic. Public product names (Cloudflare, Supabase, Astro, eBird, Strava, Gemini) were kept. Some operational incidents are described in generic terms on purpose.
