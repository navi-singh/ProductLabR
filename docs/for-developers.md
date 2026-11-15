# For Developers

Everything you need to be productive in this repo: setup, mental model, conventions, and where the bodies are buried.

## Quick start

```bash
# Install
npm ci

# Develop (localhost:3000, fast refresh)
npm run dev

# Validate before pushing
npm run test:build      # lint + type-check + production build

# Browser-only regressions (click targets, prod image paths)
npm run test:e2e
npm run test:e2e:prod

# Format & lint
npm run lint:fix
npm run format
```

Copy `.env.example` → `.env.local` for AdSense / GA env vars (placeholders are fine for local dev).

## Mental model

The site is a **content-driven, statically-rendered Next.js App Router app**.

```
posts/*.md  ──►  lib/Posts.ts  ──►  app/**/page.tsx (RSC)  ──►  static HTML  ──►  GitHub Pages
                        ▲
                        │
                  React.cache() so a single
                  build pass reads each file once
```

No database. No runtime API. The build is the database.

## Repo tour

```
app/                    Next.js App Router routes
├── layout.tsx          Root layout — Header, TrustBar, main, Footer, MobileBottomNav
├── page.tsx            Home — hero, 2/3-col ReviewCard grid, Best Of guide cards, sidebar
├── articles/[slug]/    Individual reviews (SSG, generateStaticParams)
├── best/               Category hub + verticals + sub-categories + compare pages
├── sitemap.ts          Auto-generated sitemap
└── robots.ts           Auto-generated robots.txt

components/             ~32 components (see reference/components.md for the catalog)
├── TrustBar.tsx        RSC — trust signals strip shown below header on all pages
├── MobileBottomNav.tsx 'use client' — persistent bottom nav bar + slide-up category sheet
├── article/            Article-specific (specs, pros/cons, score card, etc.)
└── ads/                AdBanner, ResponsiveAd

lib/                    Pure helpers, no React
├── Posts.ts            getPostBySlug, getAllPostSlugs, getPostsByCategory
├── nav-categories.ts   Shared NAV_CATEGORIES array + NavCategory interface (used by Header + MobileBottomNav)
├── power-station-data.ts  Typed filters for the power-stations vertical
├── markdown.ts         marked + Tailwind class injection
├── articleUtils.ts     calculateOverallScore, scoreToStarRating, formatArticleDate
├── adsense-config.ts   Ad slot IDs + shouldShowAds() gate
├── utils.ts            cn(), isSafeUrl()
└── icons.tsx           Feature-flag icons (solar, RV, CPAP, ...)

posts/                  Markdown content — the source of truth
└── <category>/<slug>.md

styles/                 global.css + theme.css (CSS variables)
public/                 Static assets
scripts/                Build/research/editorial utilities
```

## Routing conventions

- Routes are defined by **folder structure** under `app/` (App Router).
- **Dynamic segments** use `[param]` folders. Article routes pre-render at build time via `generateStaticParams()`.
- **Static export** means *every* dynamic route must enumerate its params at build time. There is no runtime fallback.
- For pages that the harness might try to render dynamically, we pin them with `export const dynamic = 'force-static'` (see `sitemap.ts`, `robots.ts`).
- Per-article revalidation: `export const revalidate = 86400` (24h). This is moot on Pages but kept for forward-compat with Vercel.

See [reference/routes.md](./reference/routes.md) for the complete route map.

## Data layer

Read [`lib/Posts.ts`](../lib/Posts.ts) first. The contract:

```ts
getPostBySlug(slug)       // → { metadata, content }
getAllPostSlugs()         // → string[]   (for generateStaticParams)
getPostsByCategory(cat)   // → Post[]     (sorted newest first)
getCategoryDisplayName(slug) // → "Portable Power Stations"
```

All readers are wrapped in `React.cache()`. Within a single build pass, a file is parsed once even if 10 pages request it.

For typed vertical-specific filtering, see `lib/power-station-data.ts` — this is the **pattern to copy** for new verticals. It exposes:

```ts
getAllPowerStations()                // PowerStationEntry[]
getStationsByFeature("30a-rv")
getStationsUnderPrice(500)
getStationsBySlugs(["ecoflow-delta-3-plus", "anker-solix-c1000"])
getQuickPicks(entries)               // { bestOverall, bestValue, budgetPick }
```

