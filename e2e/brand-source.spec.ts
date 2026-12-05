import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import sharp from 'sharp';
import ArticlePage, { generateMetadata, generateStaticParams } from '../app/articles/[slug]/page';
import AboutPage, { metadata as aboutMetadata } from '../app/about/page';
import { metadata as monitorMetadata } from '../app/best/monitors/page';
import sitemap from '../app/sitemap';
import { AuthorBio } from '../components/article/AuthorBio';
import { Footer } from '../components/Footer';
import { decodeEntities } from '../components/TableOfContents';
import { getAllPostSlugs, getPostBySlug } from '../lib/Posts';
import { getArticleRedirect } from '../lib/redirects';
import { rootMetadata } from '../lib/site-metadata';
import { SITE_URL, canonicalUrl } from '../lib/site-url';
import { ORGANIZATION_ID } from '../lib/structured-data';
import { isCategoryPublished, isPublishedGuidePath } from '../lib/taxonomy';
import routeBaseline from './fixtures/pre-rebrand-routes.json';

const root = path.join(__dirname, '..');
const read = (file: string) => fs.readFileSync(path.join(root, file), 'utf8');

test('table of contents decodes heading entities without a browser', () => {
  expect(decodeEntities('Power &amp; output &#38; &#x26; &unknown;')).toBe(
    'Power & output & & &unknown;',
  );
});

test('the AirPods image credit includes its source, licence and modifications', () => {
  const footer = read('components/Footer.tsx');
  expect(footer).toContain('Fifth-generation_AirPods_in_their_charging_case.jpg');
  expect(footer).toContain('Cheeseburgahhh');
  expect(footer).toContain('https://creativecommons.org/licenses/by-sa/4.0/');
  expect(footer).toContain('resized and converted to WebP');
});

test('review articles retain independent power measurements without naming the source', () => {
  const posts = path.join(root, 'posts');
  for (const category of fs.readdirSync(posts, { withFileTypes: true })) {
    if (!category.isDirectory()) continue;
    const directory = path.join(posts, category.name);
    for (const file of fs.readdirSync(directory).filter((entry) => entry.endsWith('.md'))) {
      expect(
        fs.readFileSync(path.join(directory, file), 'utf8'),
        `${category.name}/${file}`,
      ).not.toMatch(/solar\s*lab|thesolarlab\.com/i);
    }
  }
  const s2000 = read('posts/portable-power-stations/anker_solix_s2000.md');
  expect(s2000).toContain('about 6W with the AC inverter on and no load');
  expect(s2000).toContain('not a measured continuous refrigerator run');
  expect(read('posts/portable-power-stations/ecoflow_trail_300_dc.md')).toContain(
    'DC-only standby, not an AC-inverter measurement',
  );
});

function sourcePost(category: string, slug: string) {
  return matter(read(`posts/${category}/${slug}.md`));
}

