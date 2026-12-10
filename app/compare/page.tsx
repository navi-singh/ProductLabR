import type { Metadata } from 'next';
import Link from 'next/link';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { Breadcrumb } from '@/components/Breadcrumb';
import { InteractiveCompareBuilder } from '@/components/InteractiveCompareBuilder';
import { Newsletter } from '@/components/Newsletter';
import { ScoreBadge } from '@/components/ScoreBadge';
import { SectionLabel } from '@/components/SectionLabel';
import { getComparisons, type Comparison } from '@/lib/comparisons';
import { getAllComparableProducts } from '@/lib/head-to-head';
import { canonicalUrl } from '@/lib/site-url';
import { itemListJsonLd } from '@/lib/structured-data';
import { PUBLISHED_CATEGORIES } from '@/lib/taxonomy';

export const metadata: Metadata = {
  title: 'Head-to-Head Product Comparisons',
  description:
    'Side-by-side product comparisons from Verdict Hound. Compare any two reviewed power stations, headphones, action cameras, or 360 cameras against the same rubric.',
  alternates: { canonical: canonicalUrl('/compare') },
};

export default function ComparePage() {
  const comparisons = getComparisons();
  const products = getAllComparableProducts();

  const categorySummaries = PUBLISHED_CATEGORIES.map((cat) => ({
    slug: cat.slug,
    name: cat.shortName,
    count: products.filter((p) => p.categorySlug === cat.slug).length,
  })).filter((c) => c.count >= 2);

  const byCategory = PUBLISHED_CATEGORIES.map((cat) => ({
    slug: cat.slug,
    name: cat.shortName,
    href: `/best/${cat.slug}`,
    items: comparisons.filter((c) => c.categorySlug === cat.slug),
  })).filter((group) => group.items.length > 0);

  // Include any uncategorized comparisons if ever added
  const knownSlugs = new Set(byCategory.map((g) => g.slug));
  const otherItems = comparisons.filter((c) => !knownSlugs.has(c.categorySlug));
  if (otherItems.length > 0) {
    byCategory.push({
      slug: 'other',
      name: 'More Comparisons',
      href: '/best',
      items: otherItems,
    });
  }

  const listSchema = itemListJsonLd(
    'Head-to-Head Product Comparisons',
    '/compare',
    comparisons.map((c) => ({ name: c.title, href: c.href })),
  );

  return (
    <div className="min-h-screen bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Comparisons' }]} />

      {/* Editorial Masthead */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-12">
          <p className="type-label text-accent">
            Head to Head · {comparisons.length} Editorial Matchups
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-neutral-900 md:text-5xl">
            Two Products, One Clear Recommendation.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
            When two models look close on a spec sheet, we put their rubric scores, trade-offs, and
            real-world ownership limits side by side—or let you build your own matchup below.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-neutral-200 pt-4 text-xs">
            <span className="font-semibold text-neutral-500">Jump to category:</span>
            {byCategory.map((group) => (
              <a
                key={group.slug}
                href={`#compare-${group.slug}`}
                className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-semibold text-neutral-800 transition-colors hover:border-neutral-900 hover:bg-white"
              >
                {group.name} ({group.items.length})
              </a>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
        {/* Interactive Any-2-Product Compare Builder */}
        <InteractiveCompareBuilder
          products={products}
          categories={categorySummaries}
          publishedComparisons={comparisons.map((c) => ({
            href: c.href,
            title: c.title,
            leftSlug: c.leftSlug,
            rightSlug: c.rightSlug,
          }))}
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[7fr_3fr]">
          <main className="space-y-10">
            {byCategory.map((group) => (
              <section key={group.slug} id={`compare-${group.slug}`} className="scroll-mt-24">
                <div className="mb-4 flex items-baseline justify-between gap-3">
                  <SectionLabel className="mb-0 flex-1">{group.name} Matchups</SectionLabel>
                  <Link
                    href={group.href}
                    className="shrink-0 text-xs font-semibold text-accent hover:underline"
                  >
                    Best {group.name} guide →
                  </Link>
                </div>
                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {group.items.map((comparison: Comparison) => (
                    <li key={comparison.href}>
                      <Link
                        href={comparison.href}
                        className="group flex h-full flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-neutral-900 hover:shadow-card-hover"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-accent">
                              Head to Head
                            </span>
                            {(comparison.leftScore10 != null ||
                              comparison.rightScore10 != null) && (
                              <div className="flex items-center gap-1.5">
                                {comparison.leftScore10 != null && (
                                  <ScoreBadge score={comparison.leftScore10} size="sm" />
                                )}
                                <span className="text-[10px] font-bold text-neutral-400">vs</span>
                                {comparison.rightScore10 != null && (
                                  <ScoreBadge score={comparison.rightScore10} size="sm" />
                                )}
                              </div>
                            )}
                          </div>
                          <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-neutral-900 group-hover:text-accent">
                            {comparison.title}
                          </h2>
                          {comparison.summary && (
                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                              {comparison.summary}
                            </p>
                          )}
                        </div>
                        <span className="mt-3.5 border-t border-neutral-100 pt-2.5 text-xs font-semibold text-neutral-800 group-hover:text-accent">
                          Read comparison →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {comparisons.length === 0 && (
              <p className="rounded-lg border border-dashed border-neutral-300 bg-white p-8 text-center text-sm text-neutral-500">
                No comparisons published yet.
              </p>
            )}

            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <h2 className="font-display text-xl font-semibold text-neutral-900">
                Not sure which two to narrow down yet?
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Start with our ranked category buying guides to see top overall, value, and
                use-case picks first.
              </p>
              <Link
                href="/best"
                className="mt-3 inline-block text-xs font-semibold text-accent hover:underline"
              >
                Browse all buying guides →
              </Link>
            </div>

            <AffiliateDisclosure variant="box" />
          </main>

          <aside className="space-y-5">
            <div className="rounded-xl border border-neutral-200 bg-white p-5">
              <h3 className="mb-3 border-b border-neutral-200 pb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-500">
                Category Hubs
              </h3>
              <ul className="space-y-2 text-sm">
                {PUBLISHED_CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/best/${cat.slug}`}
                      className="flex items-center justify-between text-neutral-700 transition-colors hover:text-accent"
                    >
                      <span>Best {cat.shortName}</span>
                      <span className="text-xs text-neutral-400">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-5">
              <h3 className="mb-3 border-b border-neutral-200 pb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-500">
                Explore
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/reviews" className="text-neutral-700 hover:text-accent">
                    All 106 product reviews →
                  </Link>
                </li>
                <li>
                  <Link href="/best" className="text-neutral-700 hover:text-accent">
                    Ranked buying guides →
                  </Link>
                </li>
                <li>
                  <Link href="/methodology" className="text-neutral-700 hover:text-accent">
                    How our 5-point rubric works →
                  </Link>
                </li>
              </ul>
            </div>

            <Newsletter />
          </aside>
        </div>
      </div>
    </div>
  );
}
