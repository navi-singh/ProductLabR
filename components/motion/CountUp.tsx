'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { prefersReducedMotion, useInView } from './use-in-view';

interface CountUpProps {
  value: number;
  decimals?: number;
  /** Animation length in milliseconds. */
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts up to `value` when scrolled into view and re-animates between values when
 * `value` changes. The final value is always exposed to assistive tech and crawlers.
 */
export function CountUp({
  value,
  decimals = 1,
  duration = 900,
  delay = 0,
  prefix = '',
  suffix = '',
  className,
}: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [display, setDisplay] = useState(value);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setDisplay(value);
      setStarted(true);
      return;
    }
    const startValue = started ? display : 0;
    let frame = 0;
    let startTime: number | null = null;
    const timeout = window.setTimeout(
      () => {
        const tick = (now: number) => {
          if (startTime === null) startTime = now;
          const progress = Math.min(1, (now - startTime) / duration);
          setDisplay(startValue + (value - startValue) * easeOutCubic(progress));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        setStarted(true);
        frame = requestAnimationFrame(tick);
      },
      started ? 0 : delay,
    );
    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
    // display is intentionally excluded: it is the animation's own output.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, duration, delay]);

  const final = `${prefix}${value.toFixed(decimals)}${suffix}`;
  return (
    <span
      ref={ref}
      data-reveal="fade"
      data-revealed={inView ? 'true' : undefined}
      className={cn('tabular-nums', className)}
    >
      <span aria-hidden="true">{`${prefix}${display.toFixed(decimals)}${suffix}`}</span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
