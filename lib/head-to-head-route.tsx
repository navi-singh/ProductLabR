import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HeadToHeadView } from '@/components/HeadToHeadView';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { emptyRouteSlug } from '@/data/static-export.json';
import { getComparisonsByCategory, getComparisonsForProduct } from '@/lib/comparisons';
import {
  buildHeadToHeadMatchupData,
  faqPageJsonLd,
  getDynamicMatchupsForCategory,
} from '@/lib/head-to-head';
import { canonicalUrl } from '@/lib/site-url';

export function buildMatchupStaticParams(categorySlug: string): { matchup: string }[] {
  const matchups = getDynamicMatchupsForCategory(categorySlug).map((m) => ({
    matchup: m.matchupSlug,
  }));
  return matchups.length ? matchups : [{ matchup: emptyRouteSlug }];
}

export function buildMatchupMetadata(categorySlug: string, matchupSlug: string): Metadata {
  if (matchupSlug === emptyRouteSlug) notFound();
  const data = buildHeadToHeadMatchupData(categorySlug, matchupSlug);
  if (!data) notFound();

  const seoTitle = `${data.title}: Side-by-Side Comparison`;
  return {
    title: seoTitle.length > 44 ? { absolute: `${seoTitle} | Verdict Hound` } : seoTitle,
    description: data.description,
    alternates: {
      canonical: canonicalUrl(data.path),
    },
    openGraph: {
      title: `${data.title} | Verdict Hound`,
      description: data.description,
      type: 'article',
      siteName: 'Verdict Hound',
      url: canonicalUrl(data.path),
    },
  };
}

export function renderMatchupPage(categorySlug: string, matchupSlug: string) {
  if (matchupSlug === emptyRouteSlug) notFound();
  const data = buildHeadToHeadMatchupData(categorySlug, matchupSlug);
  if (!data) notFound();

  const guideItems = [
    { name: data.left.name, href: `/articles/${data.left.slug}` },
    { name: data.right.name, href: `/articles/${data.right.slug}` },
  ];
  const faqSchema = faqPageJsonLd(data.faqs);

  const seen = new Set<string>([data.path]);
  const directRelated = [
    ...getComparisonsForProduct(data.left.slug),
    ...getComparisonsForProduct(data.right.slug),
  ].filter((c) => {
    if (seen.has(c.href)) return false;
    seen.add(c.href);
    return true;
  });

  const categoryFallback = getComparisonsByCategory(categorySlug).filter(
    (c) => !seen.has(c.href),
  );
  const relatedMatchups = [...directRelated, ...categoryFallback].slice(0, 6);

  return (
    <>
      <GuideJsonLd
        title={data.title}
        description={data.description}
        path={data.path}
        items={guideItems}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <HeadToHeadView data={data} relatedMatchups={relatedMatchups} />
    </>
  );
}
