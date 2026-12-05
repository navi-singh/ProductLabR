# SEO and Discoverability Guide

How Verdict Hound gets found: search engines, AI answers, and communities. Part 1 explains the concepts, Part 2
records where the live site stands, and Part 3 is the ordered plan to get launch-ready.

Verdict Hound is an affiliate product-review site, one of the most competitive areas of search. Google has
dedicated ranking systems for product reviews and gives a strong advantage to established, trusted publishers.
Technical hygiene is necessary but not enough on its own. Evidence, trust and links decide rankings.

---

## Part 1 — Key concepts

### 1. Crawling and indexing

Search engines must be able to find, fetch and store every page you want ranked.

- Verify the domain in **Google Search Console** and **Bing Webmaster Tools** (Bing's index also powers DuckDuckGo,
  Yahoo and several AI assistants). Submit `sitemap.xml` to both.
- Give every page exactly one canonical HTTPS URL. The sitemap, canonical tag, Open Graph URLs and JSON-LD must all
  agree, including the trailing slash.
- Redirect every variant (`http://`, `www.`) to the canonical host with a 301 redirect.
- Duplicate or merged pages should point to the surviving page (canonical or 301), not compete with it.
- Avoid orphan pages: every review should be reachable within about 3 clicks through category hubs, `/best` guides
  and related-review links.
- Use **IndexNow** (Bing and Yandex) to announce new or changed URLs immediately.
- Monitor Search Console's *Pages* report for "Discovered – currently not indexed" and "Crawled – currently not
  indexed". Both usually mean Google sees the pages but considers them low value.

### 2. Product-review quality (the biggest lever)

Google's reviews system rewards reviews that:

- show **first-hand evidence**: original photos, measurements, test data, time-in-use;
- explain **what makes a product different** from competitors, not just restate specs;
- give **quantitative comparisons** (runtime, charge time, weight versus capacity);
- cover pros, cons, who it is for and who should skip it;
- link to **more than one seller**.

It demotes pages that rephrase manufacturer specs or other reviews, especially at scale ("scaled content abuse").
Never claim hands-on testing that did not happen. Where testing is not first-hand, say whose data it is and add
genuine analysis.

### 3. Trust (E-E-A-T)

E-E-A-T stands for Experience, Expertise, Authoritativeness and Trust. Google's quality raters look for it, and it
feeds the ranking systems indirectly.

- Named authors with bio pages, credentials and a byline on every review (`Person` schema).
- An About page, a methodology page, an affiliate disclosure and a privacy policy (all exist).
- A **contact route** (email or form) and a corrections policy.
- Honest dates: `datePublished` when first published, `dateModified` only for real updates.
- Cited, non-competitor sources.

### 4. Search intent and topical authority

- Target what buyers actually search: "best X for Y", "X vs Y", "is X worth it", "X alternatives",
  "X review", "how long will X run a fridge".
- Match the page type to the intent: listicle for "best", head-to-head table for "vs", deep review for model names.
- Build **topic clusters**: a hub (`/best/power-stations`) linking to reviews, comparisons and buying guides, each
  linking back to the hub and to each other.
- Go deep in a few categories before going wide. Hidden categories should stay hidden until they meet the bar.

### 5. On-page fundamentals

- A unique `<title>` (about 50–60 characters) with the main query near the start.
- A unique meta description (about 140–160 characters) written to earn the click.
- One `<h1>`, then a logical `<h2>`/`<h3>` outline.
- Descriptive internal link text ("EcoFlow Delta 3 review", not "click here").
- Every review has a real product image with alt text and an `og:image`.
- Clean, short, stable slugs. Never change a slug without a redirect.

### 6. Structured data

Schema markup makes pages eligible for rich results (stars, prices, breadcrumbs) and helps AI systems parse them.

| Page | Schema |
| --- | --- |
| Review | `Review` with `itemReviewed: Product`, `reviewRating` (`bestRating: 5`, `worstRating: 1`), `author: Person` |
| Best-of guide | `ItemList` of products, plus `Article` |
| Every page | `BreadcrumbList`, `Organization` (with `logo`) |
| FAQ sections | `FAQPage` (Google shows these rarely, but AI systems use them) |

Validate with Google's Rich Results Test and watch Search Console's *Enhancements* reports.