## Trending section

The homepage sidebar reads a build-time snapshot at `data/trending.json`. There is
no runtime counter, so the site stays fully static.

```bash
npm run trending -- --from-json ga4-export.json            # dry run, prints the ranking
npm run trending -- --from-json ga4-export.json --execute  # writes data/trending.json
```

Input rows are `{ path | slug, views, priorViews }`; anything else is ignored. The
export can come from GA4, Search Console, or any other source — the ranking does
not care.

Ranking is **growth, not raw pageviews**: `(views - priorViews) / (priorViews + 20)`.
An evergreen review would win a raw-views ranking every single week, which tells a
returning reader nothing. The smoothing constant and a `--min-views` floor stop a
review going from 3 views to 9 from topping the chart.

`components/TrendingReviews.tsx` renders the "Trending" heading **only** when the
snapshot is present, under `MAX_SNAPSHOT_AGE_DAYS` old, and resolves at least
`MIN_TRENDING_ITEMS` live reviews. Otherwise it falls back to `LatestReviews`
("Recently Published"). This is deliberate: the widget previously displayed the five
newest posts under a "Trending" heading, claiming a popularity signal that was never
measured. Do not reinstate the label without data behind it.

If no snapshot is committed, the fallback is what ships — which is the correct
behaviour, not a bug.

## Content & frontmatter

Every review is a markdown file with YAML frontmatter. Full schema lives at [reference/content-schema.md](./reference/content-schema.md). The minimum-viable shape:

```yaml
---
title: "EcoFlow Delta 3 Plus"
date: "2026-04-10"
price: "$999"
productImage: "https://..."
specs:
  Capacity: "1024 Wh"
  AC Output: "1800 W"
pros: ["Fast charging", "App control"]
cons: ["Heavy"]
retailerLinks:
  Amazon: "https://www.amazon.com/..."
ratingBreakdown:
  metrics:
    - { name: "Performance", score: 9 }
    - { name: "Value", score: 8 }
---

Body markdown here.
```

Markdown is rendered through `lib/markdown.ts` which:
1. Runs `marked` with GFM + line breaks.
2. Strips inline HTML (XSS hardening).
3. Regex-injects Tailwind classes onto headings/links/code/etc.

If you find yourself wanting MDX, push back — `marked` keeps content authorable by non-developers.

## Editorial quality tooling

The editorial audit and QA gate live in `scripts/editorial/`:

```bash
npm run editorial:audit
npm run editorial:audit -- --category tvs --limit 10
npm run editorial:report
npm run editorial:qa -- posts/<category>/<slug>.md
npm run editorial:fix-links
npm run images:report
npm run images:discover -- --category <category>
npm run images:promote
npm run images:ingest
npm run images:place
```

`editorial:qa` exits non-zero on blocking failures, so it can be wired into CI once the content backlog clears. The rubric is intentionally a **floor**, not a craft score: a high score only says measurable gates passed. For details, see [reference/editorial-quality-toolchain.md](./reference/editorial-quality-toolchain.md).

## Product image ingestion

Product imagery is manifest-driven. Add approved HTTPS image URLs to `data/product-images.json`, then run `npm run images:ingest`. The script downloads the image, stores it under `public/images/posts/<category>/<slug>/`, updates `image` and `productImage`, and records `imageCredit`, `imageSource`, and `imageLicense`.

Use `npm run images:report` before and after ingestion to track reviews with no product image or pointing at missing local files. The workflow deliberately avoids search-engine scraping, retailer-page scraping, or unreviewed third-party download tools; the only pages it reads are manufacturer product pages and Wikimedia Commons.

### Backfilling more photos per review

Each review targets 5 product images and should have at least 3 (hero, gallery and inline images all count). The policy lives in `scripts/images/lib/image-policy.js`: at most one lifestyle shot, source images at least 800px on the long edge, and output as metadata-stripped WebP no wider than 1600px and around 300KB. The editorial QA gate reports a `product_images` check against `GATES.minImages`; it stays advisory until `enforceImageMinimum` is turned on in `scripts/editorial/config.js`.

The backfill runs in five steps:

