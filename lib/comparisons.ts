import fs from 'fs';
import path from 'path';
import { getPostBySlug } from './Posts';
import { articleScore } from './articleUtils';
import { productNameFromTitle } from './guide-data';
import { CURATED_MATCHUPS } from './head-to-head';
import { getCategoryBySlug, isCategoryPublished } from './taxonomy';

// Slugs are lower-cased, so brand capitalisation has to be restored explicitly.
const BRAND_CASING: Record<string, string> = {
  ecoflow: 'EcoFlow',
  anker: 'Anker',
  solix: 'SOLIX',
  bluetti: 'Bluetti',
  jackery: 'Jackery',
  pecron: 'Pecron',
  dji: 'DJI',
  insta360: 'Insta360',
  gopro: 'GoPro',
  hero12: 'HERO12',
  hero13: 'HERO13',
  sony: 'Sony',
  bose: 'Bose',
  apple: 'Apple',
  airpods: 'AirPods',
  sennheiser: 'Sennheiser',
  samsung: 'Samsung',
  google: 'Google',
  jabra: 'Jabra',
  beats: 'Beats',
  wh: 'WH',
  wf: 'WF',
  '1000xm4': '1000XM4',
  '1000xm5': '1000XM5',
  x3: 'X3',
  x4: 'X4',
  x5: 'X5',
  x6: 'X6',
  ii: 'II',
  v2: 'V2',
  c1000: 'C1000',
  c2000: 'C2000',
  c300x: 'C300X',
  c800x: 'C800X',
  f3800: 'F3800',
  f5000lfp: 'F5000LFP',
  e3800: 'E3800',
  e10: 'E10',
  ac180: 'AC180',
  q45: 'Q45',
  vs: 'vs',
  tv: 'TV',
  oled: 'OLED',
  qled: 'QLED',
  usb: 'USB',
  gen2: 'Gen 2',
};

