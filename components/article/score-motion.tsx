'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { prefersReducedMotion, useInView } from '@/components/motion';
import { StarIcon } from '../../lib/icons';

const STAR_SCALE = 5;
const FILL_DURATION_MS = 900;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const motionEnabled = () =>
  typeof document !== 'undefined' &&
  document.documentElement.classList.contains('motion') &&
  !prefersReducedMotion();

export function AnimatedStarRow({
  rating,
  filledClass,
  emptyClass,
}: {
  rating: number;
  filledClass: string;
  emptyClass: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [display, setDisplay] = useState(rating);

  // Start empty only when JS motion is active, so no-JS/reduced-motion keep the final fill.
  useEffect(() => {
    if (motionEnabled()) setDisplay(0);
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (!motionEnabled()) {
      setDisplay(rating);
      return;
    }
    let frame = 0;
    let startTime: number | null = null;
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min(1, (now - startTime) / FILL_DURATION_MS);
      setDisplay(rating * easeOutCubic(progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, rating]);

  return (
    <div ref={ref} className="flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: STAR_SCALE }).map((_, i) => {
        const fillPercentage = Math.max(0, Math.min(100, (display - i) * 100));
        return (
          <div key={i} className="relative h-4 w-4">
            <StarIcon className={cn('absolute inset-0 h-full w-full', emptyClass)} />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: `polygon(0 0, ${fillPercentage}% 0, ${fillPercentage}% 100%, 0 100%)`,
              }}
            >
              <StarIcon className={cn('h-full w-full', filledClass)} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
