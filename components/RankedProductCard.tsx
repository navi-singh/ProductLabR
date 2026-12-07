// components/RankedProductCard.tsx
import Link from 'next/link';
import { OptimizedImage } from './OptimizedImage';
import { ScoreBadge } from './ScoreBadge';
import { AwardBadge } from './AwardBadge';
import { Reveal } from './motion';
import shimmer from './AnimatedShimmer.module.css';

interface RankedProductCardProps {
  rank: number;
  name: string;
  href: string;
  image?: string;
  summary: string;
  score: number;
  price?: string;
  priceLabel?: string;
  badge?: 'best-overall' | 'best-value' | 'budget-pick';
  buyUrl?: string;
  specs?: Record<string, string>;
}

export function RankedProductCard({
  rank,
  name,
  href,
  image,
  summary,
  score,
  price,
  priceLabel = 'Typical price:',
  badge,
  buyUrl,
  specs,
}: RankedProductCardProps) {
  const isTopRanked = rank === 1;
  const visibleSpecs = specs ? Object.entries(specs).slice(0, 5) : [];

  const rankChip = (
    <span className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-neutral-700">
      #{rank} ranked pick
    </span>
  );

  return (
    <Reveal delay={Math.min(Math.max(rank - 1, 0), 3) * 70} className={shimmer.host}>
      <article
        id={`rank-${rank}`}
        data-testid="ranked-card"
        className={[
          'group relative isolate cursor-pointer overflow-hidden rounded-xl border bg-white p-5',
          'transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-card-hover',
          'focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2',
          isTopRanked ? 'border-neutral-200 border-l-[3px] border-l-accent' : 'border-neutral-200',
        ].join(' ')}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-start">
          {image && (
            <div
              data-testid="ranked-card-media"
              className="relative h-48 w-full flex-shrink-0 overflow-hidden rounded-lg border border-neutral-100 bg-white md:w-52"
            >
              <OptimizedImage
                src={image}
                alt={name}
                fill
                sizes="208px"
                className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {badge &&
                    (isTopRanked ? (
                      <span className={shimmer.shimmer}>
                        <AwardBadge type={badge} />
                      </span>
                    ) : (
                      <AwardBadge type={badge} />
                    ))}
                  {isTopRanked && !badge ? (
                    <span className={shimmer.shimmer}>{rankChip}</span>
                  ) : (
                    rankChip
                  )}
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-neutral-900 group-hover:text-accent">
                  {/* Single stretched link covers the entire card surface so every
                      visual region navigates cleanly without duplicating links for screen readers. */}
                  <Link
                    href={href}
                    className="after:absolute after:inset-0 after:z-0 focus:outline-none"
                  >
                    {name}
                  </Link>
                </h3>
              </div>
              <div
                data-testid="ranked-card-score"
                className="flex items-center gap-3 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2"
              >
                <div className="text-right">
                  <div className="type-label text-accent">Our verdict</div>
                  <div className="text-xs font-semibold text-neutral-700">
                    {score >= 9 ? 'Excellent' : score >= 8 ? 'Great' : 'Good'}
                  </div>
                </div>
                <ScoreBadge score={score} size="md" />
              </div>
            </div>

            <p
              data-testid="ranked-card-summary"
              className="mt-3 text-sm leading-relaxed text-neutral-500"
            >
              {summary}
            </p>

            {visibleSpecs.length > 0 && (
              <div
                data-testid="ranked-card-specs"
                className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-3"
              >
                {visibleSpecs.map(([key, value]) => (
                  <div key={key} className="rounded-lg border border-neutral-100 bg-neutral-50 p-2.5">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.08em] text-neutral-500">
                      {key}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-neutral-900">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
              <div className="text-sm text-neutral-500">
                {price ? (
                  <>
                    {priceLabel} <strong className="text-base text-neutral-900">{price}</strong>
                  </>
                ) : (
                  <span>Full scoring and trade-offs in the review</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span
                  data-testid="ranked-card-cta"
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 px-4 text-xs font-bold text-neutral-900 transition-colors group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white"
                >
                  Read Review →
                </span>
                {buyUrl && (
                  <a
                    href={buyUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="relative z-10 inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-xs font-bold text-white hover:bg-accent/90"
                  >
                    Check Price
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
