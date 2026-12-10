export interface ComparableMetric {
  name: string;
  /** Stored on a 0–10 scale; displayed on a 0–5 scale (score / 2). */
  score: number;
}

export interface ComparableProduct {
  slug: string;
  name: string;
  title: string;
  subtitle?: string;
  categorySlug: string;
  categoryName: string;
  image?: string;
  /** 0–10 scale (for ScoreBadge, which renders score / 2 on the 0–5 scale). */
  score10: number | null;
  price?: string;
  mainTradeoff?: string;
  primaryRetailer?: { name: string; url: string };
  metrics: ComparableMetric[];
  specs: Record<string, string>;
  bestFor: string[];
  skipIf: string[];
  pros: string[];
  cons: string[];
}

export interface SpecFieldDef {
  label: string;
  keys: string[];
}

export const CATEGORY_SPEC_SCHEMA: Record<string, SpecFieldDef[]> = {
  'power-stations': [
    { label: 'Battery capacity', keys: ['Battery Capacity', 'Capacity'] },
    {
      label: 'Continuous AC output',
      keys: ['Inverter Power', 'Inverter Output', 'AC Output', 'Continuous Output', 'Rated Output'],
    },
    { label: 'Battery chemistry', keys: ['Battery Chemistry', 'Chemistry', 'Cell Chemistry'] },
    { label: 'Cycle life', keys: ['Cycle Life', 'Lifespan'] },
    { label: 'Max solar input', keys: ['Solar Input', 'Max Solar Input', 'Solar Charging'] },
    { label: 'AC recharge speed', keys: ['AC Charging', 'AC Input', 'Recharge Time'] },
    { label: 'UPS / switchover', keys: ['UPS', 'UPS Switchover', 'EPS / UPS'] },
    {
      label: 'Reported idle draw',
      keys: ['Independent Idle Draw', 'Idle Draw', 'No-Load Draw'],
    },
    { label: 'USB ports', keys: ['USB Ports', 'USB-C Output', 'USB Output'] },
    { label: 'Expansion support', keys: ['Expansion', 'Expandable Capacity', 'Extra Battery'] },
    { label: 'Weight', keys: ['Weight'] },
    { label: 'Dimensions', keys: ['Dimensions'] },
    { label: 'Warranty', keys: ['Warranty'] },
  ],
  headphones: [
    { label: 'Driver', keys: ['Driver Size', 'Driver', 'Drivers', 'Driver Type'] },
    { label: 'Noise control', keys: ['ANC Technology', 'ANC', 'Noise Cancellation'] },
    {
      label: 'Battery life (ANC on)',
      keys: ['Battery Life (ANC On)', 'Battery Life', 'Battery'],
    },
    { label: 'Battery life (ANC off)', keys: ['Battery Life (ANC Off)'] },
    { label: 'Quick charge', keys: ['Quick Charge', 'Fast Charge'] },
    { label: 'Bluetooth codecs', keys: ['Codecs Supported', 'Codec', 'Audio Codecs'] },
    { label: 'Bluetooth version', keys: ['Bluetooth Version', 'Bluetooth'] },
    { label: 'Multipoint', keys: ['Multipoint', 'Multi-Device'] },
    { label: 'Microphones', keys: ['Microphones', 'Mics'] },
    { label: 'Water / dust rating', keys: ['Water Resistance', 'IP Rating', 'Durability'] },
    { label: 'Folding / storage', keys: ['Foldable', 'Case', 'Design'] },
    {
      label: 'Charging & wired audio',
      keys: ['Charging & Wired Audio', 'Charging', 'Wired Audio'],
    },
    { label: 'Weight', keys: ['Weight'] },
  ],
  'action-cameras': [
    { label: 'Sensor', keys: ['Sensor'] },
    { label: 'Max video modes', keys: ['Video', 'Max Video'] },
    { label: 'Lens / aperture', keys: ['Lens', 'Lenses'] },
    { label: 'Stabilization', keys: ['Stabilization'] },
    { label: 'Waterproofing', keys: ['Waterproofing', 'Water Resistance'] },
    { label: 'Storage', keys: ['Storage', 'Internal Storage'] },
    { label: 'Battery', keys: ['Battery'] },
    { label: 'Displays', keys: ['Displays', 'Display', 'Screen'] },
    { label: 'Mounting', keys: ['Mounting'] },
    { label: 'Audio', keys: ['Audio'] },
    { label: 'Weight', keys: ['Weight'] },
  ],
  '360-cameras': [
    { label: 'Spherical 360 video', keys: ['360 Video', 'Video'] },
    { label: 'Sensors', keys: ['Sensors', 'Sensor'] },
    { label: 'Photo resolution', keys: ['Photos', 'Photo Resolution'] },
    { label: 'Lens repairability', keys: ['Lens Repair', 'Lenses'] },
    { label: 'Waterproofing', keys: ['Waterproofing'] },
    { label: 'Storage', keys: ['Storage'] },
    { label: 'Battery & runtime', keys: ['Battery'] },
    { label: 'Screen', keys: ['Screen', 'Display'] },
    { label: 'Single-lens mode', keys: ['Single Lens'] },
    { label: 'Weight', keys: ['Weight'] },
  ],
};