function sourceCategory(slug: string): string | undefined {
  const postsDirectory = path.join(root, 'posts');
  if (fs.existsSync(path.join(postsDirectory, `${slug}.md`))) return 'general';
  return fs
    .readdirSync(postsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .find((entry) => fs.existsSync(path.join(postsDirectory, entry.name, `${slug}.md`)))?.name;
}

interface SourceNode {
  type: unknown;
  props: {
    children?: unknown;
    dangerouslySetInnerHTML?: { __html: string };
    [key: string]: unknown;
  };
}

function findNode(
  value: unknown,
  predicate: (node: SourceNode) => boolean,
): SourceNode | undefined {
  if (Array.isArray(value)) {
    for (const child of value) {
      const found = findNode(child, predicate);
      if (found) return found;
    }
    return undefined;
  }
  if (!value || typeof value !== 'object' || !('props' in value)) return undefined;
  const node = value as SourceNode;
  return predicate(node) ? node : findNode(node.props.children, predicate);
}

function textContent(value: unknown): string {
  if (Array.isArray(value)) return value.map(textContent).join('');
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (!value || typeof value !== 'object' || !('props' in value)) return '';
  return textContent((value as SourceNode).props.children);
}

function reviewSchema(page: unknown) {
  const script = findNode(
    page,
    (node) => node.type === 'script' && node.props.type === 'application/ld+json',
  );
  expect(script?.props.dangerouslySetInnerHTML?.__html).toBeTruthy();
  const { '@graph': graph } = JSON.parse(script!.props.dangerouslySetInnerHTML!.__html);
  return graph.find((entity: { '@type': string }) => entity['@type'] === 'Product').review;
}

test('publication identity reaches navigation, page copy, metadata and consent copy', () => {
  const header = read('components/Header.tsx');
  const layout = read('app/layout.tsx');
  const consent = read('components/CookieConsent.tsx');
  const about = textContent(AboutPage());
  const footer = textContent(Footer());
  expect(header).toContain('aria-label="Verdict Hound home"');
  expect(header).toContain('VERDICT HOUND');
  expect(layout).toContain('export const metadata: Metadata = rootMetadata;');
  expect(rootMetadata.title.template).toBe('%s | Verdict Hound');
  expect(aboutMetadata.title).toBe('About');
  expect(monitorMetadata.title).toBe('Best Monitors 2025 - Expert Reviews & Buying Guide');
  expect(about).toContain('About Verdict Hound');
  expect(footer).toContain('VERDICT HOUND');
  expect(footer).toContain('Verdict Hound. All rights reserved.');
  expect(consent).toContain('Verdict Hound uses Google Analytics');
  expect(rootMetadata.openGraph.siteName).toBe('Verdict Hound');
  expect(rootMetadata.publisher).toBe('Verdict Hound');
  expect(rootMetadata.openGraph.images[0].url).toBe(`${SITE_URL}/og-default.png`);
  expect(rootMetadata.twitter).not.toHaveProperty('creator');
  expect(consent).toContain("'productlab-cookie-consent'");
  expect(layout).toContain("'productlab-cookie-consent'");
});

test('review metadata contract and structured data preserve team and named authors', async () => {
  const slug = 'anker_solix_c1000';
  expect(read('components/article/ScoreCard.tsx')).toContain('Verdict Hound Rating');
  if (isCategoryPublished('power-stations')) {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug }) });
    const page = await ArticlePage({ params: Promise.resolve({ slug }) });
    const review = reviewSchema(page);

    expect(metadata.title).toBe(`${getPostBySlug(slug)?.metadata.title} Review`);
    expect(metadata.openGraph?.title).toContain('Review | Verdict Hound');
    expect(metadata.openGraph?.siteName).toBe('Verdict Hound');
    expect(metadata.twitter?.title).toContain('Review | Verdict Hound');
    const teamMetadata = { ...rootMetadata, ...metadata };
    expect(teamMetadata.authors).toEqual([
      { name: 'Verdict Hound Team', url: canonicalUrl('/about') },
    ]);
    expect(teamMetadata.publisher).toBe('Verdict Hound');
    expect(teamMetadata.openGraph).toEqual(metadata.openGraph);
    expect(review.publisher).toEqual({ '@id': ORGANIZATION_ID });
    expect(review.author).toEqual({
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'Verdict Hound',
    });
    expect(review.url).toBe(`${SITE_URL}/articles/${slug}/`);
    expect(findNode(page, (node) => node.type === AuthorBio)?.props.authorName).toBe(
      'Verdict Hound Team',
    );
  } else {
    await expect(ArticlePage({ params: Promise.resolve({ slug }) })).rejects.toThrow(
      'NEXT_HTTP_ERROR_FALLBACK;404',
    );
  }

  const namedSlug = 'anso_aros_knife';
  expect(sourcePost('knives-tools', namedSlug).data.author).toBe('Anthony Sculimbrene');
  if (isCategoryPublished('knives-tools')) {
    const namedMetadata = await generateMetadata({ params: Promise.resolve({ slug: namedSlug }) });
    const namedMerged = { ...rootMetadata, ...namedMetadata };
    expect(namedMerged.authors).toEqual([
      { name: 'Anthony Sculimbrene', url: canonicalUrl('/about') },
    ]);
    expect(namedMerged.publisher).toBe('Verdict Hound');
    const named = await ArticlePage({ params: Promise.resolve({ slug: namedSlug }) });
    expect(reviewSchema(named).author).toEqual({ '@type': 'Person', name: 'Anthony Sculimbrene' });
  } else {
    await expect(ArticlePage({ params: Promise.resolve({ slug: namedSlug }) })).rejects.toThrow(
      'NEXT_HTTP_ERROR_FALLBACK;404',
    );
  }
  expect(textContent(AuthorBio({ authorBio: 'Editorial team' }))).toContain('VH');
});

test('review attribution is rebranded without changing the independent byline', () => {
  const slugs = getAllPostSlugs();
  let teamCount = 0;
  for (const slug of slugs) {
    const metadata = getPostBySlug(slug)?.metadata;
    expect(metadata, slug).toBeTruthy();
    expect(metadata?.author ?? '', slug).not.toMatch(/product[\s_-]*lab(?:r)?/i);
    expect(metadata?.authorBio ?? '', slug).not.toMatch(/product[\s_-]*lab(?:r)?/i);
    if (metadata?.author === 'Verdict Hound Team') {
      teamCount++;
    }
  }
  if (isCategoryPublished('power-stations')) expect(teamCount).toBeGreaterThan(0);
  expect(sourcePost('knives-tools', 'anso_aros_knife').data.author).toBe('Anthony Sculimbrene');
});

test('representative team biographies avoid claims about review methodology', async () => {
  for (const [category, slug] of [
    ['tvs', 'tcl_s5_2024'],
    ['portable-power-stations', 'ecoflow_delta_3'],
  ]) {
    const source = sourcePost(category, slug);
    expect(source.data.authorBio).toBe(
      'The Verdict Hound editorial team covers consumer products and buying guides.',
    );
    if (isCategoryPublished(category)) {
      const page = await ArticlePage({ params: Promise.resolve({ slug }) });
      expect(findNode(page, (node) => node.type === AuthorBio)?.props.authorBio).toBe(
        source.data.authorBio,
      );
    } else {
      expect(getPostBySlug(slug)).toBeNull();
    }
  }
});