### 7. Page experience and speed

- Core Web Vitals targets (75th percentile of real users): LCP ≤ 2.5 s (load time of the main content), INP ≤ 200 ms
  (response to a tap or click), CLS ≤ 0.1 (layout shift).
- Reserve space for ads and the consent banner so they don't shift the layout.
- Serve sized WebP/AVIF images, lazy-load images below the fold, and never lazy-load the main image.
- Mobile-first: Google indexes the mobile rendering.

### 8. Freshness

- Refresh prices, availability and successor models on a schedule.
- Update best-of guides each season and around Prime Day, Black Friday and new launches.
- Show an honest "Updated" date and set `dateModified` when the content materially changes.
- Retire or redirect reviews of discontinued products rather than leaving stale pages.

### 9. Backlinks and authority

New domains rank slowly without links from relevant, trusted sites.

- **Linkable assets**: original data such as runtime tables, charge-curve charts, a "real usable capacity" dataset,
  calculators like the solar sizing tool.
- **Digital PR**: pitch data stories ("we compared 70 power stations: advertised versus usable capacity").
- **Expert-source platforms** (HARO-style) for quotes in news articles.
- Partnerships with camping, overlanding, van-life and prepper communities.
- Never buy links or join link schemes. It risks a manual penalty.

### 10. Channels beyond Google

- **Reddit and forums** (r/SolarDIY, r/vandwellers, r/headphones, r/actioncam): answer questions helpfully and link
  only when it genuinely answers the question.
- **Pinterest**: strong for products and buying guides.
- **YouTube Shorts / TikTok**: short comparisons that drive brand searches.
- **Newsletter**: owned audience, not dependent on algorithms (needs a real endpoint).
- **Bing**: often underestimated; easy wins after verification.

### 11. AI search

AI search means Google AI Overviews, ChatGPT search, Perplexity and Copilot.

