# Designing work for agents

How to shape the tasks, pipelines and reviews that Claude runs, so the agent
supplies words and choices while code holds the numbers and the rules. From RS
(an agent-driven video studio) and RB (a daily agent news sync); EW's document
preparation for agent extraction is in `ai-features.md` §17–18. Load it when
designing a skill, a command, a review loop or a scheduled job an agent will run.
Traps in the shell, processes and tools Claude runs commands with are in
`agent-environment.md`.

Tags: `agent-workflow`, `ai`

## Shaping the task

1. **For an artefact an agent makes again and again, let it write data and let
   scripts own every derived number, layout and timing.** [RS] RS's express lane
   has Claude write one `reel.json` (2–14 scenes from 21 blocks); scripts compute
   timing, layout, music, loudness and exports. Estimated cost: 15–20k tokens a
   video against 150–250k for scene code written from scratch. A data spec with
   limits removes most of the render-look-fix loop.
2. **Validators block on save and print the exact fix.** [RS] Remotion 4 only
   warns on bad props, and Creatomate silently overflows text at its minimum
   size. RS gives every field a character limit; a PostToolUse hook validates
   each write and prints the cut (`41 chars > 28; cut 13`), so the agent fixes
   it in one pass. See core rule 8 in `SKILL.md`.
3. **Approve the plan in words before building, then cap review at two fix
   rounds.** [RS] Public write-ups RS studied describe a 39 s Remotion video
   taking 191 feedback rounds, "make it bigger" asked 23 times, and context
   drifting by scene 8–9. RS stops once (plan plus one contact sheet), waits for
   "go", allows at most two fix rounds and reports what remains. See
   `design-handoffs.md` §7 and `storytelling.md` §12.

## Context and tools

4. **Send image-heavy reviews to a subagent that returns a short text
   verdict.** [RS] RS's reading of the prompt-caching docs: images in the main
   context invalidate the cache as they are evicted, so visual review costs
   twice, in image tokens and then in cache misses. A `model:` line in skill
   frontmatter also breaks the cache. Batch sheet reviews go to a reviewer
   subagent that returns a scorecard of at most 12 lines. Keep CLAUDE.md under
   200 lines.
5. **Agent-facing commands block until done and print a few lines.** [RS] An
   agent reads every line a tool prints and polls long jobs badly. Every `reel`
   command blocks, prints a short summary and the log path, writes full logs to
   a cache folder, and is EPIPE-safe, so piping into `head` exits cleanly.

## Rules, skills and packaging

6. **A skill may not load: keep every must-hold rule in CLAUDE.md and enforce
   it with a hook or check.** [RS] RS's research listed "skills not loaded"
   among the failure modes of agent video tools. The express lane's hard rules
   (the user's words only; every number sourced or labelled "Example data") also
   live in CLAUDE.md, and a validation hook refuses the bad state. A skill is
   advice; see `ai-features.md` §2.
7. **Check skill frontmatter keys and the description limit in the build.**
   [RS] claude.ai skill uploads accept only `name`, `description`, `license`,
   `compatibility`, `metadata` and `allowed-tools` frontmatter, and a
   description of at most 1,024 characters; RS's build now fails above it.
   `${CLAUDE_PLUGIN_ROOT}` is substituted in skill text, not exported to Bash. A
   repo can be its own plugin marketplace (`"source": "./"`), and a plugin's
   `bin/` joins PATH.

## Scheduled and unattended runs

8. **A desktop scheduled task runs only while the Claude app is open; make each
   run idempotent.** [RB] RB's daily news sync runs as a Claude scheduled task on
   the owner's machine at 21:43 IST. It skips while the machine or app is closed
   and fires on the next launch, so "daily" content arrives late or in bursts.
   Treat it as best-effort, not a server cron.
9. **When an agent publishes without review, the build enforces the rules.**
   [RB] The owner chose auto-publish over a review queue for RB's daily news
   sync. Allowlisted domains, partisan corroboration, summaries under 40 words,
   one quote under 15 words and no duplicates are checked in build code; a bad
   file fails the build and never deploys. News never feeds numbers into charts;
   candidates go to a human as an issue.
10. **Repository creation is an owner step.** [RB] RB's cloud session had an
    invalid GitHub token, so the owner created the repository by hand. Plan it as
    the first owner step of a new project.
