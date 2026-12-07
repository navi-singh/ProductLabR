import Link from 'next/link';
import { Reveal } from './motion';
import { ScoreBadge } from './ScoreBadge';

interface QuickPick {
  label: string;
  name: string;
  href: string;
  score: number;
  price?: string;
  availabilityLabel?: string;
  buyUrl?: string;
  summary?: string;
}

interface QuickPicksProps {
  picks: QuickPick[];
}

export function QuickPicks({ picks }: QuickPicksProps) {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-neutral-200 pb-3">
        <div>
          <p className="type-label text-accent">Our picks</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-neutral-900">
            Quick Recommendations
          </h2>
        </div>
        <span className="type-label text-neutral-500">Best fits at a glance</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {picks.map((pick, index) => (
          <Reveal key={pick.name} delay={Math.min(index, 7) * 70} className="h-full">
            <article className="group flex h-full flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:bg-white hover:shadow-card-hover">
              <Link href={pick.href} className="block flex-1">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-accent">
                    {pick.label}
                  </span>
                  <ScoreBadge score={pick.score} />
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-neutral-900 group-hover:text-accent">
                  {pick.name}
                </h3>
                {pick.summary && (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                    {pick.summary}
                  </p>
                )}
                <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
                  {pick.price && (
                    <span>
                      Typical price: <strong className="text-neutral-900">{pick.price}</strong>
                    </span>
                  )}
                  <span className="font-medium text-neutral-500">
                    {pick.availabilityLabel ?? 'Check retailers'}
                  </span>
                </div>
              </Link>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-neutral-200 pt-3">
                <Link
                  href={pick.href}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-xs font-semibold text-neutral-900 transition-colors hover:border-neutral-900"
                >
                  Read Review
                </Link>
                {pick.buyUrl ? (
                  <a
                    href={pick.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-accent text-xs font-semibold text-white hover:bg-accent/90"
                  >
                    Check Price
                  </a>
                ) : (
                  <Link
                    href={`${pick.href}#where-to-buy`}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-accent text-xs font-semibold text-white hover:bg-accent/90"
                  >
                    See Price
                  </Link>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
