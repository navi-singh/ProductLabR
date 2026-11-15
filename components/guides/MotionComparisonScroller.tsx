'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MotionComparisonScrollerProps {
  children: ReactNode;
  className?: string;
}

/** Horizontal scroll container that flags `data-scrolled` once content has been scrolled. */
export function MotionComparisonScroller({ children, className }: MotionComparisonScrollerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(node.scrollLeft > 4);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    node.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      node.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} data-scrolled={scrolled ? 'true' : undefined} className={cn(className)}>
      {children}
    </div>
  );
}
