// components/ReviewCard.tsx
import Link from 'next/link';
import { OptimizedImage } from './OptimizedImage';
import { ScoreBadge } from './ScoreBadge';
import type { PostMetadata } from './PostMetadata';
import { getCategoryByContentDir } from '@/lib/taxonomy';

interface ReviewCardProps {
  post: PostMetadata;
}

export function ReviewCard({ post }: ReviewCardProps) {
  const score = post.ratingBreakdown
    ? post.ratingBreakdown.metrics.length > 0
      ? post.ratingBreakdown.metrics.reduce((sum, m) => sum + m.score, 0) /
        post.ratingBreakdown.metrics.length
      : null
    : post.rating
      ? post.rating * 2
      : null;

  const image = post.image || post.productImage;

  return (
    <Link
      href={`/articles/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-card-hover"
    >
      {image && (
        <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-neutral-100 bg-white">
          <div className="absolute inset-0 transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]">
            <OptimizedImage
              src={image}
              alt={post.title}
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-contain p-3.5"
            />
          </div>
          {score !== null && (
            <div className="absolute right-2.5 top-2.5">
              <ScoreBadge score={score} size="sm" />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          {post.category && (
            <span className="type-label text-accent">
              {getCategoryByContentDir(post.category)?.shortName ?? post.category}
            </span>
          )}
          {/* Without a photo there is no image corner to pin the score to. */}
          {!image && score !== null && <ScoreBadge score={score} size="sm" />}
        </div>
        <h3 className="mt-1.5 line-clamp-2 font-display text-[17px] font-semibold leading-snug text-neutral-900 group-hover:text-accent">
          {post.title}
        </h3>
        {post.subtitle && (
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-neutral-500">
            {post.subtitle}
          </p>
        )}
        <span className="mt-auto pt-3 text-[11px] font-medium text-neutral-500">
          {post.lastReviewed ? `Updated ${post.lastReviewed}` : post.date}
        </span>
      </div>
    </Link>
  );
}
