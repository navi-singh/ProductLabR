import Link from 'next/link';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { Breadcrumb } from '@/components/Breadcrumb';
import { OptimizedImage } from '@/components/OptimizedImage';
import { ScoreBadge } from '@/components/ScoreBadge';
import { SectionLabel } from '@/components/SectionLabel';
import { GuideUpdatedNote } from '@/components/seo/GuideJsonLd';
import { getPostBySlug } from '@/lib/Posts';
import { articleScore } from '@/lib/articleUtils';
import { getComparisonsForProduct } from '@/lib/comparisons';
import { faqPageJsonLd } from '@/lib/head-to-head';

export interface ComparisonArticleData {
  title: string;
  description: string;
  categoryName: string;
  categoryHref: string;
  left: { name: string; slug: string };
  right: { name: string; slug: string };
  verdict: string;
  specs: { label: string; left: string; right: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
}

export function ComparisonArticle({ article }: { article: ComparisonArticleData }) {
  const products = [article.left, article.right].map((product) => {
    const post = getPostBySlug(product.slug);
    if (!post) throw new Error(`Comparison review not found: ${product.slug}`);
    const rawScore = articleScore(post.metadata);
    return {
      ...product,
      image: post.metadata.productImage || post.metadata.image,
      score10: rawScore != null ? Number((rawScore / 10).toFixed(1)) : null,
      mainTradeoff: post.metadata.mainTradeoff ?? post.metadata.cons?.[0],
    };
  });
  const showImages = products.every((product) => product.image);
  const faqSchema = faqPageJsonLd(article.faqs);

  // Discover related comparisons involving either product (excluding this exact pair)
  const seen = new Set<string>();
  const related = [
    ...getComparisonsForProduct(article.left.slug),
    ...getComparisonsForProduct(article.right.slug),
  ]
    .filter((c) => {
      const isSelf =
        (c.leftSlug === article.left.slug && c.rightSlug === article.right.slug) ||
        (c.leftSlug === article.right.slug && c.rightSlug === article.left.slug);
      if (isSelf || seen.has(c.href)) return false;
      seen.add(c.href);
      return true;
    })
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-neutral-50">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: article.categoryName, href: article.categoryHref },
          { label: 'Comparisons', href: '/compare' },
          { label: article.title },
        ]}
      />

      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-content px-4 py-9 sm:px-6 lg:py-11">
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
              <span className="text-accent">Head-to-Head Comparison</span>
              <span className="text-neutral-300" aria-hidden="true">
                ·
              </span>
              <Link
                href={article.categoryHref}
                className="text-neutral-500 transition-colors hover:text-neutral-900"
              >
                {article.categoryName}
              </Link>
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.75rem]">
              {article.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg">
              {article.description}
            </p>
            <div className="mt-5 border-t border-neutral-200 pt-4">
              <GuideUpdatedNote
                items={[article.left, article.right].map((p) => ({
                  name: p.name,
                  href: `/articles/${p.slug}`,
                }))}
                className="text-xs font-medium text-neutral-600"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
        <main className="mx-auto max-w-4xl space-y-8">
          <section
            aria-labelledby="quick-verdict"
            className="rounded-xl border border-neutral-200 border-t-2 border-t-success bg-white p-5 sm:p-6"
          >
            <h2 id="quick-verdict" className="type-label text-success">
              The short answer
            </h2>
            <p className="mt-2.5 leading-relaxed text-neutral-800">{article.verdict}</p>
          </section>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {products.map((product) => (
              <article
                key={product.slug}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5"
              >
                <div>
                  {showImages && product.image && (
                    <Link
                      href={`/articles/${product.slug}`}
                      className="block rounded-lg border border-neutral-100 bg-white p-3"
                    >
                      <OptimizedImage
                        src={product.image}
                        alt={product.name}
                        fill
                        priority
                        wrapperClassName="aspect-[4/3] w-full bg-white"
                        sizes="(max-width: 640px) 90vw, 400px"
                        className="object-contain p-2"
                      />
                    </Link>
                  )}
                  <div className="mt-3.5 flex items-start justify-between gap-3">
                    <h2 className="font-display text-xl font-semibold text-neutral-900">
                      <Link
                        href={`/articles/${product.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    {product.score10 != null && <ScoreBadge score={product.score10} showLabel />}
                  </div>
                  {product.mainTradeoff && (
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      <strong className="font-semibold text-neutral-800">Key trade-off:</strong>{' '}
                      {product.mainTradeoff}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3">
                  <Link
                    href={`/articles/${product.slug}`}
                    className="text-xs font-semibold text-neutral-900 hover:text-accent hover:underline"
                  >
                    Read the full review →
                  </Link>
                  <Link
                    href={`/articles/${product.slug}#where-to-buy`}
                    className="inline-flex h-9 items-center rounded-lg bg-accent px-3.5 text-xs font-semibold text-white transition-colors hover:bg-accent/90"
                  >
                    Check price →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <section aria-labelledby="specifications">
            <SectionLabel>Specifications</SectionLabel>
            <h2 id="specifications" className="font-display text-2xl font-semibold text-neutral-900">
              Side-by-side comparison
            </h2>
            <p className="mt-1.5 text-xs text-neutral-500">
              Specifications and reported measurements do not guarantee real-world performance.
            </p>
            <div
              role="region"
              aria-label="Side-by-side comparison"
              tabIndex={0}
              className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-neutral-200 bg-neutral-100/80 text-xs font-bold uppercase tracking-[0.06em] text-neutral-700">
                  <tr>
                    <th scope="col" className="px-4 py-3.5">
                      Feature
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      {article.left.name}
                    </th>
                    <th scope="col" className="px-4 py-3.5">
                      {article.right.name}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {article.specs.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="px-4 py-3 text-xs font-semibold text-neutral-800">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-xs leading-relaxed text-neutral-700">
                        {row.left}
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-neutral-700">
                        {row.right}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="space-y-6">
            {article.sections.map((section) => (
              <section
                key={section.heading}
                className="rounded-xl border border-neutral-200 bg-white p-6"
              >
                <h2 className="font-display text-2xl font-semibold text-neutral-900">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-[15px] leading-relaxed text-neutral-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <section
            aria-labelledby="comparison-faq"
            className="rounded-xl border border-neutral-200 bg-white p-6"
          >
            <p className="type-label text-accent">Common Questions</p>
            <h2 id="comparison-faq" className="mt-1 font-display text-2xl font-semibold text-neutral-900">
              Frequently asked questions
            </h2>
            <div className="mt-4 divide-y divide-neutral-200">
              {article.faqs.map((faq) => (
                <div key={faq.question} className="py-4 first:pt-1 last:pb-0">
                  <h3 className="text-sm font-semibold text-neutral-900">{faq.question}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {related.length > 0 && (
            <section aria-labelledby="related-comparisons">
              <SectionLabel>More Matchups</SectionLabel>
              <h2
                id="related-comparisons"
                className="mb-4 font-display text-2xl font-semibold text-neutral-900"
              >
                Related Comparisons
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-900"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-accent">
                        Head to Head · {item.categoryName}
                      </span>
                      <h3 className="mt-1 text-sm font-semibold leading-snug text-neutral-900 group-hover:text-accent">
                        {item.title}
                      </h3>
                      {item.summary && (
                        <p className="mt-1 line-clamp-2 text-xs text-neutral-500">{item.summary}</p>
                      )}
                    </div>
                    <span className="mt-3 text-xs font-semibold text-neutral-700 group-hover:text-accent">
                      Compare side by side →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section
            aria-labelledby="comparison-sources"
            className="border-t border-neutral-200 pt-5"
          >
            <h2
              id="comparison-sources"
              className="text-xs font-bold uppercase tracking-[0.08em] text-neutral-500"
            >
              Sources
            </h2>
            <ul className="mt-2 space-y-1 text-xs">
              {article.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-700 underline hover:text-accent"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <AffiliateDisclosure variant="box" />

          <Link
            href="/compare"
            className="inline-block text-sm font-semibold text-neutral-900 hover:text-accent"
          >
            ← All comparisons
          </Link>
        </main>
      </div>
    </div>
  );
}