1. **Discover**: `npm run images:discover -- --category <category>` (or `--slug <slug>`) writes candidates for reviews below the minimum to `data/image-candidates.json`. Sources are freely licensed Wikimedia Commons files and the manufacturer's own product page, read through Shopify `<page>.json`, Product JSON-LD or `og:image`. Retailer links are never used. When a review's links do not point at a usable manufacturer page, add one to `data/image-source-pages.json` or pass `--url <page> --slug <slug>`. `--candidates <file>` lets several curators work on separate files.
2. **Curate**: by hand, per candidate, set `approved: true`, `kind` (`product` or `lifestyle`) and a descriptive `alt`. Optionally set `role: "main"` on the preferred hero. Reject sale badges, text overlays, infographics, other models and other regions' variants when a local one exists. Re-running discovery keeps this curation.
3. **Promote**: `npm run images:promote` validates approved candidates (alt text, provenance, https, lifestyle cap, target count) and appends them to `data/product-images.json` with `main`/`angleN` roles.
4. **Ingest**: `npm run images:ingest -- --category <category>` downloads and processes the images. It rejects low-resolution sources, byte-identical copies of any image on the site and near-duplicates (a background-trimmed difference hash) within the same review.
5. **Place**: `npm run images:place` inserts every gallery image into the review body, spread across the eligible H2 sections (never the introduction, verdict or FAQ) with an attribution caption. Article pages render no separate gallery strip, so unplaced images would not be shown; the e2e suite fails if any are left.

When a review cannot reach the minimum (discontinued product, no clean images), record the reason in `data/image-exceptions.json`. `images:report` and the QA gate then treat it as flagged instead of failing. `e2e/image-pipeline.spec.ts` covers the pipeline logic and the backfilled categories.

Additional angle photos of the same product use extra manifest entries with a non-`main` `role` (e.g. `"angle2"`). These are appended to a `gallery` frontmatter array, instead of overwriting `image`/`productImage`, and `images:place` then inserts them into the review body. Only source angle photos confirmed to show the exact reviewed model/generation.

## Styling

