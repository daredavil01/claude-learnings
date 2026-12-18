# SEO, crawlers and URLs

What the repos learned about search engines, AI answer engines and crawlers:
which markup pays, how crawlers find unbounded URL spaces, and why a published
path is an interface. From LCC, PS, RF and D01. Load when changing titles,
slugs, sitemaps, `robots.txt`, structured data or crawl settings.

Tags: `seo`, `cloudflare`

## Markup and content

1. **Google's AI features need no special markup.** [LCC, PS] Google's May 2026
   guidance: AI Overviews and AI Mode use the normal index; server-rendered HTML,
   snippet-eligible pages and original content matter; `llms.txt` and AI-specific
   markup are ignored. Give agents the same words as the HTML, served by your own
   code.
2. **FAQ rich results are gone for every site.** [LCC, PS] They stopped on
   7 May 2026. Build no FAQ or HowTo markup for Google.
3. **Put structured data on the page types that can earn a rich result.** [RF] An
   audit found JSON-LD on profiles, results, groups and FAQ pages and none on the
   230 race pages, the only type eligible in India (Events). Markup had followed
   build order. Check Google's supported-features list against your page types.
4. **Point structured data at a logo that renders on white.** [LCC] A header logo
   used as a white CSS mask is invisible in search results.

## Crawling

5. **Crawl every sitemap URL after SEO changes.** [PS] About 12 fixed pages gave
   crawlers about 110 words, mostly navigation; one meta description ran 914
   characters; about 190 icon spans without `aria-hidden` put ligature words like
   "arrow_right_alt" into indexed text. Check body word count, description length
   (160 or fewer) and stray icon text per route.
6. **A link that adds a filter value is an endless crawl space.** [RF] Bots hit
   `/races?city=…` with up to six cities at 1,300 requests an hour, 21% failing
   at the CPU limit; 71 cities give 971,635 four-city URLs. A link may set a
   filter to one value; picking several belongs to a form, which crawlers do not
   submit. Read which paths bots actually hit before closing any.
7. **Never put a blank line inside a `robots.txt` group.** [RF] RFC 9309 reads it
   as meant, but the 1994 convention ends a record at a blank line, which left
   ten allow-everything groups. The test's parser skipped blank lines, so it
   could not fail on the bug (`verification.md` §1).
8. **Check the live `robots.txt`, not the repo's.** Cloudflare's Managed
   robots.txt and AI Crawl Control can override or contradict it; see
   `stack-cloudflare.md` (dashboard settings).

## URLs

9. **A published URL is an interface: rename the title and content, never the
   path.** [D01] A renamed deck moved to a new path with redirect pages and went
   back the same day, so shared links and an admin row kept working. If a move is
   unavoidable, update every referrer first.
10. **Add readable slugs keyed on the id, and 301 every other spelling to the
    canonical.** [PS] Slugs were added for seven kinds while 84 in-app link
    templates still used bare ids and RSS readers were keyed on the old URLs.
    Never change existing feed GUIDs.
11. **Decide the trailing-slash policy deliberately.** See `stack-cloudflare.md`
    (trailing slash). [LCC, LH]
