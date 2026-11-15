'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/components/motion';

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** Returns `value`, tweened from the previously displayed value whenever it changes. */
export function useTweenedNumber(value: number, duration = 500): number {
  const [display, setDisplay] = useState(value);
  const displayRef = useRef(value);

  useEffect(() => {
    const from = displayRef.current;
    if (from === value || prefersReducedMotion()) {
      displayRef.current = value;
      setDisplay(value);
      return;
    }
    let frame = 0;
    let startTime: number | null = null;
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min(1, (now - startTime) / duration);
      const next = from + (value - from) * easeOutCubic(progress);
      displayRef.current = next;
      setDisplay(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return display;
}
