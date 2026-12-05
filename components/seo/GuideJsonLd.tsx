import { getPostBySlug } from '@/lib/Posts';
import { canonicalUrl } from '@/lib/site-url';
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  itemListJsonLd,
  productNameFromTitle,
} from '@/lib/structured-data';

interface GuideItem {
  name: string;
  href: string;
}

/**
 * A guide is only as fresh as its stalest pick, so this is the oldest check date
 * among the linked reviews; undefined unless every pick has a valid date.
 */
export function guideLastChecked(items: GuideItem[]): string | undefined {
  const dates = items
    .map((item) => item.href.match(/^\/articles\/([^/?#]+)/)?.[1])
    .map((slug) => (slug ? getPostBySlug(slug)?.metadata : undefined))
    .map((meta) => meta?.lastReviewed ?? meta?.date);
  if (!dates.length || dates.some((d) => !d || Number.isNaN(Date.parse(d)))) return undefined;
  return (dates as string[]).sort()[0];
}

export function GuideJsonLd({
  title,
  description,
  path,
  items,
}: {
  title: string;
  description: string;
  path: string;
  items: GuideItem[];
}) {
  const url = canonicalUrl(path);
  const modified = guideLastChecked(items);
  const { '@context': _ctx, ...list } = itemListJsonLd(
    title,
    path,
    items.map((item) => ({ name: productNameFromTitle(item.name), href: item.href })),
  );

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: title,
        description,
        url,
        ...(modified ? { dateModified: modified } : {}),
        author: { '@id': ORGANIZATION_ID },
        publisher: { '@id': ORGANIZATION_ID },
        isPartOf: { '@id': WEBSITE_ID },
        mainEntityOfPage: url,
        about: { '@id': `${url}#list` },
      },
      { ...list, '@id': `${url}#list` },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export function GuideUpdatedNote({ items, className }: { items: GuideItem[]; className?: string }) {
  const modified = guideLastChecked(items);
  if (!modified) return null;
  // Review dates are date-only strings, parsed as UTC midnight; format in UTC so they don't shift a day.
  return (
    <p className={className ?? 'mt-3 text-xs text-white/70'}>
      Every pick checked since <time dateTime={modified}>
        {new Date(modified).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          timeZone: 'UTC',
        })}
      </time> ·{' '}
      <a href="/methodology/" className="underline hover:no-underline">
        How we review
      </a>
    </p>
  );
}
