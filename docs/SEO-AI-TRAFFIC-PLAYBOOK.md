# SEO and AI-Traffic Playbook: What We Changed and Why

*Verdict Hound, December 2026. This is a working report from four improvement loops run against the live site
(verdicthound.com), with the code changes on branch `nmehrok-linkedin-seo-and-ai-traffic-optimization`. For the
concepts in depth and the running status table, see [SEO-GUIDE.md](./SEO-GUIDE.md).*

---

## TL;DR: the top 10 improvements

| # | Area | What changed | Why it matters |
| --- | --- | --- | --- |
| 1 | Review schema | `Product` with a nested `Review`: brand, real product name, pros/cons as `positiveNotes`/`negativeNotes`, `dateModified` | This is the exact shape Google documents for review snippets. Tom's Guide and TechRadar use it |
| 2 | Guide schema | 31 guides and comparisons now emit `Article` + `ItemList` (they previously had only breadcrumbs) | Machines can read the ranked list, and AI answers pull "best X" lists from it |
| 3 | Honest freshness | Each guide shows "Every pick checked since <date>", the oldest check date among the reviews it ranks; sitemap `lastmod` comes from `lastReviewed` | Visible dates that match `dateModified` are the pattern the top publishers use, and none of the dates are fabricated |
| 4 | Stale years removed | "2025" stripped from 6 guide titles/H1s | A year in the title that has already passed tells searchers the page is stale and lowers click-through |
| 5 | Title length | Long review titles drop the " \| Verdict Hound" suffix; new optional `seoTitle` frontmatter field | 94 of 113 review titles were over 60 characters and getting truncated |
| 6 | Social/OG | Every review has an absolute `og:image` (with a default fallback), plus published and modified times | 28 reviews had no image, so links shared on social media or chat apps showed a blank preview |
| 7 | AI crawler policy | `robots.txt` explicitly allows OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot/User, Applebot, Bingbot, DuckAssistBot and others | Being cited in AI answers requires the AI search bots to be able to fetch the page |
| 8 | Agent-readable endpoints | `/llms.txt`, `/feed.xml` (RSS), `/reviews.json` (structured dataset of all 106 reviews) | Cheap to build. RSS and JSON are proven for aggregators; `llms.txt` is speculative (see below) |
| 9 | Trust (E-E-A-T) | `Organization` + `WebSite` entity graph with publishing-principles/corrections/funding policies; every author box links to methodology, about and disclosure | Reviews are judged on trust, and these signals don't require inventing people |
| 10 | Verification hooks | Google/Bing verification meta tags are emitted from repo variables | Search Console and Bing Webmaster Tools unlock every other measurement |

---

## Part 1: SEO in one page (what you need to know)

Search engines do three things: **crawl** (fetch your URLs), **index** (decide what each page is and whether to
keep it), and **rank** (choose which kept page best answers a query). Every SEO tactic helps one of these three.

1. **Crawl:** a clean `robots.txt`, an XML sitemap with honest `lastmod` dates, one canonical URL per page
   (we use HTTPS, the apex domain and a trailing slash), and fast IndexNow pings after each deploy.
2. **Index:** unique, substantial pages; no thin duplicates; `noindex` on stubs; structured data so the engine
   knows "this is a review of product X, rated 4.4/5".
3. **Rank:** for product reviews, Google's *reviews system* rewards **first-hand evidence**: measurements,
   original photos, comparisons, and clear "who should buy / who should skip" advice. It demotes reviews that
   are generic summaries of spec sheets. Trust (E-E-A-T: experience, expertise, authoritativeness,
   trustworthiness) and links from other sites amplify everything else.

AI search (ChatGPT search, Perplexity, Google AI Overviews and AI Mode, Copilot) adds a fourth step: **citation**.
These systems retrieve a few pages and quote them. Pages get cited when they are fetchable by the AI search bot,
clearly structured, factual, and answer the question directly near the top.

---

## Part 2: The four improvement loops

Each loop followed the same steps: audit the live site → compare against top publishers → implement →
build and verify → feed the findings into the next loop.

### Loop 1: technical and structured-data foundation

