# Fetching from third-party sources

Pulling data from APIs, feeds, government portals and other sites from scripts,
CI and cloud sessions. From GB, VT, PS, RB and EW, with E20's earlier finding
that government portals answer cloud requests with 503 (`data-and-sources.md`
§13). Load when a script, Worker or agent fetches someone else's data.

Tags: `sources`, `data`, `fetching`

## Blocked is not broken

1. **Confirm a "broken" link before removing it.** [GB, VT] Cloudflare
   challenges, 403s to scripts and connection resets from Indian government hosts
   look like dead links from the cloud. eBird checklist pages and the Macaulay
   Library search answer scripts with a bot check while the eBird API does not.
   Only 404/410, DNS failures and bad certificates are real breakage; prefer the
   API to scraping pages.
2. **Give every third-party feed a fallback in the same shape from your own
   data.** [PS] Substack refused Cloudflare's Worker (502 on every request, two
   home sections empty), sent GitHub runners a 403 challenge, then moved its
   archive to cursor paging. Read the error body before calling a failure a block.
3. **Fetch government portals from an in-country machine, at a polite pace.**
   [EW, RB] A peer project kept syncing only through many proxy exit IPs. EW
   fetches from an Indian IP at one request per 11 s per host, obeys
   `robots.txt`, never solves CAPTCHAs, and leaves CI to build and deploy. Budget
   a manual download where a host refuses scripts entirely (RB).

## Trust the payload, not the status

4. **Check content type and schema on every fetch.** [EW] A government GIS server
   returns errors as HTTP 200, and portals serve HTML error pages where PDFs
   should be. See also `stack-cloudflare.md` §4 (a missing file returns 200).
5. **Supply a missing intermediate certificate; never disable verification.**
   [EW, RB] A portal host omits its intermediate, so TLS fails. Trust the system
   roots plus the missing intermediate from a bundled PEM file, installed for
   every request including `robots.txt`.
6. **Percent-encode scraped URLs, keeping existing `%XX` escapes.** [EW] Two PDFs
   whose paths contained spaces failed with "URL can't contain control
   characters".
7. **Confirm every external code mapping against the documents it returns, and
   pin it with a test.** [EW] One portal uses two state-code lists: in the census
   list 20 is Jharkhand and 27 Maharashtra; another endpoint numbers states
   alphabetically, where 20 is Maharashtra.

## APIs move and windows close

8. **Build on stable document URLs, and keep a way to rediscover API routes.**
   [EW] An open register API that returned the whole national register in one
   GET answered 404 from late October 2026; search moved to paged routes found in
   the page's JS bundle. Predictable document paths kept working.
9. **Cache every API answer on disk and pace bursts.** [VT] eBird answered 429
   after about 200 quick calls, then let 15–20 a minute through.
10. **Snapshot windowed endpoints while the window is open, and keep the exact
    taxon.** [VT] eBird's notable-observations endpoint reaches back only 30 days
    and flags subspecies too.
11. **Price the crawl before starting it.** [EW] A queue of 5,418 documents at one
    request per 11 s is about 16 hours of downloading. Pull in resumable waves,
    highest value first, and gate scaling on a hand-checked sample.
12. **A missing upstream field is unknown, never zero.** [VT] See `SKILL.md`
    core rule 3: a fresh run zeroed every photo count when the API stopped
    sending them.
