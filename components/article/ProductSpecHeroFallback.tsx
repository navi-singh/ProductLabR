import React from 'react';
import { Aperture, BatteryCharging, Camera, Cpu, Headphones } from 'lucide-react';
import type { PostMetadata } from '@/components/PostMetadata';
import { ScoreBadge } from '@/components/ScoreBadge';
import { productNameFromTitle } from '@/lib/guide-data';

interface ProductSpecHeroFallbackProps {
  metadata: PostMetadata;
  categoryName?: string;
  calculatedOverallScore?: number;
}

const CATEGORY_SPEC_PRIORITY: Record<string, RegExp[]> = {
  'portable-power-stations': [
    /capacity|battery\s*capacity/i,
    /ac\s*output|output|inverter|usb-c\s*output/i,
    /chemistry|battery\s*type|cell/i,
    /weight/i,
    /solar|recharge|charging/i,
  ],
  '360-cameras': [
    /video|resolution|max\s*video/i,
    /sensor/i,
    /water|ip\s*rating/i,
    /weight/i,
    /battery|runtime/i,
  ],
  'action-cameras': [
    /video|resolution|max\s*video/i,
    /sensor/i,
    /water|ip\s*rating/i,
    /weight/i,
    /battery|runtime/i,
  ],
  headphones: [
    /noise\s*cancel|anc/i,
    /battery/i,
    /codec|bluetooth/i,
    /weight/i,
    /driver|water|ip/i,
  ],
};

function selectKeySpecs(
  specs: Record<string, string> | undefined,
  category?: string,
  limit = 4,
): [string, string][] {
  if (!specs) return [];
  const entries = Object.entries(specs).filter(
    ([key, value]) => key.trim() && typeof value === 'string' && value.trim(),
  );
  if (entries.length <= limit) return entries;

  const patterns = (category && CATEGORY_SPEC_PRIORITY[category]) || [];
  const selected: [string, string][] = [];
  const used = new Set<string>();

  for (const pattern of patterns) {
    if (selected.length >= limit) break;
    const match = entries.find(([key]) => !used.has(key) && pattern.test(key));
    if (match) {
      selected.push(match);
      used.add(match[0]);
    }
  }

  for (const entry of entries) {
    if (selected.length >= limit) break;
    if (!used.has(entry[0])) {
      selected.push(entry);
      used.add(entry[0]);
    }
  }

  return selected;
}

function CategoryIcon({ category }: { category?: string }) {
  const className = 'h-4 w-4 text-primary';
  switch (category) {
    case 'portable-power-stations':
      return <BatteryCharging className={className} aria-hidden="true" />;
    case 'headphones':
      return <Headphones className={className} aria-hidden="true" />;
    case '360-cameras':
      return <Aperture className={className} aria-hidden="true" />;
    case 'action-cameras':
      return <Camera className={className} aria-hidden="true" />;
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}

export function ProductSpecHeroFallback({
  metadata,
  categoryName,
  calculatedOverallScore,
}: ProductSpecHeroFallbackProps) {
  const keySpecs = selectKeySpecs(metadata.specs, metadata.category, 4);
  if (keySpecs.length === 0 && calculatedOverallScore == null) return null;

  const productName = productNameFromTitle(metadata.title);
  const displayScore = calculatedOverallScore != null ? calculatedOverallScore / 10 : null;
  const priceLabel =
    typeof metadata.price === 'string' &&
    metadata.price.trim() &&
    !/check\s+price/i.test(metadata.price)
      ? metadata.price.trim()
      : null;

  return (
    <section
      aria-label={`${productName} key specifications overview`}
      className="mb-6 overflow-hidden rounded-xl border border-neutral-200 bg-white p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] text-accent">
            <CategoryIcon category={metadata.category} />
            <span>{categoryName ? `${categoryName} · At a Glance` : 'Specs at a Glance'}</span>
          </div>
          <h2 className="mt-2 font-display text-xl font-semibold text-neutral-900 md:text-2xl">
            {productName}
          </h2>
          {metadata.keyStrength && (
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-neutral-500">
              {metadata.keyStrength}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {priceLabel && (
            <span className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-sm font-semibold text-neutral-900">
              {priceLabel}
            </span>
          )}
          {displayScore != null && <ScoreBadge score={displayScore} size="md" showLabel />}
        </div>
      </div>

      {keySpecs.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 gap-2.5 border-t border-neutral-200 pt-4 lg:grid-cols-4">
          {keySpecs.map(([label, value]) => (
            <div key={label} className="rounded-lg border border-neutral-100 bg-neutral-50 px-3.5 py-2.5">
              <dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-neutral-500">
                {label}
              </dt>
              <dd className="mt-1 text-[13px] font-semibold leading-snug text-neutral-900">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
