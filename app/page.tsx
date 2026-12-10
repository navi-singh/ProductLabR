import Link from 'next/link';
import type { Metadata } from 'next';
import getPostMetadata from '@/components/getPostMetadata';
import { OptimizedImage } from '@/components/OptimizedImage';
import { ReviewCard } from '@/components/ReviewCard';
import { ScoreBadge } from '@/components/ScoreBadge';
import { SectionLabel } from '@/components/SectionLabel';
import { TrendingReviews } from '@/components/TrendingReviews';
import { Newsletter } from '@/components/Newsletter';
import { Reveal } from '@/components/motion';
import AdBanner from '@/components/ads/AdBanner';
import { ADSENSE_CONFIG } from '@/lib/adsense-config';
import { getPostsByCategory } from '@/lib/Posts';
import {
  PUBLISHED_CATEGORIES,
  getCategoryByContentDir,
  isPublishedGuidePath,
} from '@/lib/taxonomy';
import { getComparisons } from '@/lib/comparisons';

const heroEnter =
  'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:ease-out motion-safe:fill-mode-both';

const staggerDelay = (index: number) => Math.min(index, 7) * 70;

const bestOfGuides = [
  { title: 'Best Hybrid Cameras', href: '/best/cameras/hybrid-cameras' },
  {
    title: 'Best Portable Power Stations',
    href: '/best/power-stations/portable-power-stations',
  },
  {
    title: 'Best Camping Power Stations',
    href: '/best/power-stations/camping-power-stations',
  },
  {
    title: 'Best Noise-Cancelling Headphones',
    href: '/best/headphones/best-noise-cancelling-headphones',
  },
  { title: 'Best OLED TVs', href: '/best/tvs/best-oled-tvs' },
  {
    title: 'Best Smartwatches',
    href: '/best/wearables/best-smartwatches',
  },
];

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

function scoreFromPost(post: ReturnType<typeof getPostMetadata>[number]): number | null {
  if (post.ratingBreakdown?.metrics.length) {
    return (
      post.ratingBreakdown.metrics.reduce((sum, metric) => sum + metric.score, 0) /
      post.ratingBreakdown.metrics.length
    );
  }
  return post.rating ? post.rating * 2 : null;
}

