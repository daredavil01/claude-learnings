# Cloudflare Workers and Pages

Most of these sites deploy to Cloudflare. Its limits are not enforced locally, so
they surface in production. Load only when the repo deploys to Cloudflare.

Tags: `cloudflare`, `seo`

## Runtime limits

1. **Workers Free allows 10 ms of CPU and 50 subrequests per request, and local
   dev enforces neither.** [PS, LCC] Share-card rendering (about 400 ms) moved to
   build time after production errors (error 1102). The YouTube sync is driven
   one page at a time from the browser. HTML-to-text of 0.5 MB runs in the
   browser.
2. **workerd is not Node.** [LCC] There is no `Image`, `document` or
   `createObjectURL`; the main module may export handlers only (exporting a
   constant stopped workerd from starting while every Node test passed); Worker
   types merge into the DOM's `Element` (see `dependencies.md` §9).

## Pages

3. **Pages Functions route every file under `functions/`.** [PS] Keep helpers
   outside it; a Function at `/ask` would shadow the `/ask` page.
4. **On Pages without a `404.html`, a missing static file is not a 404.** [VC,
   PV3, EW] It returns the app shell as 200 text/html, so a missing share image
   or `/.well-known` file silently appears to exist; VC advertised share images
   that were never deployed. Check content type, not status. A `404.html` ends
   the fallback for every path, so PV3's single-page app, whose routes come from
   live data, omits it and renders a noindex not-found view. On Workers, EW's
   404 page appeared only after `not_found_handling: "404-page"`. Request a
   made-up URL after every deploy.
5. **Responses a Worker builds get no `_headers` rules; `ASSETS.fetch` responses
   do.** Each Worker-built path sets its own security headers.
6. **Pages builds with npm 10.9.2 and its own Node version**, whatever your
   machine runs. See `dependencies.md` §1 and §4.

## Accounts and deploys

7. **Run `wrangler whoami` before any deploy.** [LCC] LCC had two accounts. A new
   account has no workers.dev subdomain, Email Routing is not Email Sending, and
   `wrangler secret put` redeploys the deployed code, not the repo. Some commands
   edit the config: `wrangler r2 bucket create` added a binding and rewrote the
   file's whitespace, so run `git diff` after any command that creates a
   resource.
8. **Free-plan cron triggers are per account.** [LCC] Five triggers, preview
   Workers included, so jobs share triggers and dispatch inside.
9. **Dashboard settings matter as much as code.** [PS ×2] Cloudflare's AI Crawl
   Control returned 403 to GPTBot and ClaudeBot while `robots.txt` welcomed them.
   A month later, Managed robots.txt prepended `ai-train=no` and `Disallow: /` for
   some 30 crawlers, those two included, above the repo's own file. After any bot
   or crawler setting changes, `curl` the live robots.txt and check that its
   first lines are the repo's.
10. **Request logs are a data store.** Turn off invocation logs that would store
    tokens and IPs. See `privacy-security.md` §3.
11. **Stop `wrangler dev` before rebuilding `dist/`.** See `dependencies.md` §7.

## Added in v0.2.0 (harvest of 18 December 2026)

### Environments, bindings and builds

12. **Keep `"remote": true` off top-level bindings.** [LCC] In wrangler 4.149
    `remoteBindings` defaults to true, so a top-level remote binding points
    `wrangler dev`, `astro dev` and every `getPlatformProxy` test at deployed
    data. LCC moved remote reads into a named env that only the content export
    selects. See `stack-astro.md` §15 for a second route to remote data.
13. **A Wrangler environment inherits no vars or bindings from the top level.**
    [PS, LCC] PS's `[env.production.vars]` holding only the Turnstile build key
    would have silently dropped the Supabase variables from production builds,
    because public keys are baked in at build time. LCC's named env with two
    bindings made every other binding and variable optional in the generated
    `Env`, since `wrangler types` unions every env. Keep one `[vars]` block, or
    repeat everything per env with a test that keeps them equal; then grep the
    deployed bundle for the value.
14. **With the Astro adapter, choose the Wrangler environment at build time.**
    [RF] The adapter writes a flattened `dist/server/wrangler.json` and the
    deploy reads that, so `wrangler deploy --env preview` still bound RF's photo
    bucket to production; every preview upload would have reached it. Build with
    `CLOUDFLARE_ENV=preview astro build`, and read the bindings a `--dry-run`
    prints before trusting any new environment.
15. **Commit a minimal wrangler config before deploying a static Astro site with
    `wrangler deploy`.** [EW] Without one, Wrangler autoconfigures Astro: it adds
    the Cloudflare adapter and rebuilds in server mode. EW's `wrangler.jsonc`
    only points assets at `dist/`, so the static build deploys as built.
16. **Choose a build's data source with an explicit script suffix, never from
    `CI`.** [LCC] LCC's content export picks its database at build time, and
    Workers Builds may set `CI`, so a `CI`-based fallback to local D1 would ship
    the build machine's empty or stale content. A `:prod` or `:preview` suffix,
    read from `npm_lifecycle_event`, beats `CI`. Never fall back silently to
    local data.
17. **Enabling preview deploys is a data decision, not a config fix.** [LCC] A
    Workers Builds run passed and `npx wrangler preview` failed asking for a
    `previews` block: a non-production branch had been built. The block was
    refused because the preview database is not disposable test data. When
    bindings reach real data, turn off non-production branch builds instead.

### Caching, URLs and DNS

18. **Turn off caches that hold rendered pages under `import.meta.env.DEV`.**
    [RF] `npm run dev` runs in workerd, which has a real Cache API, so RF's new
    signed-out edge cache hid a page edit for ten minutes, through two restarts.
    A session-cookie request showed the edit. An `x-edge-cache` response header
    now shows the cause in one request.
19. **Decide the trailing-slash policy deliberately.** [LCC, LH] Workers Static
    Assets answers a missing slash with a temporary 307. `_redirects` runs before
    `html_handling`, so LCC's `/page /page/ 301` line per page makes it
    permanent. LH's Astro `build.format: 'file'` emits `w3.html`, served at `/w3`
    with no redirect. Request one URL with and without the slash and read the
    status code.
20. **After a DNS change, `curl` both the apex and `www`.** [PS] PS's `www.` host
    returned 522 for every link and typed address while the apex worked: the
    proxied record existed with nothing serving it, which is worse than no
    record. Redirect `www` to the apex with a 301 that keeps path and query.

### Bots at the edge

21. **Bot protection that counts belongs at the edge; code can only refuse
    cheaply.** [RF] RF logged 124.3k requests and 25.9k errors in a day, four
    distant cities at 13–22k each against Mumbai's 2k. Verifying a Turnstile
    token in the route still runs the Worker for every bot hit, and tokens are
    single-use. A WAF challenge stops the request before the Worker runs.
22. **Ship the pre-clearance client before the challenge rule, and scope
    challenges and rate limits to API paths.** [PS, RF] A WAF Managed Challenge
    breaks the page's own `fetch()` calls until a Turnstile pre-clearance client
    is live; a site-wide rate limit 429s real page loads; Bot Fight Mode cannot
    exempt a CI read. Zone rules miss `*.pages.dev` previews, so keep the app's
    same-origin guard (`Sec-Fetch-Site`, then `Origin`). It can be forged, and
    refused requests still count toward the Pages quota.

For planning-time Cloudflare rules on a new CMS site, see cms-site-planner.
