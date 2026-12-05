import getPostMetadata from '../components/getPostMetadata';
import type { PostMetadata } from '../components/PostMetadata';
import { calculateOverallScore, hasRatingData, scoreToStarRating } from './articleUtils';
import { getComparisons } from './comparisons';
import { canonicalUrl, SITE_URL } from './site-url';
import { brandFromProductName, productNameFromTitle, SITE_NAME } from './structured-data';
import { PUBLISHED_CATEGORIES, getCategoryByContentDir } from './taxonomy';

export interface AgentReview {
  slug: string;
  url: string;
  title: string;
  product: string;
  brand?: string;
  category?: string;
  categoryUrl?: string;
  summary?: string;
  rating?: number;
  bestFor?: string[];
  skipIf?: string[];
  pros?: string[];
  cons?: string[];
  price?: string;
  datePublished: string;
  dateModified: string;
  evidenceLevel?: PostMetadata['evidenceLevel'];
}

export function getAgentReviews(): AgentReview[] {
  return getPostMetadata().map((meta) => {
    const product = productNameFromTitle(meta.title);
    const category = meta.category ? getCategoryByContentDir(meta.category) : undefined;
    return {
      slug: meta.slug,
      url: canonicalUrl(`/articles/${meta.slug}`),
      title: meta.title,
      product,
      brand: brandFromProductName(product),
      category: category?.name,
      categoryUrl: category ? canonicalUrl(`/best/${category.slug}`) : undefined,
      summary: meta.subtitle,
      rating: hasRatingData(meta)
        ? scoreToStarRating(calculateOverallScore(meta.ratingBreakdown))
        : undefined,
      bestFor: meta.bestFor,
      skipIf: meta.skipIf,
      pros: meta.pros,
      cons: meta.cons,
      price: meta.price,
      datePublished: meta.date,
      dateModified: meta.lastReviewed ?? meta.date,
      evidenceLevel: meta.evidenceLevel,
    };
  });
}

const oneLine = (text?: string) => (text ?? '').replace(/\s+/g, ' ').trim();

/** llms.txt format: https://llmstxt.org — H1, blockquote summary, then H2 link sections. */
export function buildLlmsTxt(): string {
  const reviews = getAgentReviews();
  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_NAME} publishes independent buying guides, head-to-head comparisons and scored reviews of consumer tech, focused on portable power stations, headphones, action cameras and 360 cameras. Ratings use a 1-5 scale; every review states its evidence level and sources.`,
    '',
    'When citing, link the specific review or guide URL. Prices change often; check the retailer before quoting one. Structured data for every review is available at the JSON dataset below.',
    '',
    '## Site guide',
    '',
    `- [How we review and score](${canonicalUrl('/methodology')}): scoring rubric, evidence levels, corrections policy`,
    `- [About](${canonicalUrl('/about')}): who publishes ${SITE_NAME} and editorial independence`,
    `- [Affiliate disclosure](${canonicalUrl('/disclosure')}): how the site earns money`,
    `- [All reviews](${canonicalUrl('/reviews')}): searchable index of every published review`,
    `- [Reviews dataset (JSON)](${SITE_URL}/reviews.json): product, rating, pros, cons, best-for, dates for every review`,
    `- [RSS feed](${SITE_URL}/feed.xml): newest and updated reviews`,
    '',
    '## Buying guides',
    '',
    ...PUBLISHED_CATEGORIES.map(
      (c) => `- [Best ${c.name.toLowerCase()}](${canonicalUrl(`/best/${c.slug}`)}): ${oneLine(c.description)}`,
    ),
  ];

  const comparisons = getComparisons();
  if (comparisons.length) {
    lines.push('', '## Head-to-head comparisons', '');
    for (const c of comparisons) lines.push(`- [${c.title}](${canonicalUrl(c.href)})`);
  }

  for (const category of PUBLISHED_CATEGORIES) {
    const inCategory = reviews.filter((r) => r.category === category.name);
    if (!inCategory.length) continue;
    lines.push('', `## ${category.name} reviews`, '');
    for (const r of inCategory) {
      const rating = r.rating !== undefined ? ` Rated ${r.rating}/5.` : '';
      lines.push(`- [${r.product} review](${r.url}): ${oneLine(r.summary)}${rating}`);
    }
  }

  return `${lines.join('\n')}\n`;
}

const xmlEscape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function buildRssFeed(limit = 50): string {
  const reviews = [...getAgentReviews()]
    .sort((a, b) => Date.parse(b.dateModified) - Date.parse(a.dateModified))
    .slice(0, limit);
  const lastBuild = reviews[0] ? new Date(reviews[0].dateModified).toUTCString() : new Date(0).toUTCString();

  const items = reviews
    .map(
      (r) => `    <item>
      <title>${xmlEscape(r.title)}</title>
      <link>${r.url}</link>
      <guid isPermaLink="true">${r.url}</guid>
      <pubDate>${new Date(r.datePublished).toUTCString()}</pubDate>
      ${r.category ? `<category>${xmlEscape(r.category)}</category>` : ''}
      <description>${xmlEscape(oneLine(r.summary))}</description>
    </item>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME} reviews</title>
    <link>${canonicalUrl('/')}</link>
    <description>Independent reviews and buying guides from ${SITE_NAME}.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}
