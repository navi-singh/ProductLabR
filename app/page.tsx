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
  { title: 'Best Hybrid Cameras', href: '/best/cameras/hybrid-cameras', icon: '📷', theme: 'blue' },
  {
    title: 'Best Portable Power Stations',
    href: '/best/power-stations/portable-power-stations',
    icon: '⚡',
    theme: 'orange',
  },
  {
    title: 'Best Camping Power Stations',
    href: '/best/power-stations/camping-power-stations',
    icon: '🏕️',
    theme: 'green',
  },
  {
    title: 'Best Noise-Cancelling Headphones',
    href: '/best/headphones/best-noise-cancelling-headphones',
    icon: '🎧',
    theme: 'blue',
  },
  { title: 'Best OLED TVs', href: '/best/tvs/best-oled-tvs', icon: '📺', theme: 'orange' },
  {
    title: 'Best Smartwatches',
    href: '/best/wearables/best-smartwatches',
    icon: '⌚',
    theme: 'green',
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

  return (
    <>
      <section className="-mx-4 bg-gradient-to-b from-primary-lightest via-neutral-50 to-neutral-50 px-4 py-10 sm:-mx-6 sm:px-6 lg:py-14">
        <div className="max-w-4xl">
          <div
            className={`${heroEnter} inline-flex items-center gap-2 rounded bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-primary shadow-sm ring-1 ring-neutral-200`}
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            Independent tech reviews
          </div>
          <h1
            className={`${heroEnter} mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-neutral-900 motion-safe:delay-75 md:text-6xl`}
          >
            Evidence-first tech reviews for faster buying decisions.
          </h1>
          <p
            className={`${heroEnter} mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600 motion-safe:delay-150`}
          >
            Verdict Hound turns manufacturer specs, independent test data, and real-world trade-offs
            into clear recommendations across the categories below.
          </p>
          <div className={`${heroEnter} mt-6 flex flex-wrap gap-3 motion-safe:delay-200`}>
            <Link
              href="/best"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-bold text-white hover:bg-accent/90"
            >
              Browse buying guides
            </Link>
            <Link
              href="/methodology"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-primary px-5 text-sm font-bold text-primary hover:bg-primary hover:text-white"
            >
              How we score
            </Link>
          </div>
        </div>
      </section>

      {featured && (
        <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 shadow-featured lg:p-6">
          <div
            className={`grid gap-6 ${featured.image || featured.productImage ? 'lg:grid-cols-[1.05fr_0.95fr]' : ''}`}
          >
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                  Featured review
                </span>
                {featured.category && (
                  <span className="type-label text-neutral-500">
                    {getCategoryByContentDir(featured.category)?.shortName ?? featured.category}
                  </span>
                )}
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-neutral-900 md:text-4xl">
                {featured.title}
              </h2>
              {featured.subtitle && (
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
                  {featured.subtitle}
                </p>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-4">
                {featuredScore !== null && <ScoreBadge score={featuredScore} size="lg" showLabel />}
                <Link
                  href={`/articles/${featured.slug}`}
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark"
                >
                  Read full review →
                </Link>
              </div>
            </div>

            {(featured.image || featured.productImage) && (
              <div className="group relative h-64 overflow-hidden rounded-xl border border-neutral-200 bg-gradient-to-br from-primary-lightest to-neutral-50 md:h-80">
                <div className="absolute inset-0 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]">
                  <OptimizedImage
                    src={featured.image || featured.productImage}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-5"
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[7fr_3fr]">
        <div>
          <SectionLabel>Latest Reviews</SectionLabel>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {recentPosts.map((post, i) => (
              <Reveal key={post.slug} delay={staggerDelay(i)} className="grid">
                <ReviewCard post={post} />
              </Reveal>
            ))}
          </div>

          <div className="my-6">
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
              .map((guide, i) => {
                const tintClass =
                  guide.theme === 'orange'
                    ? 'bg-amber-50'
                    : guide.theme === 'green'
                      ? 'bg-green-50'
                      : 'bg-primary-lightest';
                const badgeClass =
                  guide.theme === 'orange'
                    ? 'bg-amber-50 text-accent'
                    : guide.theme === 'green'
                      ? 'bg-green-50 text-success'
                      : 'bg-primary-lightest text-primary';

                return (
                  <Reveal key={guide.href} delay={staggerDelay(i)} className="grid">
                    <Link
                      href={guide.href}
                      className="state-layer relative overflow-hidden rounded-xl border border-neutral-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
                    >
                      <div
                        className={`pointer-events-none absolute right-0 top-0 h-16 w-16 rounded-bl-[70px] rounded-tr-xl ${tintClass} opacity-80`}
                      />
                      <span className="text-2xl">{guide.icon}</span>
                      <h3 className="type-title mt-2 text-neutral-900">{guide.title}</h3>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="type-label text-neutral-400">Buying guide</span>
                        <span className={`type-label rounded-full px-2 py-0.5 ${badgeClass}`}>
                          View picks →
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
          </div>

          {comparisons.length > 0 && (
            <div className="mt-8">
              <SectionLabel>Head To Head</SectionLabel>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {comparisons.slice(0, 4).map((comparison, i) => (
                  <Reveal key={comparison.href} delay={staggerDelay(i)} className="grid">
                    <Link
                      href={comparison.href}
                      className="rounded-xl border border-neutral-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
                    >
                      <span className="type-label text-neutral-400">{comparison.categoryName}</span>
                      <h3 className="type-title mt-1 text-neutral-900">{comparison.title}</h3>
                      <span className="type-label mt-2 block text-primary">Compare →</span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <TrendingReviews />
          <AdBanner
            adSlot={ADSENSE_CONFIG.adSlots.sidebar}
            adFormat="rectangle"
            className="mx-auto"
          />
          <Newsletter />
          <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-featured">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">
              Categories
            </h3>
            <div className="space-y-1">
              {PUBLISHED_CATEGORIES.map((cat) => {
                const catPosts = getPostsByCategory(cat.contentDir);
                if (catPosts.length === 0) return null;
                return (
                  <Link
                    key={cat.slug}
                    href={`/best/${cat.slug}`}
                    className="block rounded-md bg-primary-lightest/70 px-3 py-2 text-sm text-neutral-600 hover:bg-primary-lightest hover:text-primary"
                  >
                    <span className="mr-1.5">{cat.icon}</span>
                    {cat.shortName}
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
