import Link from 'next/link';
import { ScoreBadge } from '@/components/ScoreBadge';
import { Reveal } from '@/components/motion';
import type { ComparisonColumn, ComparisonRow } from '@/lib/guide-data';
import { cn } from '@/lib/utils';
import styles from './AnimatedComparisonTable.module.css';
import { MotionComparisonScroller } from './MotionComparisonScroller';

interface ProductComparisonTableProps {
  rows: ComparisonRow[];
  columns: ComparisonColumn[];
  title?: string;
  description?: string;
  bestForLabel?: string;
  id?: string;
}

export function ProductComparisonTable({
  rows,
  columns,
  title = 'Product Comparison Table',
  description = 'Compare the core specs, strengths, and trade-offs before opening individual reviews.',
  bestForLabel = 'Best For',
  id,
}: ProductComparisonTableProps) {
  if (rows.length === 0) return null;

  const topRow = rows.find((row) => row.rank === 1) ?? rows[0];
  const scores = rows.map((row) => row.score).filter((score): score is number => score != null);
  const bestScore = scores.length > 1 && new Set(scores).size > 1 ? Math.max(...scores) : undefined;

  return (
    <section
      id={id}
      className="scroll-mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-featured"
    >
      <div className="mb-4">
        <p className="type-label text-accent">Compare</p>
        <h2 className="type-headline mt-1 text-neutral-900">{title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600">{description}</p>
      </div>

      <MotionComparisonScroller className={cn('overflow-x-auto', styles.scroller)}>
        <table className="w-full min-w-[860px] border-separate border-spacing-0 text-left text-sm">
          <thead>
            <tr>
              <th
                className={cn(
                  'sticky left-0 z-10 border-b border-neutral-200 bg-white py-3 pr-4 text-xs font-bold uppercase tracking-[0.08em] text-neutral-500',
                  styles.sticky,
                )}
              >
                Product
              </th>
              <th className="border-b border-neutral-200 px-3 py-3 text-xs font-bold uppercase tracking-[0.08em] text-neutral-500">
                Rating
              </th>
              <th className="border-b border-neutral-200 px-3 py-3 text-xs font-bold uppercase tracking-[0.08em] text-neutral-500">
                Price
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="border-b border-neutral-200 px-3 py-3 text-xs font-bold uppercase tracking-[0.08em] text-neutral-500"
                >
                  {column.label}
                </th>
              ))}
              <th className="border-b border-neutral-200 px-3 py-3 text-xs font-bold uppercase tracking-[0.08em] text-neutral-500">
                {bestForLabel}
              </th>
              <th className="border-b border-neutral-200 px-3 py-3 text-xs font-bold uppercase tracking-[0.08em] text-neutral-500">
                Main Trade-Off
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const isTop = row === topRow;
              const cell = (classes: string) => cn(classes, isTop && styles.highlight);
              return (
                <Reveal
                  as="tr"
                  variant="fade"
                  key={row.href}
                  delay={Math.min(index, 7) * 60}
                  className={cn('group', styles.row)}
                >
                  <td
                    className={cell(
                      cn(
                        'sticky left-0 z-10 border-b border-neutral-100 bg-white py-3 pr-4 align-top',
                        styles.sticky,
                      ),
                    )}
                  >
                    <Link href={row.href} className="font-bold text-neutral-900 hover:text-accent">
                      {row.rank ? `#${row.rank} ` : ''}
                      {row.name}
                    </Link>
                    {row.keyStrength && (
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                        {row.keyStrength}
                      </p>
                    )}
                  </td>
                  <td
                    className={cn(
                      cell('border-b border-neutral-100 px-3 py-3 align-top'),
                      row.score != null && row.score === bestScore && styles.best,
                    )}
                  >
                    {row.score != null ? <ScoreBadge score={row.score} size="sm" /> : '—'}
                  </td>
                  <td
                    className={cell(
                      'border-b border-neutral-100 px-3 py-3 align-top text-xs font-semibold text-neutral-700',
                    )}
                  >
                    {row.price ?? '—'}
                  </td>
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cell(
                        'border-b border-neutral-100 px-3 py-3 align-top text-xs leading-relaxed text-neutral-700',
                      )}
                    >
                      {row.specs?.[column.key] ?? '—'}
                    </td>
                  ))}
                  <td
                    className={cell(
                      'border-b border-neutral-100 px-3 py-3 align-top text-xs leading-relaxed text-neutral-700',
                    )}
                  >
                    {row.bestFor ?? '—'}
                  </td>
                  <td
                    className={cell(
                      'border-b border-neutral-100 px-3 py-3 align-top text-xs leading-relaxed text-neutral-700',
                    )}
                  >
                    {row.mainTradeoff ?? '—'}
                  </td>
                </Reveal>
              );
            })}
          </tbody>
        </table>
      </MotionComparisonScroller>
    </section>
  );
}