export default function Home() {
  const posts = getPostMetadata();
  const featured = posts[0];
  const recentPosts = posts.slice(1, 7);
  const comparisons = getComparisons();

  const featuredScore = featured ? scoreFromPost(featured) : null;
  const activeCategories = PUBLISHED_CATEGORIES.map((cat) => ({
    ...cat,
    count: getPostsByCategory(cat.contentDir).length,
  })).filter((cat) => cat.count > 0);

  return (
    <>
      {/* Editorial Authority Front-Page Lead Spread */}
      <section className="border-b border-neutral-200 py-8 lg:py-11">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p
              className={`${heroEnter} text-[11px] font-bold uppercase tracking-[0.14em] text-accent`}
            >
              Independent Tech Reviews · {posts.length} Live Products
            </p>
            <h1
              className={`${heroEnter} mt-3 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-neutral-900 motion-safe:delay-75 md:text-5xl`}
            >
              Evidence-first tech reviews for faster buying decisions.
            </h1>
            <p
              className={`${heroEnter} mt-4 max-w-xl text-base leading-relaxed text-neutral-500 motion-safe:delay-150 sm:text-lg`}
            >
              Verdict Hound turns manufacturer specs, independent benchmark data, and real-world
              trade-offs into clear buy-or-skip recommendations.
            </p>
            <div className={`${heroEnter} mt-6 flex flex-wrap gap-3 motion-safe:delay-200`}>
              <Link
                href="/best"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
              >
                Browse buying guides
              </Link>
              <Link
                href="/methodology"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-neutral-300 bg-white px-5 text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-900"
              >
                How we score
              </Link>
            </div>
          </div>

          {featured && (
            <article className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
                    <span className="text-accent">Featured Review</span>
                    {featured.category && (
                      <>
                        <span className="text-neutral-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-neutral-500">
                          {getCategoryByContentDir(featured.category)?.shortName ??
                            featured.category}
                        </span>
                      </>
                    )}
                  </div>
                  {featuredScore !== null && (
                    <ScoreBadge score={featuredScore} size="sm" showLabel />
                  )}
                </div>

                {(featured.image || featured.productImage) && (
                  <Link
                    href={`/articles/${featured.slug}`}
                    className="group relative mt-4 block h-52 overflow-hidden rounded-lg border border-neutral-100 bg-white sm:h-60"
                  >
                    <div className="absolute inset-0 transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]">
                      <OptimizedImage
                        src={featured.image || featured.productImage}
                        alt={featured.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 46vw"
                        className="object-contain p-4"
                      />
                    </div>
                  </Link>
                )}

                <h2 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-neutral-900 sm:text-3xl">
                  <Link
                    href={`/articles/${featured.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {featured.title}
                  </Link>
                </h2>
                {featured.subtitle && (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                    {featured.subtitle}
                  </p>
                )}
                <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-4">
                  <span className="text-xs font-medium text-neutral-500">
                    {featured.date}
                  </span>
                  <Link
                    href={`/articles/${featured.slug}`}
                    className="text-sm font-semibold text-neutral-900 underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
                  >
                    Read full review →
                  </Link>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* Balanced Live Category Strip */}
        {activeCategories.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-neutral-200 pt-6 lg:grid-cols-4">
            {activeCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/best/${cat.slug}`}
                className="group flex items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 py-3 transition-all hover:border-neutral-300 hover:shadow-card-hover"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-neutral-900 group-hover:text-accent">
                    {cat.shortName}
                  </div>
                  <div className="mt-0.5 text-xs text-neutral-500">{cat.count} reviews</div>
                </div>
                <span className="text-sm text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                  →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-[7fr_3fr]">
        <div>
          <SectionLabel>Latest Reviews</SectionLabel>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {recentPosts.map((post, i) => (
              <Reveal key={post.slug} delay={staggerDelay(i)} className="grid">
                <ReviewCard post={post} />
              </Reveal>
            ))}
          </div>

          <div className="my-7">
            <AdBanner
              adSlot={ADSENSE_CONFIG.adSlots.homeBetweenCategories}
              adFormat="auto"
              className="mx-auto"
            />
          </div>

          <SectionLabel>Best Of Guides</SectionLabel>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {bestOfGuides
              .filter((guide) => isPublishedGuidePath(guide.href))
              .map((guide, i) => (
                <Reveal key={guide.href} delay={staggerDelay(i)} className="grid">
                  <Link
                    href={guide.href}
                    className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-card-hover"
                  >
                    <div>
                      <span className="type-label text-accent">Buying Guide</span>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-neutral-900 group-hover:text-accent">
                        {guide.title}
                      </h3>
                    </div>
                    <span className="mt-4 text-xs font-semibold text-neutral-700 group-hover:text-accent">
                      View top picks →
                    </span>
                  </Link>
                </Reveal>
              ))}
          </div>

          {comparisons.length > 0 && (
            <div className="mt-9">
              <div className="mb-3.5 flex items-baseline justify-between gap-3">
                <SectionLabel className="mb-0 flex-1">Head To Head</SectionLabel>
                <Link
                  href="/compare"
                  className="shrink-0 text-xs font-semibold text-accent hover:underline"
                >
                  All {comparisons.length} matchups &amp; compare tool →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Array.from(
                  new Map(
                    [
                      ...PUBLISHED_CATEGORIES.flatMap((cat) =>
                        comparisons.filter((c) => c.categorySlug === cat.slug).slice(0, 2),
                      ),
                      ...comparisons,
                    ].map((c) => [c.href, c]),
                  ).values(),
                )
                  .slice(0, 6)
                  .map((comparison, i) => (
                    <Reveal key={comparison.href} delay={staggerDelay(i)} className="grid">
                      <Link
                        href={comparison.href}
                        className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-card-hover"
                      >
                        <div>
                          <span className="type-label text-accent">{comparison.categoryName}</span>
                          <h3 className="mt-1.5 font-display text-lg font-semibold text-neutral-900 group-hover:text-accent">
                            {comparison.title}
                          </h3>
                          {comparison.summary && (
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                              {comparison.summary}
                            </p>
                          )}
                        </div>
                        <span className="mt-3 block text-xs font-semibold text-neutral-700 group-hover:text-accent">
                          Compare side by side →
                        </span>
                      </Link>
                    </Reveal>
                  ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-5">
          <TrendingReviews />
          <AdBanner
            adSlot={ADSENSE_CONFIG.adSlots.sidebar}
            adFormat="rectangle"
            className="mx-auto"
          />
          <Newsletter />
        </aside>
      </div>
    </>
  );
}