export interface NormalizedSpecRow {
  label: string;
  left: string;
  right: string;
  differs: boolean;
}

function lookupSpec(specs: Record<string, string>, candidateKeys: string[]): string | undefined {
  const lowerMap = new Map<string, string>();
  for (const [k, v] of Object.entries(specs)) {
    if (v && String(v).trim()) {
      lowerMap.set(k.toLowerCase().trim(), String(v).trim());
    }
  }
  for (const key of candidateKeys) {
    const hit = lowerMap.get(key.toLowerCase().trim());
    if (hit) return hit;
  }
  return undefined;
}

/**
 * Aligns specifications from two products using category-aware canonical labels,
 * falling back to shared raw keys when a category has extra fields.
 */
export function buildNormalizedSpecRows(
  categorySlug: string,
  leftSpecs: Record<string, string>,
  rightSpecs: Record<string, string>,
): NormalizedSpecRow[] {
  const schema = CATEGORY_SPEC_SCHEMA[categorySlug] ?? [];
  const rows: NormalizedSpecRow[] = [];
  const consumedKeys = new Set<string>();

  for (const field of schema) {
    const leftVal = lookupSpec(leftSpecs, field.keys);
    const rightVal = lookupSpec(rightSpecs, field.keys);
    if (!leftVal && !rightVal) continue;
    for (const k of field.keys) consumedKeys.add(k.toLowerCase().trim());
    const l = leftVal ?? 'Not specified';
    const r = rightVal ?? 'Not specified';
    rows.push({
      label: field.label,
      left: l,
      right: r,
      differs: l.toLowerCase() !== r.toLowerCase(),
    });
  }

  // Include any remaining exact-match keys present on both products (up to 12 total rows).
  if (rows.length < 10) {
    const rightLower = new Map<string, string>();
    for (const [k, v] of Object.entries(rightSpecs)) {
      if (v) rightLower.set(k.toLowerCase().trim(), String(v).trim());
    }
    for (const [k, v] of Object.entries(leftSpecs)) {
      if (rows.length >= 12) break;
      const norm = k.toLowerCase().trim();
      if (consumedKeys.has(norm) || norm === 'price') continue;
      const rightVal = rightLower.get(norm);
      if (v && rightVal) {
        consumedKeys.add(norm);
        const l = String(v).trim();
        rows.push({
          label: k,
          left: l,
          right: rightVal,
          differs: l.toLowerCase() !== rightVal.toLowerCase(),
        });
      }
    }
  }

  return rows;
}

export interface AlignedMetricRow {
  name: string;
  /** 0–5 display scale */
  leftScore5: number | null;
  /** 0–5 display scale */
  rightScore5: number | null;
}

export function alignRubricMetrics(
  leftMetrics: ComparableMetric[],
  rightMetrics: ComparableMetric[],
): AlignedMetricRow[] {
  const names: string[] = [];
  const seen = new Set<string>();
  for (const m of [...leftMetrics, ...rightMetrics]) {
    const key = m.name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      names.push(m.name);
    }
  }
  const leftMap = new Map(leftMetrics.map((m) => [m.name.toLowerCase(), m.score]));
  const rightMap = new Map(rightMetrics.map((m) => [m.name.toLowerCase(), m.score]));

  return names.map((name) => {
    const l = leftMap.get(name.toLowerCase());
    const r = rightMap.get(name.toLowerCase());
    return {
      name,
      leftScore5: l != null ? Number((l / 2).toFixed(1)) : null,
      rightScore5: r != null ? Number((r / 2).toFixed(1)) : null,
    };
  });
}
