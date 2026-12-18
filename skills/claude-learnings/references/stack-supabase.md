# Supabase, Postgres and PostgREST

Row-level security as the access boundary and migrations against live data
produced the most expensive near-misses in the ledger. Load only when the repo
uses Supabase or Postgres.

Tags: `supabase`, `database`, `auth`

## Migrations

1. **Run `supabase migration list` before every push, and finish a hand-applied
   migration with `supabase migration repair` immediately.** [YF ×2] YF applied
   five migrations by hand (0004–0005, then 0006–0008). The rule had been written
   at the push step, while the bad state was created at the apply step.
2. **Write a rule at the operation that creates the bad state, not the one that
   reveals it.** A rule attached to the wrong operation reads as handled and
   changes nothing.
3. **A trigger for new rows says nothing about rows already there.** [YF] Backfill
   in the same migration, assert the row count, and avoid reserved words
   (`values` became `org_values`).
4. **Test a migration inside `begin; … rollback;` before pushing it.** [RF] A
   superuser skips execute checks, so run its triggers and RPCs as
   `authenticated` too (`set local role authenticated` plus
   `request.jwt.claims`). RF's migration passed as owner on scratch Postgres 16,
   but it revoked execute from `public` on a helper its new trigger called as the
   caller, so every insert by `authenticated` or `service_role` failed. See
   `verification.md` §11.

## PostgREST and the client

5. **PostgREST returns at most 1,000 rows per request.** [PW2, LH] PW2's 1,677
   micro-posts are paged in parallel, because sequential paging doubled load time.
6. **PostgREST errors you will meet.** [YF, LH]
   - `PGRST205`: the table is not migrated yet. Name the missing migration in the
     error message.
   - `PGRST102`: bulk-insert objects must share keys.
   - A HEAD request hides the error body (a health check passed against a missing
     table).
7. **Don't call Supabase inside `onAuthStateChange`.** It can deadlock; defer with
   `setTimeout(…, 0)`.
8. **`getUser()` returns early with no network call when there is no cookie.** A
   health check built on it proves nothing. [YF]

## Access control

9. **A safety default filtered by RLS is invisible where it bites.** [YF] Uploads
   defaulted to unpublished for consent review, and public pages silently showed
   no photo. Warn on the screen where the row is chosen.
10. **Lock down functions and grants explicitly.** [YF, PS] Revoking from `anon`
    and `authenticated` left `PUBLIC` able to execute. Anonymous callers could
    exhaust a global cap and forge logs through RPCs. An anonymous select policy
    makes "unlisted" shares enumerable.
11. **Fakes don't prove RLS.** A stubbed client tests rendering, not access rules.
    See `verification.md` §10.

## Capacity

12. **Name the resource that runs out first, and measure it.** [YF, PV3] Storage
    (1 GB) was irrelevant. Egress (5 GB a month) with 3–8 MB phone photos was the
    real limit, and nothing measured it. Request Storage images through the
    render endpoint at their drawn width, with a `srcset`: PV3's 78 KB original
    became a 33 KB JPEG or 17 KB WebP at 640 px, and object responses carry
    `Cache-Control: private, no-cache`.

## Added in v0.2.0 (harvest of 18 December 2026)

13. **On a free tier the backup is yours to take: schedule a `pg_dump` kept
    outside the platform.** [RF] A free-tier project was deleted. The plan offers
    no downloadable backup and no audit log, nothing had taken a dump, and the
    data could not be restored. Migrations and seeds in git rebuilt only the
    schema. Keep a single Owner on the organisation.
14. **Never map a failed query to an empty result.** [PS] 16 of 274 answers had
    no sources; 16 of the 17 sourceless ones took 3.33–4.23 s to retrieve, and
    none took 0.2–3.3 s. Supabase gives the anon role a 3 s `statement_timeout`,
    and `.catch(() => [])` turned each timeout into a refusal. A gap in a latency
    distribution points at a timeout. Retry once with a role without the 3 s cap,
    and log what still fails.
15. **Never hide a column with a column-level select grant; put the value in its
    own table with RLS on and no policies.** [RF] PostgREST's `select=*` and
    `Prefer: return=representation` request every column, and one ungranted
    column refuses the whole request: replacing a table's select grant with a
    column list failed ten RF integration tests with 403/42501.
16. **Pin the Supabase CLI major, and dry-run every push against `--remote`.**
    [RF] CLI 3.2 rejected `[inbucket]` (now `[local_smtp]`), which CLI 2.106 on
    the same machine required while the setup docs still said 2.x: the config
    file decides the major. CLI 3 pushes to the local stack unless given
    `--remote`. Run `npx -y supabase@3.3.0 db push --remote[=<ref>] --dry-run`
    and read the target line it prints; `--remote=<ref>` reaches a test project
    without relinking.
17. **Every auth route must accept the links Supabase's default email templates
    generate.** [RF] Free-tier projects refuse custom templates without custom
    SMTP, and the default ones link to `/auth/confirm` with `?code=`, which RF's
    route rejected. It now forwards such links to `/auth/callback`.
18. **`= any ((select …))` compares with each row, not with an array.** [RF]
    `btrim(x) = any ((select arr from cte))` failed with "operator does not
    exist: text = text[]". Put the comparison inside the subquery:
    `(select x = any (c.arr) from cte c)`.
19. **The anonymous key cannot read the API's schema.** [PV3] The OpenAPI root
    returned 401 for the publishable key, and the anonymous role sees only the
    rows it may see (26). Document a schema from migrations or a privileged read,
    not from what the anonymous key returns.

For planning-time Supabase rules on a new CMS site, see cms-site-planner.
