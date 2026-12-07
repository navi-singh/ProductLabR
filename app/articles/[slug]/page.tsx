import Link from 'next/link';
import React from 'react';
import { resolvePublicImage } from '@/lib/resolve-image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPostBySlug, getAllPostSlugs, getPostsByCategory } from '../../../lib/Posts';
import { processMarkdownContent } from '../../../lib/markdown';
import {
  calculateOverallScore,
  scoreToStarRating,
  formatArticleDate,
  hasRatingData,
} from '../../../lib/articleUtils';

// Components
import ScoreCard from '../../../components/article/ScoreCard';
import { ProductSpecs } from '../../../components/article/ProductSpecs';
import { ProsCons } from '../../../components/article/ProsCons';
import {
  BestForSkipIf,
  ComparedAgainst,
  EvidenceSnapshot,
  WhatWeChecked,
} from '../../../components/article/ReviewTrustModules';
import ProductImage from '../../../components/article/ProductImage';
import { ProductSpecHeroFallback } from '../../../components/article/ProductSpecHeroFallback';
import { ScoreBadge } from '../../../components/ScoreBadge';
import RetailerLinks from '../../../components/article/PriceButton';
import ArticleContent from '../../../components/article/ArticleContent';
import { AuthorBio } from '../../../components/article/AuthorBio';
import { RelatedArticles } from '../../../components/article/RelatedArticles';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { TableOfContents } from '../../../components/TableOfContents';
import { Newsletter } from '../../../components/Newsletter';
import { StickyBuyBar } from '../../../components/StickyBuyBar';
import { AffiliateDisclosure } from '../../../components/AffiliateDisclosure';
import { getCategoryByContentDir } from '../../../lib/taxonomy';
import AdBanner from '../../../components/ads/AdBanner';
import { ADSENSE_CONFIG } from '../../../lib/adsense-config';
import { canonicalUrl } from '../../../lib/site-url';
import { absoluteUrl, reviewJsonLd } from '../../../lib/structured-data';
import { getArticleRedirect, getArticleRedirectSlugs } from '../../../lib/redirects';
import { emptyRouteSlug } from '../../../data/static-export.json';

