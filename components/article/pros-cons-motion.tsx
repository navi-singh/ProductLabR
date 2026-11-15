'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useInView } from '@/components/motion';

export function PopIcon({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn(
        'inline-block',
        inView && 'duration-500 ease-out animate-in fade-in zoom-in-50 fill-mode-both',
        className,
      )}
      style={inView && delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </span>
  );
}
