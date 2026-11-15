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
      className="state-layer group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      {image && (
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-gradient-to-br from-primary-lightest to-primary-light/30">
          <div className="absolute inset-0 transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]">
            <OptimizedImage
              src={image}
              alt={post.title}
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
          {score !== null && (
            <div className="absolute right-2 top-2">
              <ScoreBadge score={score} size="sm" />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-start justify-between gap-2">
          {post.category && (
            <span className="type-label text-primary">
              {getCategoryByContentDir(post.category)?.shortName ?? post.category}
            </span>
          )}
          {/* Without a photo there is no image corner to pin the score to. */}
          {!image && score !== null && <ScoreBadge score={score} size="sm" />}
        </div>
        <h3 className="type-title mt-1 line-clamp-2 text-neutral-900">{post.title}</h3>
        {post.subtitle && (
          <p className="type-body mt-1 line-clamp-2 text-neutral-500">{post.subtitle}</p>
        )}
        <span className="type-label mt-2 text-neutral-400">{post.date}</span>
      </div>
    </Link>
  );
}
