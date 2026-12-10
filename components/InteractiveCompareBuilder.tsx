'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeftRight } from 'lucide-react';
import { OptimizedImage } from '@/components/OptimizedImage';
import { ScoreBadge } from '@/components/ScoreBadge';
import { affiliateRel, withAffiliateTag } from '@/lib/affiliate';
import {
  alignRubricMetrics,
  buildNormalizedSpecRows,
  type ComparableProduct,
} from '@/lib/head-to-head-specs';

interface PublishedPairLink {
  href: string;
  title: string;
  leftSlug?: string;
  rightSlug?: string;
}

interface InteractiveCompareBuilderProps {
  products: ComparableProduct[];
  categories: { slug: string; name: string; count: number }[];
  publishedComparisons: PublishedPairLink[];
}

const DEFAULT_PAIRS: Record<string, [string, string]> = {
  'power-stations': ['anker_solix_c1000_gen2', 'ecoflow_delta_3_plus'],
  headphones: ['sony_wh1000xm5', 'bose_qc_ultra_headphones'],
  'action-cameras': ['dji_osmo_action_6', 'gopro_hero13_black'],
  '360-cameras': ['insta360_x6', 'dji_osmo_360_ii'],
};

export function InteractiveCompareBuilder({
  products,
  categories,
  publishedComparisons,
}: InteractiveCompareBuilderProps) {
  const initialCat = categories[0]?.slug ?? 'power-stations';
  const [categorySlug, setCategorySlug] = useState<string>(initialCat);
  const [leftSlug, setLeftSlug] = useState<string>(DEFAULT_PAIRS[initialCat]?.[0] ?? '');
  const [rightSlug, setRightSlug] = useState<string>(DEFAULT_PAIRS[initialCat]?.[1] ?? '');
  const [diffsOnly, setDiffsOnly] = useState(false);

  // Hydrate initial pair from URL query (?cat=...&a=...&b=...) client-side for static export safety
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qCat = params.get('cat');
    const qA = params.get('a');
    const qB = params.get('b');
    if (qCat && categories.some((c) => c.slug === qCat)) {
      const catProducts = products.filter((p) => p.categorySlug === qCat);
      const validA = catProducts.find((p) => p.slug === qA)?.slug ?? catProducts[0]?.slug ?? '';
      const validB =
        catProducts.find((p) => p.slug === qB && p.slug !== validA)?.slug ??
        catProducts.find((p) => p.slug !== validA)?.slug ??
        '';
      setCategorySlug(qCat);
      setLeftSlug(validA);
      setRightSlug(validB);
    }
  }, [categories, products]);

  const categoryProducts = useMemo(
    () => products.filter((p) => p.categorySlug === categorySlug),
    [products, categorySlug],
  );

  // Keep selections valid when switching categories
  const selectCategory = (nextCat: string) => {
    setCategorySlug(nextCat);
    const list = products.filter((p) => p.categorySlug === nextCat);
    const def = DEFAULT_PAIRS[nextCat];
    const nextA =
      (def && list.find((p) => p.slug === def[0])?.slug) ?? list[0]?.slug ?? '';
    const nextB =
      (def && list.find((p) => p.slug === def[1] && p.slug !== nextA)?.slug) ??
      list.find((p) => p.slug !== nextA)?.slug ??
      '';
    setLeftSlug(nextA);
    setRightSlug(nextB);
    syncUrl(nextCat, nextA, nextB);
  };

  const syncUrl = (cat: string, a: string, b: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('cat', cat);
    url.searchParams.set('a', a);
    url.searchParams.set('b', b);
    window.history.replaceState({}, '', url.toString());
  };

  const handleLeftChange = (nextA: string) => {
    let nextB = rightSlug;
    if (nextA === nextB) {
      nextB = categoryProducts.find((p) => p.slug !== nextA)?.slug ?? '';
    }
    setLeftSlug(nextA);
    setRightSlug(nextB);
    syncUrl(categorySlug, nextA, nextB);
  };

  const handleRightChange = (nextB: string) => {
    let nextA = leftSlug;
    if (nextB === nextA) {
      nextA = categoryProducts.find((p) => p.slug !== nextB)?.slug ?? '';
    }
    setLeftSlug(nextA);
    setRightSlug(nextB);
    syncUrl(categorySlug, nextA, nextB);
  };

  const handleSwap = () => {
    setLeftSlug(rightSlug);
    setRightSlug(leftSlug);
    syncUrl(categorySlug, rightSlug, leftSlug);
  };

  const left = categoryProducts.find((p) => p.slug === leftSlug) ?? categoryProducts[0];
  const right =
    categoryProducts.find((p) => p.slug === rightSlug && p.slug !== left?.slug) ??
    categoryProducts.find((p) => p.slug !== left?.slug);

  const matchingArticle = useMemo(() => {
    if (!left || !right) return undefined;
    return publishedComparisons.find(
      (c) =>
        (c.leftSlug === left.slug && c.rightSlug === right.slug) ||
        (c.leftSlug === right.slug && c.rightSlug === left.slug),
    );
  }, [left, right, publishedComparisons]);

  const rubricRows = useMemo(
    () => (left && right ? alignRubricMetrics(left.metrics, right.metrics) : []),
    [left, right],
  );

  const allSpecRows = useMemo(
    () => (left && right ? buildNormalizedSpecRows(categorySlug, left.specs, right.specs) : []),
    [categorySlug, left, right],
  );
  const visibleSpecRows = diffsOnly ? allSpecRows.filter((r) => r.differs) : allSpecRows;

  if (!left || !right) return null;

  return (
    <section
      aria-labelledby="interactive-compare-heading"
      className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-neutral-200 pb-4">
        <div>
          <p className="type-label text-accent">Interactive Tool · 106 Reviewed Models</p>
          <h2
            id="interactive-compare-heading"
            className="mt-1 font-display text-2xl font-semibold text-neutral-900 sm:text-3xl"
          >
            Compare Any Two Products Side by Side
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Product category">
          {categories.map((cat) => {
            const active = cat.slug === categorySlug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(cat.slug)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-neutral-900 text-white'
                    : 'border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-900 hover:bg-white'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Selectors */}
      <div className="mt-5 grid grid-cols-1 items-end gap-3 md:grid-cols-[1fr_auto_1fr]">
        <div>
          <label
            htmlFor="compare-select-left"
            className="block text-[11px] font-bold uppercase tracking-[0.08em] text-neutral-500"
          >
            First product
          </label>
          <select
            id="compare-select-left"
            value={left.slug}
            onChange={(e) => handleLeftChange(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm font-semibold text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none"
          >
            {categoryProducts.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
                {p.score10 != null ? ` (${(p.score10 / 2).toFixed(1)}/5)` : ''}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          aria-label="Swap compared products"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-900 hover:text-neutral-900"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Swap</span>
        </button>

        <div>
          <label
            htmlFor="compare-select-right"
            className="block text-[11px] font-bold uppercase tracking-[0.08em] text-neutral-500"
          >
            Second product
          </label>
          <select
            id="compare-select-right"
            value={right.slug}
            onChange={(e) => handleRightChange(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm font-semibold text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none"
          >
            {categoryProducts.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
                {p.score10 != null ? ` (${(p.score10 / 2).toFixed(1)}/5)` : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dedicated Editorial Matchup Callout */}
      {matchingArticle && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-neutral-200 border-l-4 border-l-success bg-neutral-50 px-4 py-3">
          <div className="text-xs sm:text-sm">
            <span className="font-semibold text-neutral-900">
              Editorial head-to-head available:
            </span>{' '}
            <span className="text-neutral-600">
              Read our dedicated buying breakdown for {matchingArticle.title}.
            </span>
          </div>
          <Link
            href={matchingArticle.href}
            className="inline-flex items-center rounded-md bg-neutral-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent"
          >
            Open full head-to-head →
          </Link>
        </div>
      )}

      {/* Side-by-Side Contender Cards */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[left, right].map((product) => (
          <article
            key={product.slug}
            className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50/60 p-4"
          >
            <div>
              {product.image ? (
                <Link
                  href={`/articles/${product.slug}`}
                  className="block rounded-lg border border-neutral-200 bg-white p-3"
                >
                  <OptimizedImage
                    src={product.image}
                    alt={product.name}
                    fill
                    wrapperClassName="h-44 w-full overflow-hidden bg-white"
                    sizes="(max-width: 640px) 85vw, 340px"
                    className="object-contain p-2"
                  />
                </Link>
              ) : (
                <Link
                  href={`/articles/${product.slug}`}
                  className="flex aspect-[16/10] w-full flex-col justify-between rounded-lg border border-neutral-200 bg-white p-4"
                >
                  <span className="type-label text-accent">{product.categoryName}</span>
                  <span className="font-display text-lg font-semibold text-neutral-900">
                    {product.name}
                  </span>
                  <span className="text-xs text-neutral-500">Full review &amp; specs →</span>
                </Link>
              )}

              <div className="mt-3.5 flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-semibold leading-snug text-neutral-900">
                  <Link href={`/articles/${product.slug}`} className="hover:text-accent">
                    {product.name}
                  </Link>
                </h3>
                {product.score10 != null && <ScoreBadge score={product.score10} showLabel />}
              </div>

              {product.price && (
                <p className="mt-1 line-clamp-1 text-xs text-neutral-500">
                  Price: <span className="font-medium text-neutral-800">{product.price}</span>
                </p>
              )}

              {product.bestFor[0] && (
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  <strong className="text-success">Best for:</strong> {product.bestFor[0]}
                </p>
              )}
              {product.mainTradeoff && (
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  <strong className="text-error">Watch out for:</strong> {product.mainTradeoff}
                </p>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-neutral-200 pt-3">
              <Link
                href={`/articles/${product.slug}`}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-xs font-semibold text-neutral-900 hover:border-neutral-900"
              >
                Read review
              </Link>
              {product.primaryRetailer ? (
                <a
                  href={withAffiliateTag(product.primaryRetailer.url)}
                  target="_blank"
                  rel={affiliateRel()}
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-accent text-xs font-semibold text-white hover:bg-accent/90"
                >
                  Check price →
                </a>
              ) : (
                <Link
                  href={`/articles/${product.slug}#where-to-buy`}
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-accent text-xs font-semibold text-white hover:bg-accent/90"
                >
                  Check price →
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Rubric Duel */}
      {rubricRows.length > 0 && (
        <div className="mt-6 border-t border-neutral-200 pt-5">
          <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-neutral-500">
            Rubric Score Comparison (0–5 Scale)
          </h3>
          <div className="mt-2 divide-y divide-neutral-100">
            {rubricRows.map((row) => {
              const lWins =
                row.leftScore5 != null &&
                row.rightScore5 != null &&
                row.leftScore5 > row.rightScore5;
              const rWins =
                row.leftScore5 != null &&
                row.rightScore5 != null &&
                row.rightScore5 > row.leftScore5;
              return (
                <div
                  key={row.name}
                  className="grid grid-cols-[1fr_4.5rem_4.5rem] items-center gap-3 py-2 text-xs"
                >
                  <span className="font-medium text-neutral-700">{row.name}</span>
                  <span
                    className={`text-right font-mono font-bold tabular-nums ${
                      lWins ? 'text-success' : 'text-neutral-700'
                    }`}
                  >
                    {row.leftScore5 != null ? row.leftScore5.toFixed(1) : '—'}
                  </span>
                  <span
                    className={`text-right font-mono font-bold tabular-nums ${
                      rWins ? 'text-success' : 'text-neutral-700'
                    }`}
                  >
                    {row.rightScore5 != null ? row.rightScore5.toFixed(1) : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Normalized Specifications Table */}
      {allSpecRows.length > 0 && (
        <div className="mt-6 border-t border-neutral-200 pt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-neutral-500">
              Normalized Specifications
            </h3>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-700">
              <input
                type="checkbox"
                checked={diffsOnly}
                onChange={(e) => setDiffsOnly(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
              />
              Show differences only
            </label>
          </div>
          <div className="overflow-x-auto rounded-lg border border-neutral-200">
            <table className="w-full min-w-[500px] text-left text-xs">
              <thead className="border-b border-neutral-200 bg-neutral-100/80 font-bold uppercase tracking-[0.05em] text-neutral-600">
                <tr>
                  <th scope="col" className="w-1/4 px-3.5 py-2.5">
                    Spec
                  </th>
                  <th scope="col" className="w-[37.5%] px-3.5 py-2.5">
                    {left.name}
                  </th>
                  <th scope="col" className="w-[37.5%] px-3.5 py-2.5">
                    {right.name}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {visibleSpecRows.map((row) => (
                  <tr key={row.label} className="align-top">
                    <th scope="row" className="px-3.5 py-2.5 font-semibold text-neutral-800">
                      {row.label}
                    </th>
                    <td className="px-3.5 py-2.5 leading-relaxed text-neutral-700">{row.left}</td>
                    <td className="px-3.5 py-2.5 leading-relaxed text-neutral-700">{row.right}</td>
                  </tr>
                ))}
                {visibleSpecRows.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-3.5 py-4 text-center text-neutral-500">
                      All normalized specification rows match for this pair.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
