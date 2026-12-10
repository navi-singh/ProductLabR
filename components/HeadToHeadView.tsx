import Link from 'next/link';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { Breadcrumb } from '@/components/Breadcrumb';
import { OptimizedImage } from '@/components/OptimizedImage';
import { ScoreBadge } from '@/components/ScoreBadge';
import { SectionLabel } from '@/components/SectionLabel';
import { GuideUpdatedNote } from '@/components/seo/GuideJsonLd';
import { affiliateRel, withAffiliateTag } from '@/lib/affiliate';
import { type Comparison } from '@/lib/comparisons';
import { type HydratedMatchupData } from '@/lib/head-to-head';

interface HeadToHeadViewProps {
  data: HydratedMatchupData;
  relatedMatchups: Comparison[];
}

export function HeadToHeadView({ data, relatedMatchups }: HeadToHeadViewProps) {
  const { left, right, spec, rubricRows, specRows, faqs, sources } = data;
  const guideItems = [
    { name: left.name, href: `/articles/${left.slug}` },
    { name: right.name, href: `/articles/${right.slug}` },
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: data.categoryName, href: data.categoryHref },
          { label: 'Comparisons', href: '/compare' },
          { label: data.title },
        ]}
      />

      {/* Editorial Authority Masthead */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-content px-4 py-9 sm:px-6 lg:py-11">
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
              <span className="text-accent">Head-to-Head Comparison</span>
              <span className="text-neutral-300" aria-hidden="true">
                ·
              </span>
              <Link
                href={data.categoryHref}
                className="text-neutral-500 transition-colors hover:text-neutral-900"
              >
                {data.categoryName}
              </Link>
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.75rem]">
              {data.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg">
              {data.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-200 pt-4 text-xs text-neutral-500">
              <GuideUpdatedNote
                items={guideItems}
                className="text-xs font-medium text-neutral-600"
              />
              <span aria-hidden="true" className="text-neutral-300">
                ·
              </span>
              <Link
                href={`/compare?cat=${spec.categorySlug}&a=${left.slug}&b=${right.slug}`}
                className="font-semibold text-accent hover:underline"
              >
                Swap or compare with another product →
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
        <main className="mx-auto max-w-4xl space-y-8">
          {/* The Short Answer Verdict Callout */}
          <section
            aria-labelledby="quick-verdict"
            className="rounded-xl border border-neutral-200 border-t-2 border-t-success bg-white p-6"
          >
            <p id="quick-verdict" className="type-label text-success">
              The Short Answer
            </p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-800 sm:text-base">
              {spec.verdict}
            </p>
          </section>

          {/* Side-by-Side Contender Cards */}
          <section aria-label="Compared products" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[left, right].map((product) => (
              <article
                key={product.slug}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5"
              >
                <div>
                  {product.image ? (
                    <Link
                      href={`/articles/${product.slug}`}
                      className="block rounded-lg border border-neutral-100 bg-white p-3"
                    >
                      <OptimizedImage
                        src={product.image}
                        alt={product.name}
                        fill
                        priority
                        wrapperClassName="aspect-[4/3] w-full bg-white"
                        sizes="(max-width: 640px) 90vw, 380px"
                        className="object-contain p-2"
                      />
                    </Link>
                  ) : (
                    <Link
                      href={`/articles/${product.slug}`}
                      className="flex aspect-[4/3] w-full flex-col justify-between rounded-lg border border-neutral-200 bg-neutral-50 p-4"
                    >
                      <span className="type-label text-accent">{data.categoryName}</span>
                      <span className="font-display text-lg font-semibold text-neutral-900">
                        {product.name}
                      </span>
                      <span className="text-xs text-neutral-500">
                        View full specification dossier →
                      </span>
                    </Link>
                  )}

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h2 className="font-display text-xl font-semibold leading-snug text-neutral-900">
                      <Link
                        href={`/articles/${product.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    {product.score10 != null && <ScoreBadge score={product.score10} showLabel />}
                  </div>

                  {product.price && (
                    <p className="mt-1.5 line-clamp-1 text-xs font-medium text-neutral-500">
                      Reference price: <span className="text-neutral-800">{product.price}</span>
                    </p>
                  )}

                  {product.mainTradeoff && (
                    <p className="mt-2.5 border-t border-neutral-100 pt-2.5 text-xs leading-relaxed text-neutral-600">
                      <strong className="font-semibold text-neutral-800">Key trade-off:</strong>{' '}
                      {product.mainTradeoff}
                    </p>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-neutral-200 pt-4">
                  <Link
                    href={`/articles/${product.slug}`}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-neutral-200 bg-white px-3 text-xs font-semibold text-neutral-900 transition-colors hover:border-neutral-900"
                  >
                    Full review →
                  </Link>
                  {product.primaryRetailer ? (
                    <a
                      href={withAffiliateTag(product.primaryRetailer.url)}
                      target="_blank"
                      rel={affiliateRel()}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-accent px-3 text-xs font-semibold text-white transition-colors hover:bg-accent/90"
                    >
                      Check price →
                    </a>
                  ) : (
                    <Link
                      href={`/articles/${product.slug}#where-to-buy`}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-accent px-3 text-xs font-semibold text-white transition-colors hover:bg-accent/90"
                    >
                      Check price →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </section>

          {/* Rubric Score Breakdown Comparison */}
          {rubricRows.length > 0 && (
            <section
              aria-labelledby="rubric-breakdown"
              className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 pb-3">
                <div>
                  <p className="type-label text-accent">Verdict Hound Rubric</p>
                  <h2
                    id="rubric-breakdown"
                    className="mt-1 font-display text-2xl font-semibold text-neutral-900"
                  >
                    Category Score Breakdown (0–5 Scale)
                  </h2>
                </div>
                <Link
                  href="/methodology"
                  className="text-xs font-semibold text-neutral-500 underline hover:text-neutral-900"
                >
                  How we score
                </Link>
              </div>

              <div className="mt-3 grid grid-cols-[1fr_7rem_7rem] items-end gap-3 border-b border-neutral-100 pb-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-neutral-500 sm:grid-cols-[1fr_10rem_10rem] sm:gap-4">
                <span>Criterion</span>
                <span className="text-right leading-tight text-neutral-800">{left.name}</span>
                <span className="text-right leading-tight text-neutral-800">{right.name}</span>
              </div>

              <div className="divide-y divide-neutral-100">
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
                      className="grid grid-cols-[1fr_7rem_7rem] items-center gap-3 py-3 text-sm sm:grid-cols-[1fr_10rem_10rem] sm:gap-4"
                    >
                      <span className="font-medium text-neutral-800">{row.name}</span>
                      <div className="flex items-center justify-end gap-2.5">
                        <div className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-neutral-100 sm:block">
                          <div
                            className={`h-full rounded-full ${lWins ? 'bg-success' : 'bg-neutral-400'}`}
                            style={{
                              width: `${row.leftScore5 != null ? (row.leftScore5 / 5) * 100 : 0}%`,
                            }}
                          />
                        </div>
                        <span
                          className={`w-7 text-right font-mono text-xs font-bold tabular-nums ${
                            lWins ? 'text-success' : 'text-neutral-700'
                          }`}
                        >
                          {row.leftScore5 != null ? row.leftScore5.toFixed(1) : '—'}
                        </span>
                      </div>
                      <div className="flex items-center justify-end gap-2.5">
                        <div className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-neutral-100 sm:block">
                          <div
                            className={`h-full rounded-full ${rWins ? 'bg-success' : 'bg-neutral-400'}`}
                            style={{
                              width: `${row.rightScore5 != null ? (row.rightScore5 / 5) * 100 : 0}%`,
                            }}
                          />
                        </div>
                        <span
                          className={`w-7 text-right font-mono text-xs font-bold tabular-nums ${
                            rWins ? 'text-success' : 'text-neutral-700'
                          }`}
                        >
                          {row.rightScore5 != null ? row.rightScore5.toFixed(1) : '—'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Normalized Side-by-Side Specification Table */}
          {specRows.length > 0 && (
            <section aria-labelledby="specifications">
              <SectionLabel>Specifications</SectionLabel>
              <h2
                id="specifications"
                className="font-display text-2xl font-semibold text-neutral-900"
              >
                Side-by-Side Technical Comparison
              </h2>
              <p className="mt-1.5 text-xs text-neutral-500">
                Manufacturer specifications and reported figures can vary by firmware, region, and
                operating conditions.
              </p>
              <div
                role="region"
                aria-label="Side-by-side technical comparison"
                tabIndex={0}
                className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="border-b border-neutral-200 bg-neutral-100/80 text-xs font-bold uppercase tracking-[0.06em] text-neutral-700">
                    <tr>
                      <th scope="col" className="w-1/4 px-4 py-3.5">
                        Specification
                      </th>
                      <th scope="col" className="w-[37.5%] px-4 py-3.5">
                        {left.name}
                      </th>
                      <th scope="col" className="w-[37.5%] px-4 py-3.5">
                        {right.name}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {specRows.map((row) => (
                      <tr key={row.label} className="align-top">
                        <th
                          scope="row"
                          className="px-4 py-3 text-xs font-semibold text-neutral-800"
                        >
                          {row.label}
                        </th>
                        <td className="px-4 py-3 text-xs leading-relaxed text-neutral-700">
                          {row.left}
                        </td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-neutral-700">
                          {row.right}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Editorial Decision Breakdown */}
          <section className="rounded-xl border border-neutral-200 bg-white p-6">
            <p className="type-label text-accent">Buying Analysis</p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-neutral-900">
              {spec.decisionHeading}
            </h2>
            <div className="mt-3 space-y-3.5 text-[15px] leading-relaxed text-neutral-700">
              {spec.decisionParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Who Should Buy Which: Best For / Skip If + Pros / Cons */}
          <section aria-labelledby="who-should-buy">
            <SectionLabel>Decision Matrix</SectionLabel>
            <h2
              id="who-should-buy"
              className="mb-4 font-display text-2xl font-semibold text-neutral-900"
            >
              Who Should Buy Which
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[left, right].map((product) => (
                <div
                  key={product.slug}
                  className="rounded-xl border border-neutral-200 bg-white p-5"
                >
                  <h3 className="border-b border-neutral-200 pb-2.5 font-display text-xl font-semibold text-neutral-900">
                    {product.name}
                  </h3>

                  {product.bestFor.length > 0 && (
                    <div className="mt-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-success">
                        Buy {product.name} if you want
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {product.bestFor.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2 text-xs leading-relaxed text-neutral-700"
                          >
                            <span className="font-bold text-success">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {product.pros.length > 0 && (
                    <div className="mt-4 border-t border-neutral-100 pt-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-neutral-500">
                        Key strengths
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {product.pros.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex gap-2 text-xs leading-relaxed text-neutral-700"
                          >
                            <span className="font-bold text-success">+</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(product.skipIf.length > 0 || product.cons.length > 0) && (
                    <div className="mt-4 border-t border-neutral-100 pt-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-error">
                        Skip or think twice if
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {(product.skipIf.length > 0 ? product.skipIf : product.cons.slice(0, 3)).map(
                          (item) => (
                            <li
                              key={item}
                              className="flex gap-2 text-xs leading-relaxed text-neutral-700"
                            >
                              <span className="font-bold text-error">×</span>
                              <span>{item}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Frequently Asked Questions */}
          {faqs.length > 0 && (
            <section
              aria-labelledby="comparison-faq"
              className="rounded-xl border border-neutral-200 bg-white p-6"
            >
              <p className="type-label text-accent">Common Questions</p>
              <h2
                id="comparison-faq"
                className="mt-1 font-display text-2xl font-semibold text-neutral-900"
              >
                Frequently Asked Questions
              </h2>
              <div className="mt-4 divide-y divide-neutral-200">
                {faqs.map((faq) => (
                  <div key={faq.question} className="py-4 first:pt-1 last:pb-0">
                    <h3 className="text-sm font-semibold text-neutral-900">{faq.question}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related Head-to-Head Matchups */}
          {relatedMatchups.length > 0 && (
            <section aria-labelledby="related-matchups">
              <SectionLabel>More Matchups</SectionLabel>
              <h2
                id="related-matchups"
                className="mb-4 font-display text-2xl font-semibold text-neutral-900"
              >
                Related {data.categoryName} Comparisons
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {relatedMatchups.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-900"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-accent">
                        Head to Head · {item.categoryName}
                      </span>
                      <h3 className="mt-1 text-sm font-semibold leading-snug text-neutral-900 group-hover:text-accent">
                        {item.title}
                      </h3>
                      {item.summary && (
                        <p className="mt-1 line-clamp-2 text-xs text-neutral-500">{item.summary}</p>
                      )}
                    </div>
                    <span className="mt-3 text-xs font-semibold text-neutral-700 group-hover:text-accent">
                      Compare side by side →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Sources */}
          {sources.length > 0 && (
            <section
              aria-labelledby="comparison-sources"
              className="border-t border-neutral-200 pt-5"
            >
              <h2
                id="comparison-sources"
                className="text-xs font-bold uppercase tracking-[0.08em] text-neutral-500"
              >
                Manufacturer References
              </h2>
              <ul className="mt-2 space-y-1 text-xs">
                {sources.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-700 underline hover:text-accent"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <AffiliateDisclosure variant="box" />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-sm">
            <Link href="/compare" className="font-semibold text-neutral-900 hover:text-accent">
              ← All head-to-head comparisons
            </Link>
            <Link
              href={data.categoryHref}
              className="font-semibold text-accent hover:underline"
            >
              Best {data.categoryName} buying guide →
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