test('review biographies stay generic while bodies keep source distinctions', async () => {
  const examples = [
    {
      slug: 'ecoflow_delta_3_1000_air',
      category: 'portable-power-stations',
      body: ['independent measurements', 'An independent tester measured 88% overall efficiency'],
    },
    {
      slug: 'pecron_e300lfp',
      category: 'portable-power-stations',
      body: ["Pecron's storefront records", 'Independent measurement put consumption at about 12W'],
    },
    {
      slug: 'bluetti_ac500',
      category: 'portable-power-stations',
      body: ['Those are planning estimates, not lab results'],
    },
    {
      slug: 'pecron_e3600lfp_bundle',
      category: 'portable-power-stations',
      body: ['official storefront pricing rather than our own testing'],
    },
    {
      slug: 'airpods_5',
      category: 'headphones',
      body: ["independent measurements weren't available at launch"],
    },
    {
      slug: 'anker_solix_s2000',
      category: 'portable-power-stations',
      body: ['not our own testing'],
    },
    {
      slug: 'samsung_s95h_oled',
      category: 'tvs',
      body: ["RTINGS' independent lab measurements, not our own testing"],
    },
  ];

  for (const { category, slug, body } of examples) {
    const source = sourcePost(category, slug);
    expect(source.data.authorBio, slug).not.toMatch(/\bthis review\b/i);
    for (const detail of body) expect(source.content, slug).toContain(detail);
    if (isCategoryPublished(category)) {
      const page = await ArticlePage({ params: Promise.resolve({ slug }) });
      expect(findNode(page, (node) => node.type === AuthorBio)?.props.authorBio).toBe(
        source.data.authorBio,
      );
    } else {
      expect(getPostBySlug(slug)).toBeNull();
    }
  }
});

test('the sitemap and static params retain published pre-rebrand routes and redirects', async () => {
  const urls = sitemap().map((entry) => entry.url);
  const urlSet = new Set(urls);
  const staticSlugs = new Set((await generateStaticParams()).map(({ slug }) => slug));
  expect(SITE_URL).toBe(
    (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  );
  expect(routeBaseline.sitemapPaths).toHaveLength(245);
  expect(urlSet.size).toBe(urls.length);
  for (const route of routeBaseline.sitemapPaths) {
    if (route.startsWith('/articles/')) {
      const slug = route.slice('/articles/'.length, -1);
      const category = sourceCategory(slug);
      expect(Boolean(category), route).toBe(!routeBaseline.removedArticleSlugs.includes(slug));
      const published = category !== undefined && isCategoryPublished(category);
      expect(urlSet.has(`${SITE_URL}${route}`), route).toBe(published);
      expect(staticSlugs.has(slug), route).toBe(published);
    } else {
      expect(urlSet.has(`${SITE_URL}${route}`), route).toBe(
        isPublishedGuidePath(route) && !routeBaseline.noindexRoutes.includes(route),
      );
    }
  }
  expect(Object.keys(routeBaseline.retiredArticleRedirects)).toHaveLength(7);
  for (const [slug, target] of Object.entries(routeBaseline.retiredArticleRedirects)) {
    const category = sourceCategory(target);
    expect(category, target).toBeTruthy();
    const published = isCategoryPublished(category!);
    expect(staticSlugs.has(slug), slug).toBe(published);
    expect(getArticleRedirect(slug), slug).toBe(target);
    expect(urlSet.has(`${SITE_URL}/articles/${target}/`), target).toBe(published);
  }
});

test('installed-app and social assets use the new identity and expected dimensions', async () => {
  const manifest = JSON.parse(read('public/site.webmanifest'));
  expect(manifest.name).toBe('Verdict Hound');
  expect(manifest.short_name).toBe('Verdict Hound');
  expect(read('public/images/brand-mark.svg')).toContain('>VH</text>');
  expect(read('public/og-default.svg')).toContain('>Verdict Hound</text>');

  for (const [file, width, height] of [
    ['public/images/logo.png', 512, 512],
    ['public/apple-touch-icon.png', 180, 180],
    ['public/og-default.png', 1200, 630],
  ] as const) {
    const image = await sharp(path.join(root, file)).metadata();
    expect([image.width, image.height], file).toEqual([width, height]);
  }

  const favicon = fs.readFileSync(path.join(root, 'app/favicon.ico'));
  expect(favicon.readUInt16LE(2)).toBe(1);
  expect(favicon.readUInt16LE(4)).toBe(4);
  for (const [index, size] of [16, 32, 48, 256].entries()) {
    const entry = 6 + index * 16;
    const length = favicon.readUInt32LE(entry + 8);
    const offset = favicon.readUInt32LE(entry + 12);
    const image = await sharp(favicon.subarray(offset, offset + length)).metadata();
    expect([image.width, image.height]).toEqual([size, size]);
  }
});
