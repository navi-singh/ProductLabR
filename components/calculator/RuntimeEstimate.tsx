'use client';

import { useTweenedNumber } from './use-tweened-number';

/** Hours shown as a full battery bar; runtime beyond a day is capped visually. */
const FULL_BAR_HOURS = 24;

export function formatRuntime(hours: number): string {
  return hours < 1 ? `${Math.max(1, Math.round(hours * 60))} minutes` : `${hours.toFixed(1)} hours`;
}

interface RuntimeEstimateProps {
  runtimeHours: number;
}

export function RuntimeEstimate({ runtimeHours }: RuntimeEstimateProps) {
  const tweened = useTweenedNumber(runtimeHours);
  const fill = Math.min(1, Math.max(0, runtimeHours / FULL_BAR_HOURS));

  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="flex shrink-0 items-center">
        <span className="relative h-3 w-16 overflow-hidden rounded-[3px] border border-neutral-300 bg-neutral-100 p-px">
          <span
            className="block h-full origin-left rounded-[2px] bg-success transition-transform duration-700 ease-out"
            style={{ transform: `scaleX(${fill})` }}
          />
        </span>
        <span className="ml-px h-1.5 w-0.5 rounded-r-sm bg-neutral-300" />
      </span>
      <span className="tabular-nums">
        About <span aria-hidden="true">{formatRuntime(tweened)}</span>
        <span className="sr-only">{formatRuntime(runtimeHours)}</span>
      </span>
    </span>
  );
}