export const revalidate = 86400;
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === emptyRouteSlug) notFound();
  const redirectSlug = getArticleRedirect(slug);

  if (redirectSlug) {
    if (!getPostBySlug(redirectSlug)) notFound();
    return {
      title: 'Review moved',
      robots: { index: false, follow: false },
      alternates: { canonical: `/articles/${redirectSlug}` },
    };
  }

  const post = getPostBySlug(slug);

  if (!post) {
    return { title: 'Article Not Found' };
  }

  const { metadata } = post;
  const description = metadata.subtitle || `Expert review of the ${metadata.title} by Verdict Hound.`;
  const title = metadata.seoTitle
    ? metadata.seoTitle
    : /\breview\b/i.test(metadata.title)
    ? metadata.title
    : metadata.title.includes(':')
      ? metadata.title.replace(':', ' Review:')
      : `${metadata.title} Review`;
  const imageUrl =
    resolvePublicImage(metadata.productImage || metadata.heroImage || metadata.image) ??
    '/og-default.png';
  const ogImage = { url: absoluteUrl(imageUrl), alt: metadata.imageAlt || metadata.title };

  return {
    // The " | Verdict Hound" suffix only fits when the product title is short; SERPs cut at ~60 chars.
    title: title.length > 44 ? { absolute: title } : title,
    description,
    authors: [{ name: metadata.author ?? 'Verdict Hound Team', url: canonicalUrl('/about') }],
    alternates: { canonical: `/articles/${slug}` },
    openGraph: {
      title: `${title} | Verdict Hound`,
      description,
      type: 'article',
      siteName: 'Verdict Hound',
      url: canonicalUrl(`/articles/${slug}`),
      publishedTime: metadata.date,
      modifiedTime: metadata.lastReviewed ?? metadata.date,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Verdict Hound`,
      description,
      images: [ogImage.url],
    },
  };
}

export async function generateStaticParams() {
  const redirects = getArticleRedirectSlugs().filter((slug) => {
    const target = getArticleRedirect(slug);
    return target !== undefined && getPostBySlug(target) !== null;
  });
  const slugs = Array.from(new Set([...getAllPostSlugs(), ...redirects]));
  // Next static exports require at least one param for each dynamic route.
  return (slugs.length ? slugs : [emptyRouteSlug]).map((slug: string) => ({
    slug: slug,
  }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === emptyRouteSlug) notFound();
  const redirectSlug = getArticleRedirect(slug);

  if (redirectSlug) {
    if (!getPostBySlug(redirectSlug)) notFound();
    const targetPath = `/articles/${redirectSlug}/`;

    return (
      <main className="mx-auto max-w-2xl px-6 py-16 text-center">
        {/* Relative so the refresh survives the GitHub Pages basePath. */}
        <meta httpEquiv="refresh" content={`0; url=../${redirectSlug}/`} />
        <h1 className="font-display text-3xl font-semibold text-neutral-900">Review moved</h1>
        <p className="mt-4 text-neutral-600">
          This duplicate review has been consolidated into the canonical article.
        </p>
        <Link className="mt-6 inline-block text-primary underline" href={targetPath}>
          Continue to the updated review
        </Link>
      </main>
    );
  }

  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { metadata, content } = post;
  const formattedDate = formatArticleDate(metadata.date);
  const displayDate = metadata.lastReviewed
    ? `Updated ${formatArticleDate(metadata.lastReviewed)}`
    : formattedDate;
  const calculatedOverallScore = calculateOverallScore(metadata.ratingBreakdown);
  const starRating = scoreToStarRating(calculatedOverallScore);
  const showRating = hasRatingData(metadata);
  const heroQuickSpecs = metadata.specs ? Object.entries(metadata.specs).slice(0, 4) : [];

  const processedContent = processMarkdownContent(content);

  const category = metadata.category ? getCategoryByContentDir(metadata.category) : undefined;
  const categoryPosts = metadata.category ? getPostsByCategory(metadata.category) : [];

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    ...(category ? [{ label: category.shortName, href: `/best/${category.slug}` }] : []),
    { label: metadata.title },
  ];

  // The sticky bar needs a single primary destination; retailerLinks is an
  // ordered map, so the first entry is the preferred retailer.
  const primaryRetailer = metadata.retailerLinks
    ? Object.entries(metadata.retailerLinks)[0]
    : undefined;

  const jsonLd = reviewJsonLd(metadata, {
    url: canonicalUrl(`/articles/${slug}`),
    ratingValue: showRating ? starRating : undefined,
    image: resolvePublicImage(metadata.productImage || metadata.heroImage || metadata.image),
  });

  return (
    <main className="w-full py-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Editorial Authority Split Hero — keeps title, verdict score, key specs, and photo above the fold */}
      <header className="mb-6 mt-4 border-b border-neutral-200 pb-7">
        <div
          className={`grid grid-cols-1 items-center gap-6 ${
            metadata.productImage ? 'lg:grid-cols-12 lg:gap-8' : ''
          }`}
        >
          <div className={metadata.productImage ? 'lg:col-span-7' : 'max-w-4xl'}>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
                <span className="text-accent">Product Review</span>
                {category && (
                  <>
                    <span className="text-neutral-300" aria-hidden="true">
                      ·
                    </span>
                    <Link
                      href={`/best/${category.slug}`}
                      className="text-neutral-500 transition-colors hover:text-neutral-900"
                    >
                      {category.name}
                    </Link>
                  </>
                )}
              </div>
              <span className="text-xs font-medium text-neutral-500">{displayDate}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.65rem]">
              {metadata.title}
            </h1>

            {metadata.subtitle && (
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-500 sm:text-lg">
                {metadata.subtitle}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {showRating && (
                <ScoreBadge score={calculatedOverallScore / 10} size="md" showLabel />
              )}
              {primaryRetailer && (
                <a
                  href="#where-to-buy"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
                >
                  Check price →
                </a>
              )}
              {metadata.keyStrength && (
                <span className="text-xs font-medium text-neutral-500">{metadata.keyStrength}</span>
              )}
            </div>

            {metadata.productImage && heroQuickSpecs.length > 0 && (
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-neutral-200 pt-4 sm:grid-cols-4">
                {heroQuickSpecs.map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <dt className="truncate text-[10px] font-bold uppercase tracking-[0.08em] text-neutral-500">
                      {label}
                    </dt>
                    <dd className="mt-0.5 line-clamp-2 text-xs font-semibold text-neutral-900">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {metadata.productImage && (
            <div className="lg:col-span-5">
              <ProductImage
                src={metadata.productImage}
                alt={metadata.imageAlt || metadata.title}
              />
            </div>
          )}
        </div>
      </header>

      {/* Key Specs Hero Overview for the 3 reviews without a local photo */}
      {!metadata.productImage && (
        <ProductSpecHeroFallback
          metadata={metadata}
          categoryName={category?.name}
          calculatedOverallScore={showRating ? calculatedOverallScore : undefined}
        />
      )}

      {/* TOP AD - High visibility */}
      <AdBanner
        adSlot={ADSENSE_CONFIG.adSlots.articleTop}
        adFormat="rectangle"
        className="mb-5 text-center"
      />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Main Content Area */}
        <div className="lg:col-span-3">
          {/* Flattened Verdict, Retailer Links & Technical Specs (no outer nested card) */}
          <div className="mb-6 space-y-5">
            {metadata.ratingBreakdown && (
              <ScoreCard
                calculatedOverallScore={calculatedOverallScore}
                metrics={metadata.ratingBreakdown.metrics}
              />
            )}

            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1fr_1.9fr]">
              {metadata.retailerLinks && (
                <RetailerLinks
                  retailerLinks={metadata.retailerLinks}
                  productName={metadata.title}
                />
              )}
              <ProductSpecs specs={metadata.specs} />
            </div>
          </div>

          {/* Pros & Cons */}
          <ProsCons pros={metadata.pros} cons={metadata.cons} />

          <div className="mb-5 space-y-4">
            <BestForSkipIf metadata={metadata} />
            <WhatWeChecked metadata={metadata} />
            <ComparedAgainst current={metadata} candidates={categoryPosts} />
            <EvidenceSnapshot metadata={metadata} />
          </div>

          {/* MID-ARTICLE AD - Best performing */}
          <AdBanner
            adSlot={ADSENSE_CONFIG.adSlots.articleMid}
            adFormat="rectangle"
            className="my-6 text-center"
          />

          {/* Main Review Content */}
          <ArticleContent
            content={processedContent}
            publishDate={formattedDate}
            author={metadata.author}
          />

          {/* BOTTOM AD - Good for engagement */}
          <AdBanner
            adSlot={ADSENSE_CONFIG.adSlots.articleBottom}
            adFormat="rectangle"
            className="mt-6 text-center"
          />

          {/* Author Bio */}
          {metadata.authorBio && (
            <AuthorBio authorBio={metadata.authorBio} authorName={metadata.author} />
          )}

          {/* Terminal CTA: a reader who finishes the review should land on the
              buying guide for the category, not on a dead end. */}
          {category && (
            <a
              href={`/best/${category.slug}`}
              className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-primary/20 bg-primary/5 p-4 transition-colors hover:bg-primary/10"
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-primary">
                  Keep comparing
                </span>
                <span className="mt-1 block text-sm font-medium text-neutral-800">
                  See how this ranks in our {category.name.toLowerCase()} guide
                </span>
              </span>
              <span aria-hidden="true" className="text-xl text-primary">
                →
              </span>
            </a>
          )}

          <div className="mt-6">
            <AffiliateDisclosure variant="box" />
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 space-y-6">
            {/* On-page navigation comes first: these reviews are long, and a
                reader who cannot see the structure will scan and leave. */}
            <TableOfContents contentHtml={processedContent} />

            {/* Related Articles */}
            <RelatedArticles
              currentArticleSlug={slug}
              category={metadata.category}
              title={metadata.title}
              limit={5}
            />

            <Newsletter />

            {/* SIDEBAR AD */}
            <AdBanner
              adSlot={ADSENSE_CONFIG.adSlots.sidebar}
              adFormat="vertical"
              className="mb-4"
            />
          </div>
        </div>
      </div>

      {primaryRetailer && (
        <StickyBuyBar
          productName={metadata.title}
          primaryRetailerName={primaryRetailer[0]}
          primaryRetailerUrl={primaryRetailer[1]}
        />
      )}
    </main>
  );
}
