import fs from 'fs';
import path from 'path';
import { MetadataRoute } from 'next';
import { getAllPostSlugs, getPostBySlug } from '../lib/Posts';
import { getComparisons } from '../lib/comparisons';
import { canonicalUrl } from '../lib/site-url';
import { PUBLISHED_CATEGORIES, isPublishedGuidePath } from '../lib/taxonomy';

export const dynamic = 'force-static';

// Pages that render but carry `robots: noindex`.
const NOINDEX_ROUTES = new Set(['/learn']);

/**
 * Walks the App Router tree for statically rendered pages.
 *
 * This used to be a hand-maintained array of twelve paths covering only power
 * stations and cameras, which left roughly 38 of the 50 `/best` pages — the
 * highest commercial-intent pages on the site, including seven category hubs —
 * entirely absent from the sitemap. Deriving the list means a new route is
 * announced to search engines the moment it exists.
 */
function getStaticRoutes(): string[] {
  const appDir = path.join(process.cwd(), 'app');
  const routes: string[] = [];

  function walk(dir: string, segments: string[]): void {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;

      const name = entry.name;
      // Dynamic segments are enumerated from content, route groups and private
      // folders are not routable, and api routes are not pages.
      if (name.startsWith('[') || name.startsWith('(') || name.startsWith('_') || name === 'api') {
        continue;
      }

      const nextSegments = [...segments, name];
      if (!isPublishedGuidePath(`/${nextSegments.join('/')}`)) continue;
      const childDir = path.join(dir, name);

      if (fs.existsSync(path.join(childDir, 'page.tsx'))) {
        routes.push(`/${nextSegments.join('/')}`);
      }

      walk(childDir, nextSegments);
    }
  }

  walk(appDir, []);

  // Category hubs without a bespoke `app/best/<slug>/` directory are served by
  // the `[category]` dynamic segment, which the walk above skips. Deriving them
  // from the taxonomy keeps every hub in the sitemap regardless of which of the
  // two routing paths renders it.
  for (const category of PUBLISHED_CATEGORIES) {
    routes.push(`/best/${category.slug}`);
  }

  for (const comparison of getComparisons()) {
    routes.push(comparison.href);
  }

  return Array.from(new Set(routes))
    .filter((route) => !NOINDEX_ROUTES.has(route))
    .sort();
}

function priorityFor(route: string): number {
  if (route === '') return 1;
  if (route === '/best' || route === '/reviews') return 0.9;
  if (route.startsWith('/best/')) return 0.8;
  return 0.6;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = ['', ...getStaticRoutes()].map((route) => ({
    url: canonicalUrl(route),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: priorityFor(route),
  }));

  // Google and Bing ignore priority/changefreq but use an accurate lastmod to
  // schedule recrawls, so it is emitted only where a real review date exists.
  const articleEntries: MetadataRoute.Sitemap = getAllPostSlugs().map((slug) => {
    const meta = getPostBySlug(slug)?.metadata;
    const lastModified = meta?.lastReviewed ?? meta?.date;
    return {
      url: canonicalUrl(`/articles/${slug}`),
      ...(lastModified && !Number.isNaN(Date.parse(lastModified))
        ? { lastModified: new Date(lastModified) }
        : {}),
      changeFrequency: 'monthly',
      priority: 0.7,
    };
  });

  return [...staticEntries, ...articleEntries];
}
