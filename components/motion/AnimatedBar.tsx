'use client';

import { cn } from '@/lib/utils';
import { useInView } from './use-in-view';

interface AnimatedBarProps {
  /** Fill percentage, 0–100. */
  percent: number;
  delay?: number;
  className?: string;
  trackClassName?: string;
  /** Optional inline colour for callers that compute colours. */
  color?: string;
}

export function AnimatedBar({
  percent,
  delay = 0,
  className,
  trackClassName,
  color,
}: AnimatedBarProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const width = Math.max(0, Math.min(100, percent));
  return (
    <div
      ref={ref}
      className={cn('overflow-hidden rounded-full', trackClassName)}
      aria-hidden="true"
    >
      <div
        data-bar
        data-revealed={inView ? 'true' : undefined}
        className={cn('h-full rounded-full', className)}
        style={{
          width: `${width}%`,
          backgroundColor: color,
          transitionDelay: delay ? `${delay}ms` : undefined,
        }}
      />
    </div>
  );
}
