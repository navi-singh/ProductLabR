import type { PostMetadata } from '../components/PostMetadata';
import { SITE_URL, canonicalUrl } from './site-url';

export const SITE_NAME = 'Verdict Hound';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const MULTI_WORD_BRANDS = ['Goal Zero'];

export function absoluteUrl(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
}

/** Review titles read "<Product> Review: <angle>"; the product is the part before " Review" or ":". */
export function productNameFromTitle(title: string): string {
  const name = title.split(/\s+Review\b|:/i)[0].trim();
  return name || title;
}

export function brandFromProductName(name: string): string | undefined {
  const multi = MULTI_WORD_BRANDS.find((b) => name.toLowerCase().startsWith(b.toLowerCase()));
  if (multi) return multi;
  const first = name.split(/\s+/)[0];
  return first && first.length > 1 ? first : undefined;
}

export function organizationJsonLd() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: canonicalUrl('/'),
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` },
    publishingPrinciples: canonicalUrl('/methodology'),
    ethicsPolicy: canonicalUrl('/methodology'),
    correctionsPolicy: canonicalUrl('/methodology'),
    ownershipFundingInfo: canonicalUrl('/disclosure'),
    actionableFeedbackPolicy: canonicalUrl('/contact'),
  };
}

export function siteGraphJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationJsonLd(),
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        url: canonicalUrl('/'),
        inLanguage: 'en-US',
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}

function authorJsonLd(author?: string) {
  if (!author || /verdict hound/i.test(author)) {
    return { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME };
  }
  return { '@type': 'Person', name: author };
}

/**
 * Product is the primary entity so the page is eligible for product review
 * snippets; pros/cons map to positiveNotes/negativeNotes, which Google reads
 * for editorial reviews.
 */
export function reviewJsonLd(
  metadata: PostMetadata,
  opts: { url: string; ratingValue?: number; image?: string },
) {
  const productName = productNameFromTitle(metadata.title);
  const brand = brandFromProductName(productName);
  const itemList = (items: string[] | undefined, type: 'positiveNotes' | 'negativeNotes') =>
    items?.length
      ? {
          [type]: {
            '@type': 'ItemList',
            itemListElement: items.map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })),
          },
        }
      : {};

  const review = {
    '@type': 'Review',
    name: metadata.title,
    ...(metadata.subtitle ? { reviewBody: metadata.subtitle } : {}),
    url: opts.url,
    datePublished: metadata.date,
    dateModified: metadata.lastReviewed ?? metadata.date,
    author: authorJsonLd(metadata.author),
    publisher: { '@id': ORGANIZATION_ID },
    ...(opts.ratingValue !== undefined
      ? {
          reviewRating: {
            '@type': 'Rating',
            ratingValue: opts.ratingValue,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    ...itemList(metadata.pros, 'positiveNotes'),
    ...itemList(metadata.cons, 'negativeNotes'),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `${opts.url}#product`,
        name: productName,
        ...(brand ? { brand: { '@type': 'Brand', name: brand } } : {}),
        ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
        review,
      },
      {
        '@type': 'WebPage',
        '@id': opts.url,
        url: opts.url,
        name: metadata.title,
        ...(metadata.subtitle ? { description: metadata.subtitle } : {}),
        datePublished: metadata.date,
        dateModified: metadata.lastReviewed ?? metadata.date,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': `${opts.url}#product` },
        ...(opts.image ? { primaryImageOfPage: absoluteUrl(opts.image) } : {}),
      },
    ],
  };
}

export interface ItemListEntry {
  name: string;
  href: string;
}

/** Ranked list for best-of guides; Google uses ItemList for list-style carousels. */
export function itemListJsonLd(name: string, path: string, items: ItemListEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: canonicalUrl(path),
    numberOfItems: items.length,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: canonicalUrl(item.href),
    })),
  };
}