- **Tailwind CSS 3.4**, configured in `tailwind.config.ts`. Content paths cover `app/` and `components/`. `fontFamily.display` is registered, enabling the `font-display` utility for Playfair Display.
- **Design tokens** live as CSS variables in `styles/theme.css` (consumed via Tailwind's `theme.extend`). Don't hardcode colors — reach for `--primary`, `--accent`, `--neutral-*`.
- **Two fonts**: `--font-sans: Inter` (body), `--font-display: Playfair Display` (headings). Set exclusively via `next/font` in `app/layout.tsx` — do not re-declare `--font-display` in CSS (causes circular variable bug).
- **Type scale** — 5 roles defined as Tailwind component utilities in `styles/global.css`:

  | Class | Size / Weight | Use |
  |---|---|---|
  | `.type-display` | Playfair 32px / 800 | Hero headline, article `<h1>` |
  | `.type-headline` | Playfair 20px / 700 | Section headings |
  | `.type-title` | Inter 15px / 600 | Product names, card titles |
  | `.type-body` | Inter 14px / 400 | Descriptions, summaries, prose |
  | `.type-label` | Inter 11px / 600 uppercase | Badges, metadata, dates |

  Do not introduce new arbitrary `text-[Npx]` sizes — map to one of these 5 roles.

- **State layers** — `.state-layer` and `.state-layer-light` in `styles/global.css` implement MD3 hover/active interaction. Apply to any interactive card surface. Note: `overflow-hidden` is included — child `box-shadow` and overflow dropdowns will be clipped (see comment in `global.css`).
- **Article body** has bespoke prose styling in `.article-body` (see `styles/global.css`). Use it on any rendered-markdown container.

- **Motion** — shared primitives live in `components/motion/` (`Reveal`, `CountUp`, `AnimatedBar`, `useInView`, `prefersReducedMotion`). Keep pages as server components and wrap only the animated pieces.
  - Hidden start states (`[data-reveal]`, `[data-bar]` in `styles/global.css`) apply only under `html.motion`, which an inline script in `app/layout.tsx` adds when JavaScript runs and reduced motion is off. It removes the class after 4s if the motion runtime never loads.
  - `CountUp` renders the final value in an `sr-only` span and the animated copy as `aria-hidden`; tests that read numbers should read the accessible text.
  - A global `prefers-reduced-motion` rule shortens every CSS animation and transition; JS tweens must check `prefersReducedMotion()`.
  - `ReviewsExplorer` is the only Framer Motion user (layout animation and the sliding pill).

Designers' deeper take: [for-designers.md](./for-designers.md).

## Conventions

From `copilot-instructions.md` and observed practice:

- **TypeScript strict.** Prefer `interface` over `type`. No `enum` — use string literal unions.
- **Default to RSC.** Add `'use client'` only when a component needs state/effects/event handlers (e.g. `PowerStationQuiz`, `SearchBar`).
- **No `useEffect` for data.** Fetch in server components; pass props down.
- **Images:** prefer `OptimizedImage` (wraps `next/image`). Any local asset URL that reaches `next/image` must pass through `withBasePath()` from `lib/basePath.ts`; production is served from `/ProductLabR`.
- **External URLs:** always run through `isSafeUrl()` in `lib/utils.ts` before rendering an href.
- **Class merging:** use `cn()` (clsx + tailwind-merge).
- **Component variants:** use `class-variance-authority` when you have ≥3 visual variants.
- **No emojis in code or comments** unless the user asks for them.
- **Comments** are for non-obvious *why*, not *what*. Skip them otherwise.

## Build, deploy, and CI

- **Build:** `npm run build` produces a static export in `./out/`.
- **CI:** `.github/workflows/nextjs.yml` runs on push to `main`. Steps: detect package manager → configure Pages → install → build → upload `./out/` → deploy.
- **Pages config injection:** `actions/configure-pages` injects the deployed `basePath`, `output: "export"`, and `images.unoptimized`. Do not hardcode those locally.
- **No Playwright in CI yet.** `npm run test:build` is still the build gate (lint + type-check + build). Run Playwright explicitly for UI changes.
- **Bundle analysis:** `npm run build:analyze` (sets `ANALYZE=true`).
- **Preview prod locally:** `npm run preview` (build + start).

Full deploy notes: [`PRODUCTION.md`](../PRODUCTION.md).

## UI testing

Playwright covers bugs that jsdom and static checks cannot see: painted-over click targets and production-only asset URLs.

```bash
npm run test:e2e          # local next dev, port 3100
npm run test:e2e:prod     # deployed GitHub Pages site under /ProductLabR
npm run test:e2e:ui
npm run test:e2e:headed
npm run test:e2e:report
```

Use production mode when touching local image paths, `withBasePath()`, `next/image` call sites, or deploy config. Local dev has no `/ProductLabR` basePath and cannot catch those failures. See [reference/playwright-e2e.md](./reference/playwright-e2e.md).

## Working with ads

- All ad placement goes through `<AdBanner adSlot="..." adFormat="..." />`.
- Slots are typed via `ADSENSE_CONFIG` in `lib/adsense-config.ts`. Add a new slot there before referencing it.
- `shouldShowAds()` gates rendering: dev shows a labeled placeholder; prod shows real ads only when `NEXT_PUBLIC_GOOGLE_ADSENSE_ID` is set to a real `ca-pub-...` value.
- The build emits a **warning** (not an error) if the env var is missing. Don't tighten this back to an error or CI will fail on forks.

## Working with affiliate links

- Outbound retailer links must be real `<a href>` anchors. They were once
  `<button onClick={window.open(...)}>`, which meant crawlers could not follow
  them and there was nowhere to attach a `rel`, so monetized links went
  undisclosed to search engines.
- Tag every retailer URL through `withAffiliateTag()` and set `rel` from
  `affiliateRel()` (both in `lib/affiliate.ts`). Do not hand-write either.
- Partner IDs come from `NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG` and
  `NEXT_PUBLIC_IMPACT_PUBLISHER_ID`. **Never hardcode a partner ID.** With none
  configured, links stay untagged and `affiliateRel()` returns `nofollow`
  instead of `sponsored`, so the site never implies revenue it cannot earn.
- `/disclosure` and `/methodology` describe this arrangement. If you change how
  tagging works, change those pages in the same commit — they are a promise to
  the reader, not marketing copy.

## Price visibility rule

Prices are **not rendered on cards**. They appear only on individual article/review pages. This is intentional — cards will eventually carry "Check Price →" affiliate links instead. When building new card components, do not surface `price` from frontmatter.

`buyUrl` is retained as an optional prop on `RankedProductCard` (prefixed `_buyUrl` in destructuring to satisfy ESLint) for future wiring — do not remove it.

## Mobile navigation

The site has two navigation layers:

- **Desktop (md+):** Sticky `<Header>` with logo, `NAV_LINKS`, `<CategoryDropdown>`, `<SearchBar>`.
- **Mobile (< md):** `<MobileBottomNav>` — a fixed bottom bar (Home · Best Of · Search · Categories) + a slide-up category sheet. The hamburger menu is gone.

Both share the `NAV_CATEGORIES` array from `lib/nav-categories.ts`. Add new top-level categories there; they appear in both the desktop dropdown and the mobile sheet automatically.

`<main>` in `layout.tsx` has `pb-16 md:pb-0` to prevent content from hiding behind the bottom bar on mobile.

## Local-dev gotchas

| Symptom | Cause / Fix |
|---|---|
| New image domain 403s | Add it to `images.remotePatterns` in `next.config.mjs` |
| Local image works in dev but 404s on GitHub Pages | Missing `withBasePath()` on a root-relative local asset URL; run `npm run test:e2e:prod` |
| Pages build behaves differently from local config | `actions/configure-pages` injects `basePath`, static export, and unoptimized images at deploy time |
| Dependency behavior differs locally vs CI | The repo is npm-only: `package-lock.json` is the single lockfile and CI runs `npm ci`. Do not add a `yarn.lock` — the workflow prefers yarn when it exists, and yarn v1 ignores npm `overrides`, so security pins would stop reaching production |
| A review shows no product image | Expected. Product imagery is a content gap: only 16 of 149 reviews have a licensed photo, and the rest deliberately render no image rather than a stand-in; separate from the basePath bug |
| Static export complains about a dynamic route | Add `generateStaticParams()`, or set `export const dynamic = 'force-static'` |
| AdSense placeholder shows in prod | Env var `NEXT_PUBLIC_GOOGLE_ADSENSE_ID` not set in the deploy environment |
| Stale build output | Delete `.next/` and `out/`, rebuild |
| Slug not found at runtime | The slug isn't in `posts/<category>/`, or has invalid characters (must match `/^[a-z0-9]+(?:[_-][a-z0-9]+)*$/i`) |

## Branching & PR conventions (user preference)

From `~/.claude/rules/preferences.md`:

- Branch names: `nmehrok/<camelCaseDescription>`, e.g. `nmehrok/addPowerStationQuiz`.
- PRs created in **draft mode** (`gh pr create --draft`).
- PR body must have **Summary** (1–2 sentence prose), **Details** (bullets grouped by area), **Testing Done** (checkboxes).
- Don't auto-push after fixing review issues — wait for approval.

## Adding a new sub-category page (worked example)

The power-station expansion is the reference implementation. To add a new one:

1. Ensure source data has the filter field (e.g. add `features: ["my-tag"]` to relevant reviews).
2. Add a filter to `lib/power-station-data.ts` (or its equivalent for your vertical).
3. Copy an existing page directory under `app/best/power-stations/` and adapt:
   - Hero (title, description, tag pills, gradient class).
   - `<QuickPicks />` fed by `getQuickPicks(filtered)`.
   - Ranked list mapping `filtered.map(...)` to `<RankedProductCard />`.
   - Unique buying-guide prose.
   - Sidebar with at least one cross-link.
4. Link the new page from the parent hub's category grid.
5. Add it to the relevant finder-quiz routing matrix (`PowerStationQuiz.getRoute`).
6. Run `npm run test:build` and verify the route in the build output.

## Where to go next

- **Architecture deep dive:** [architecture.md](./architecture.md)
- **Component catalog with props:** [reference/components.md](./reference/components.md)
- **Route map:** [reference/routes.md](./reference/routes.md)
- **Editorial quality tooling:** [reference/editorial-quality-toolchain.md](./reference/editorial-quality-toolchain.md)
- **Playwright E2E:** [reference/playwright-e2e.md](./reference/playwright-e2e.md)
- **Production checklist:** [`PRODUCTION.md`](../PRODUCTION.md)