function prettify(segment: string): string {
  return segment
    .split('-')
    .map((word) => BRAND_CASING[word] ?? word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
    .replace(/\b(WH|WF) (1000XM\d+)\b/g, '$1-$2');
}

/** Known product pairs for bespoke static `app/best/<category>/compare/<slug>/page.tsx` routes. */
const STATIC_ROUTE_PAIRS: Record<string, { leftSlug: string; rightSlug: string; summary?: string }> =
  {
    '/best/360-cameras/compare/insta360-x5-vs-dji-osmo-360': {
      leftSlug: 'insta360_x5',
      rightSlug: 'dji_osmo_360',
      summary: 'Replaceable lenses & dive readiness vs 105GB built-in storage and 8K/50fps.',
    },
    '/best/360-cameras/compare/insta360-x6-vs-dji-osmo-360-ii': {
      leftSlug: 'insta360_x6',
      rightSlug: 'dji_osmo_360_ii',
      summary: '20m waterproofing & 140-min 8K/30 endurance vs native 8K/60fps & 105GB storage.',
    },
    '/best/360-cameras/compare/insta360-x6-vs-x5': {
      leftSlug: 'insta360_x6',
      rightSlug: 'insta360_x5',
      summary: 'Dual 1/1.1-inch square sensors, 8K/50 & 47GB storage vs discounted 8K/30 value.',
    },
    '/best/action-cameras/compare/dji-osmo-action-6-vs-dji-osmo-action-5-pro': {
      leftSlug: 'dji_osmo_action_6',
      rightSlug: 'dji_osmo_action_5_pro',
      summary: '1:1 square sensor & variable f/2.0–f/4.0 aperture vs lower-cost 4K120 workhorse.',
    },
    '/best/action-cameras/compare/dji-osmo-action-6-vs-gopro-hero13-black': {
      leftSlug: 'dji_osmo_action_6',
      rightSlug: 'gopro_hero13_black',
      summary: 'Square open-gate & 50GB built-in memory vs GPS telemetry & HB-Series lens mods.',
    },
    '/best/headphones/compare/sony-wh-1000xm5-vs-bose-quietcomfort-ultra': {
      leftSlug: 'sony_wh1000xm5',
      rightSlug: 'bose_qc_ultra_headphones',
      summary: '30-hour battery, LDAC & call clarity vs folding travel comfort & Immersive Audio.',
    },
    '/best/power-stations/compare/anker-solix-c1000-gen-2-vs-ecoflow-delta-3-plus': {
      leftSlug: 'anker_solix_c1000_gen2',
      rightSlug: 'ecoflow_delta_3_plus',
      summary: '2,000W lighter single-box output vs 1,000W dual solar & 5kWh battery expansion.',
    },
    '/best/power-stations/compare/bluetti-elite-200-v2-vs-anker-solix-c2000-gen2': {
      leftSlug: 'bluetti_elite_200_v2',
      rightSlug: 'anker_solix_c2000_gen2',
      summary: '2,600W continuous output & cycle longevity vs lighter carry & lower idle draw.',
    },
    '/best/power-stations/compare/ecoflow-delta-3-plus-vs-anker-solix-c1000': {
      leftSlug: 'ecoflow_delta_3_plus',
      rightSlug: 'anker_solix_c1000',
      summary: '1,000W dual-MPPT solar & sub-10ms UPS vs compact footprint & value pricing.',
    },
    '/best/power-stations/compare/ecoflow-delta-pro-ultra-x-vs-anker-solix-e10': {
      leftSlug: 'ecoflow_delta_pro_ultra_x',
      rightSlug: 'anker_solix_e10',
      summary: 'Modular whole-home 240V tower ecosystems compared on output, solar, and install.',
    },
    '/best/power-stations/compare/jackery-explorer-2000-v2-vs-bluetti-elite-200-v2': {
      leftSlug: 'jackery_explorer_2000_v2',
      rightSlug: 'bluetti_elite_200_v2',
      summary: '39.5 lb 2kWh portability vs 2,600W continuous AC & 1,000W solar headroom.',
    },
  };

export interface Comparison {
  href: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  leftSlug?: string;
  rightSlug?: string;
  leftName?: string;
  rightName?: string;
  leftImage?: string;
  rightImage?: string;
  /** 0–10 scale for ScoreBadge (which renders score / 2 on the 0–5 scale). */
  leftScore10?: number | null;
  rightScore10?: number | null;
  summary?: string;
}

function enrichPair(
  base: { href: string; title: string; categorySlug: string; categoryName: string },
  pair?: { leftSlug: string; rightSlug: string; summary?: string },
): Comparison {
  if (!pair) return base;
  const leftPost = getPostBySlug(pair.leftSlug);
  const rightPost = getPostBySlug(pair.rightSlug);
  const leftRaw = leftPost ? articleScore(leftPost.metadata) : null;
  const rightRaw = rightPost ? articleScore(rightPost.metadata) : null;
  const leftName = leftPost ? productNameFromTitle(leftPost.metadata.title) : undefined;
  const rightName = rightPost ? productNameFromTitle(rightPost.metadata.title) : undefined;

  return {
    ...base,
    title: leftName && rightName ? `${leftName} vs ${rightName}` : base.title,
    leftSlug: pair.leftSlug,
    rightSlug: pair.rightSlug,
    leftName,
    rightName,
    leftImage: leftPost?.metadata.productImage || leftPost?.metadata.image,
    rightImage: rightPost?.metadata.productImage || rightPost?.metadata.image,
    leftScore10: leftRaw != null ? Number((leftRaw / 10).toFixed(1)) : null,
    rightScore10: rightRaw != null ? Number((rightRaw / 10).toFixed(1)) : null,
    summary: pair.summary,
  };
}

/**
 * Discovers both bespoke static `app/best/<category>/compare/<slug>` pages and
 * curated dynamic head-to-head matchups from `lib/head-to-head.ts`.
 */
export function getComparisons(): Comparison[] {
  const bestDir = path.join(process.cwd(), 'app', 'best');
  const byHref = new Map<string, Comparison>();

  // 1. Bespoke static comparison folders
  for (const categoryEntry of fs.readdirSync(bestDir, { withFileTypes: true })) {
    if (!categoryEntry.isDirectory() || categoryEntry.name.startsWith('[')) continue;
    if (!isCategoryPublished(categoryEntry.name)) continue;

    const compareDir = path.join(bestDir, categoryEntry.name, 'compare');
    if (!fs.existsSync(compareDir)) continue;

    const category = getCategoryBySlug(categoryEntry.name);

    for (const entry of fs.readdirSync(compareDir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('[')) continue;
      if (!fs.existsSync(path.join(compareDir, entry.name, 'page.tsx'))) continue;

      const href = `/best/${categoryEntry.name}/compare/${entry.name}`;
      byHref.set(
        href,
        enrichPair(
          {
            href,
            title: prettify(entry.name),
            categorySlug: categoryEntry.name,
            categoryName: category?.shortName ?? prettify(categoryEntry.name),
          },
          STATIC_ROUTE_PAIRS[href],
        ),
      );
    }
  }

  // 2. Curated dynamic matchups
  for (const m of CURATED_MATCHUPS) {
    if (!isCategoryPublished(m.categorySlug)) continue;
    const href = `/best/${m.categorySlug}/compare/${m.matchupSlug}`;
    if (byHref.has(href)) continue;
    if (!getPostBySlug(m.leftSlug) || !getPostBySlug(m.rightSlug)) continue;

    const category = getCategoryBySlug(m.categorySlug);
    byHref.set(
      href,
      enrichPair(
        {
          href,
          title: prettify(m.matchupSlug),
          categorySlug: m.categorySlug,
          categoryName: category?.shortName ?? prettify(m.categorySlug),
        },
        {
          leftSlug: m.leftSlug,
          rightSlug: m.rightSlug,
          summary: m.subtitle,
        },
      ),
    );
  }

  return Array.from(byHref.values()).sort((a, b) => a.title.localeCompare(b.title));
}

export function getComparisonsByCategory(categorySlug: string): Comparison[] {
  return getComparisons().filter((c) => c.categorySlug === categorySlug);
}

export function getComparisonsForProduct(productSlug: string): Comparison[] {
  return getComparisons().filter(
    (c) => c.leftSlug === productSlug || c.rightSlug === productSlug,
  );
}

export function findComparisonForPair(slugA: string, slugB: string): Comparison | undefined {
  return getComparisons().find(
    (c) =>
      (c.leftSlug === slugA && c.rightSlug === slugB) ||
      (c.leftSlug === slugB && c.rightSlug === slugA),
  );
}
