import { test, expect } from '@playwright/test';
import sitemap from '../app/sitemap';
import {
  findComparisonForPair,
  getComparisons,
  getComparisonsByCategory,
  getComparisonsForProduct,
} from '../lib/comparisons';
import {
  CURATED_MATCHUPS,
  buildHeadToHeadMatchupData,
  faqPageJsonLd,
  getAllComparableProducts,
} from '../lib/head-to-head';
import { canonicalUrl } from '../lib/site-url';
import { PUBLISHED_CATEGORIES } from '../lib/taxonomy';

test('all curated matchups hydrate cleanly and reach sitemap and category helpers', () => {
  const all = getComparisons();
  expect(all.length).toBeGreaterThanOrEqual(60);

  const sitemapUrls = new Set(sitemap().map((entry) => entry.url));
  for (const comparison of all) {
    expect(sitemapUrls.has(canonicalUrl(comparison.href)), comparison.href).toBe(true);
    expect(comparison.title).toContain(' vs ');
  }

  for (const category of PUBLISHED_CATEGORIES) {
    expect(getComparisonsByCategory(category.slug).length, category.slug).toBeGreaterThan(0);
  }
});

test('hydrated matchup data preserves 5-point rubric scale, specs, FAQs, and honest claims', () => {
  for (const spec of CURATED_MATCHUPS) {
    const data = buildHeadToHeadMatchupData(spec.categorySlug, spec.matchupSlug);
    expect(data, `${spec.categorySlug}/${spec.matchupSlug}`).not.toBeNull();
    expect(data!.left.slug).not.toBe(data!.right.slug);
    expect(data!.specRows.length).toBeGreaterThanOrEqual(4);
    expect(data!.faqs.length).toBeGreaterThanOrEqual(3);

    for (const row of data!.rubricRows) {
      if (row.leftScore5 != null) {
        expect(row.leftScore5).toBeGreaterThanOrEqual(0);
        expect(row.leftScore5).toBeLessThanOrEqual(5);
      }
      if (row.rightScore5 != null) {
        expect(row.rightScore5).toBeGreaterThanOrEqual(0);
        expect(row.rightScore5).toBeLessThanOrEqual(5);
      }
    }

    // No hands-on lab-testing claims in synthesized comparison copy
    const combinedText = [
      data!.description,
      spec.verdict,
      spec.decisionHeading,
      ...spec.decisionParagraphs,
    ].join(' ');
    expect(combinedText).not.toMatch(/\b(?:we tested|in our lab|hands-on testing)\b/i);

    const schema = faqPageJsonLd(data!.faqs);
    expect(schema?.['@type']).toBe('FAQPage');
    expect(schema?.mainEntity.length).toBe(data!.faqs.length);
  }
});

test('interactive compare catalog and product back-links resolve bidirectional pairs', () => {
  const catalog = getAllComparableProducts();
  expect(catalog.length).toBeGreaterThanOrEqual(100);

  const xm5Matchups = getComparisonsForProduct('sony_wh1000xm5');
  expect(xm5Matchups.length).toBeGreaterThanOrEqual(4);

  const forward = findComparisonForPair('sony_wf1000xm5', 'apple_airpods_pro_2');
  const reverse = findComparisonForPair('apple_airpods_pro_2', 'sony_wf1000xm5');
  expect(forward?.href).toBe('/best/headphones/compare/sony-wf-1000xm5-vs-apple-airpods-pro-2');
  expect(reverse?.href).toBe(forward?.href);
});