**Audit findings (live site):** HTTPS and the www→apex redirects were already correct (fixed earlier).
`llms.txt`, `feed.xml` and `/authors/` all returned 404. Review JSON-LD used the full headline ("Sony WF-1000XM5
Review: Smaller, Smarter…") as the *product name*. There was no `dateModified`. Breadcrumb URLs had no trailing
slash, so they didn't match the canonical URLs. 28 reviews had no `og:image`. Six published guides still said
"2025".

**What we learned from top sites:** Tom's Guide and TechRadar mark up reviews as `Product` → `Review` with a
`Person` author and a visible "last updated" date that matches `dateModified`. RTINGS ranks with almost no
schema; its advantage is measured data and published test methodology. Schema helps but isn't the main factor.

**Shipped:** `lib/structured-data.ts` (one source of truth for JSON-LD), the review graph, canonical breadcrumbs,
the site entity graph, sitemap `lastmod`, OG fallbacks, verification hooks, and the stale-year cleanup. We
deliberately removed the year rather than bumping it to 2026: claiming freshness without re-checking the picks
is the kind of manipulation Google's spam policies target.

### Loop 2: guides and trust

**Finding:** the 20 buying guides and 11 comparisons, the pages with the most commercial intent, carried only
breadcrumb schema and no visible date.

**Shipped:** `components/seo/GuideJsonLd.tsx` emits `Article` + `ItemList`. A guide's `dateModified` is the
*oldest* check date among the reviews it ranks (and is omitted if any pick lacks a date), so one freshly
re-checked pick can't make the whole guide look current. A visible "Every pick checked since …
· How we review" line appears on guide and comparison heroes. The author box now links to methodology, about
and disclosure. We did **not** invent named authors. Fake personas are a known reputation risk and violate
Google's guidance.

**Finding from the verification build:** 81 of 106 reviews haven't been re-checked since before June 2026, and the
earbuds guide honestly shows "every pick checked since November 2022". **This is now the biggest content lever** (see
Part 4).

### Loop 3: AI agents and bots

**Shipped:**
- `robots.ts` keeps the default allow rule and explicitly lists the AI agents. This matters because
  **OAI-SearchBot** (inclusion in ChatGPT search) and **GPTBot** (model training) are separate bots, and many
  sites accidentally block search while trying to block training.
- `/llms.txt`: a compact Markdown map of guides, comparisons and every review with a one-line summary and rating,
  following llmstxt.org. Size: 153 lines. We skipped `llms-full.txt` because the full corpus is 1.6 MB and has
  no demonstrated benefit.
- `/feed.xml`: RSS 2.0 of the 50 most recently updated reviews, advertised via `<link rel="alternate">`. Feed
  readers, aggregators and some AI pipelines consume it.
- `/reviews.json`: a structured dataset (product, brand, category, rating, pros, cons, best for, skip if, price,
  dates, evidence level). It is easy for agents to cite, and it is a **linkable asset** for journalists and
  researchers. It deliberately avoids `/api/`, which `robots.txt` disallows.

### Loop 4: verify and refine

A static-export production build was inspected page by page:
- 157 HTML pages, **0 invalid JSON-LD blocks**.
- Types emitted: `Organization` and `WebSite` (all pages), `BreadcrumbList` (146), `Product` + `Review` (106),
  `Article` + `ItemList` (31).
- RSS validates with `xmllint`, and the related end-to-end specs pass (33/33).

**Refinements from this loop:**
1. The review author reused the Organization `@id` under a different name ("Verdict Hound Team"), which created
   two conflicting descriptions of the same entity. Fixed.
2. The guide note showed dates one day early, because of a UTC vs local-time mismatch. Fixed.
3. Titles were still long even after dropping the suffix, because the headlines themselves are long. Added an
   optional `seoTitle` frontmatter field (documented in `for-content-editors.md`).

---

## Part 3: AI-traffic techniques, ranked by evidence

| Technique | Evidence | Status |
| --- | --- | --- |
| Allow AI **search** bots (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Bingbot, Applebot) | **Proven**: required for inclusion | ✅ Done in code; **check Cloudflare** |
| Rank in Bing (ChatGPT search and Copilot rely heavily on Bing's index) | **Proven** | Needs Bing Webmaster Tools + IndexNow (IndexNow ✅) |
| Rank in Google (AI Overviews and AI Mode cite pages from Google's index) | **Proven** | Ongoing; Search Console now reports AI features |
| Answer-first structure: verdict, best for, skip if, specs table near the top | **Strong**: AI systems retrieve page passages and quote those that answer the question directly | ✅ Already in review template |
| Original data, measurements and comparison tables | **Strong**: unique facts get cited; generic text gets paraphrased without credit | Partial; expand in-house testing |
| Mentions on Reddit, forums, YouTube and other publishers | **Strong**: AI answers lean on these sources | External; see Part 4 |
| Structured data (`Product`/`Review`/`ItemList`) | **Moderate**: confirms facts, helps the classic results that feed AI | ✅ Done |
| RSS feed and JSON dataset | **Moderate**: proven for aggregators and as linkable assets | ✅ Done |
| `llms.txt` | **Speculative**: Google ignores it and no major AI vendor has committed to it | ✅ Done (cheap, harmless) |
| FAQ / HowTo schema for rich results | **Dead**: rich results were removed in 2026 | Not added |
| Mass-generating pages for AI queries | **Harmful**: scaled-content abuse policy | Avoid |

Allowing **GPTBot** / **Google-Extended** / **Applebot-Extended** is a *business decision*, not an SEO one. It
permits model training on the content. It doesn't affect search inclusion. We allowed them, matching the
site's goal of maximum reach. Wirecutter blocks them, and Future plc (Tom's Guide, TechRadar) blocks some.
Revisit if licensing becomes valuable.

---

## Part 4: External changes (owner actions; code can't do these)

### Do this week
1. **Cloudflare → AI Crawl Control / Bot Fight Mode / "Manage robots.txt":** confirm they are **off** or set to
   allow the search bots listed above. Cloudflare's managed robots.txt can prepend `Disallow` rules for AI bots
   and silently undo `app/robots.ts`. Verify with
   `curl -A "OAI-SearchBot" -I https://verdicthound.com/` (expect `200`) and by reading the live `/robots.txt`.
2. **Google Search Console:** verify the domain property (DNS), or set the repo variable
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Submit `https://verdicthound.com/sitemap.xml`.
3. **Bing Webmaster Tools:** import from Search Console, or set `NEXT_PUBLIC_BING_SITE_VERIFICATION`. Submit the
   sitemap. This is the most underrated step for ChatGPT and Copilot visibility.
4. **Validate the schema** on 3 sample URLs with Google's Rich Results Test and validator.schema.org after
   deploy.

### Do this month
5. **Refresh the stale reviews.** 81 of 106 reviews haven't been re-checked since before June 2026. Re-verify
   price, availability and successor models, then update `lastReviewed`. The guide dates update automatically.
   Re-add a year to guide titles **only** after a real refresh.
6. **Write `seoTitle`s** (≤60 chars) for the highest-impression reviews in Search Console.
7. **Add product images** for the 28 reviews without one, with licensing checked (see `data/image-candidates.json`).
8. **Named authors:** recruit or credit real reviewers, then add `/authors/<name>` pages with bio, credentials
   and photo. The schema already switches to `Person` when the frontmatter `author` is a real name.

### Ongoing (traffic beyond Google)
9. **Digital PR with the dataset:** pitch `/reviews.json` and the comparison tables (for example "We
   compared 50 power stations: real capacity vs claimed") to journalists, prepper/RV/van-life blogs and Reddit
   communities (r/SolarDIY, r/vandwellers, r/headphones), following each community's self-promotion rules.
10. **YouTube Shorts and Pinterest:** short runtime demos and comparison pins. These are high-intent channels for
    gear, and AI answers increasingly cite YouTube.
11. **Newsletter:** connect the existing form (hidden until an endpoint is configured) to collect repeat
    visitors you don't depend on search for.
12. **Monthly loop:** in Search Console, check queries with impressions but low CTR (fix titles), pages that
    rank 8–20 (improve content), AI Overviews data, and coverage errors. Log the changes in `SEO-GUIDE.md`.

---

## Part 5: What we'd do next (loop 5+)

- Measured-data tables per category (runtime tests, ANC dB reduction) with `Dataset` schema. This is how RTINGS
  ranks with almost no schema.
- Short "methodology box" on each review stating what was tested in-house vs sourced.
- Internal linking pass: each review links to its two closest rivals and the comparison page.
- `Offer` schema only once prices come from a live feed. Stale prices in structured data cause errors in
  Merchant listings.

---

## Files changed (reference)

- `lib/structured-data.ts`, `lib/agent-content.ts`, `components/seo/GuideJsonLd.tsx` (new)
- `app/llms.txt/route.ts`, `app/feed.xml/route.ts`, `app/reviews.json/route.ts` (new)
- `app/articles/[slug]/page.tsx`, `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `lib/site-metadata.ts`
- `components/Breadcrumb.tsx`, `components/article/AuthorBio.tsx`, `components/ComparisonArticle.tsx`,
  `components/PostMetadata.ts`, `lib/Posts.ts`
- 33 pages under `app/best/` (guide/comparison schema and date notes; stale years removed)
- `.github/workflows/nextjs.yml` (verification variables), `docs/SEO-GUIDE.md`, `docs/for-content-editors.md`
- `e2e/360-cameras-source.spec.ts`, `e2e/brand-source.spec.ts` (assertions updated for the `@graph` review schema)
