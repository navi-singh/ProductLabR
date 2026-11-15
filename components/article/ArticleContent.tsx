'use client';

import { ReadingProgress } from '@/components/ReadingProgress';

interface ArticleContentProps {
  content: string;
  publishDate?: string;
  author?: string;
}

function estimateReadingTime(content: string): number {
  const text = content.replace(/<[^>]*>/g, '');
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default function ArticleContent({ content }: ArticleContentProps) {
  const readingTime = estimateReadingTime(content);

  return (
    <div className="relative">
      {/* Below the sticky nav */}
      <ReadingProgress className="top-[52px]" />

      {/* Reading time chip */}
      <div className="mb-5 flex items-center gap-1.5 text-xs text-neutral-400">
        <svg
          className="h-3.5 w-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        {readingTime} min read
      </div>

      {/* Article body */}
      <article className="article-body" dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );
}