- Put a direct, quotable verdict near the top ("Best for X because Y").
- Use comparison and spec tables, clear headings and FAQs, so content splits cleanly into passages.
- Attribute facts to sources; AI systems favour verifiable claims.
- Decide which AI crawlers to allow in `robots.txt` (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`,
  `ClaudeBot`). Allowing search-oriented bots enables citations.
- Strong Bing indexing helps, because several assistants use it.

### 12. Measurement

- **Search Console**: impressions, clicks, click-through rate and average position per query and page; indexing
  coverage.
- **GA4**: engagement, scroll depth, outbound affiliate clicks (event per retailer link).
- **Monthly loop**: improve pages ranking in positions 8–20 first (the fastest wins), rewrite titles on pages with
  high impressions and low click-through, and prune or merge pages with no impressions after 3–6 months.

---

## Part 2 — Current state (audited 2026-11-18, updated 2026-12 after the SEO/AI-traffic pass; see [SEO-AI-TRAFFIC-PLAYBOOK.md](./SEO-AI-TRAFFIC-PLAYBOOK.md))

| Area | Status | Evidence |
| --- | --- | --- |
| Canonical tag | ✅ HTTPS | `<link rel="canonical" href="https://verdicthound.com/...">` |
| Sitemap / robots / OG / JSON-LD URLs | ✅ Fixed in code | Were `http://`; the workflow now sets `NEXT_PUBLIC_SITE_URL` to `https://verdicthound.com` |
| HTTP → HTTPS redirect | ✅ | `http://verdicthound.com` returns `301` to `https://` |
| `www.` host | ✅ | `https://www.verdicthound.com` returns `301` to the apex |
| Sitemap coverage | ✅ | 139 URLs, derived from routes and published categories |
| Review structured data | ✅ | `Product` with nested `Review` (brand, `positiveNotes`/`negativeNotes`, `dateModified`), `BreadcrumbList`, site `Organization`/`WebSite` graph; built in `lib/structured-data.ts` |
| Guide / comparison structured data | ✅ | `Article` + `ItemList` with `dateModified` derived from the linked reviews (`components/seo/GuideJsonLd.tsx`) |
| Author pages / `Person` schema | ⚠️ Partial | Organization authorship with methodology/about/disclosure links in every author box; named authors still needed (*owner*) |
| Contact route | ✅ Added | `/contact`, linked from footer and About; *owner*: route `contact@verdicthound.com` |
| About / methodology / disclosure / privacy | ✅ | Pages exist |
| Default OG image, logo | ✅ | `og-default.png` and logo served |
| Per-review images | ⚠️ | 22 public reviews still lack a product image; the image candidates need license and attribution review before publication (see `data/image-candidates.json`) |
| Retailer links | ⚠️ | 15 official manufacturer links added; 17 public reviews still have only search links (official pages blocked, redirected or discontinued) |
| Competitor citations | ✅ Mostly | Competitor retailer link removed; one attributed measurement citation remains (Pecron F1000) |
| Analytics | ✅ | GA4 installed, consent mode v2 |
| Search Console / Bing verification | ⚠️ Ready | Meta tags emitted when `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` repo variables are set (*owner*) |
| `/learn` | ✅ Hidden | Removed from navigation and sitemap, `noindex` |
| `llms.txt`, RSS, JSON dataset | ✅ Added | `/llms.txt`, `/feed.xml`, `/reviews.json` (cheap; `llms.txt` has no proven ranking effect) |
| AI crawler policy | ✅ | `app/robots.ts` explicitly allows AI search and assistant agents; confirm Cloudflare does not override it (*owner*) |
| In-body outbound links | ✅ Fixed | `nofollow`, or `sponsored` when affiliate-tagged (P1-14) |
| IndexNow | ✅ Added | Key file in `public/`; `scripts/indexnow.mjs` runs after each deploy |

**Root cause of the HTTP URLs:** `.github/workflows/nextjs.yml` sets `NEXT_PUBLIC_SITE_URL` from
`steps.pages.outputs.base_url`. GitHub Pages reports `http://` because HTTPS is terminated by Cloudflare in front
of Pages.

---

## Part 3 — Launch-readiness plan

### Phase 0 — Technical foundation (do first, days)

1. Set `NEXT_PUBLIC_SITE_URL: https://verdicthound.com` explicitly in the Pages workflow, so the sitemap, robots,
   OG and JSON-LD use HTTPS.
2. In Cloudflare, turn on **Always Use HTTPS** and add a redirect rule `www.verdicthound.com/*` →
   `https://verdicthound.com/$1` (301).
3. Fix `worstRating` to `1` (P1-18) and re-validate a review with the Rich Results Test.
4. Verify the domain in Google Search Console and Bing Webmaster Tools using DNS TXT records, then submit
   `https://verdicthound.com/sitemap.xml`.
5. Add IndexNow pings for changed URLs on deploy (Bing also supports importing from Search Console).

### Phase 1 — Trust and completeness (1–2 weeks)

1. Add a contact page and a corrections policy (P1-16).
2. Add author bio pages, bylines and `Person` schema; link authors from the methodology page.
3. Fill missing product images and `og:image` tags (P1-5, P1-7).
4. Replace retailer search links with direct product links, adding a second seller where possible (P1-8).
5. Remove competitor-site citations or replace them with primary sources (P1-15).
6. Fill or hide `/learn` (P1-11).

### Phase 2 — Content that can rank (ongoing)

1. Pick one beachhead cluster: **portable power stations** (72 reviews).
2. Add original, quantitative evidence to the top reviews: usable capacity, charge times, a runtime-versus-load
   table, with clear sourcing.
3. Publish "X vs Y" pages for the most-compared pairs and "best for" guides (camping, home backup, van, CPAP).
4. Strengthen internal links: hub ↔ reviews ↔ comparisons ↔ calculators.
5. Add a short "Verdict" and "Who should buy / skip" block at the top of every review.

### Phase 3 — Promotion (after Phase 0–1)

1. Ship one linkable data asset (for example, advertised versus usable capacity across all tested stations) and
   pitch it to outdoor, tech and preparedness publications.
2. Start community participation on the relevant subreddits and forums, and Pinterest boards per guide.
3. Connect the newsletter endpoint and add signup to guides.
4. Decide the AI-crawler policy in `app/robots.ts`.

### Phase 4 — Measure and iterate (monthly)

1. Review Search Console: indexing coverage, top queries, positions 8–20, low click-through titles.
2. Track affiliate outbound clicks per page in GA4.
3. Refresh prices and best-of guides; retire discontinued products.
4. Expand to the next category only when the current cluster earns steady impressions.
