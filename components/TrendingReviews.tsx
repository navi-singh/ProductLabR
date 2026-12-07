import Link from 'next/link';
import { Reveal } from '@/components/motion';
import { getTrendingPosts } from '@/lib/trending';

export function TrendingReviews({ limit = 5 }: { limit?: number }) {
  const trending = getTrendingPosts(limit);

  if (trending.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5">
      <h3 className="mb-3 border-b border-neutral-200 pb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-500">
        Trending
      </h3>
      <ol className="space-y-0">
        {trending.map((entry, i) => (
          <Reveal
            as="li"
            key={entry.slug}
            delay={Math.min(i, 7) * 70}
            className="flex gap-2.5 border-b border-neutral-100 py-2.5 last:border-0"
          >
            <span className="w-4 shrink-0 font-mono text-xs font-bold text-accent">{i + 1}</span>
            <Link
              href={`/articles/${entry.slug}`}
              className="text-[13px] leading-snug text-neutral-800 transition-colors hover:text-accent"
            >
              {entry.post.title}
            </Link>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
