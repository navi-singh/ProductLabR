import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { OptimizedImage } from '@/components/OptimizedImage';
import { SectionLabel } from '@/components/SectionLabel';
import { GuideUpdatedNote } from '@/components/seo/GuideJsonLd';
import { getPostBySlug } from '@/lib/Posts';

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
    return { ...product, image: post.metadata.productImage || post.metadata.image };
  });
  const showImages = products.every((product) => product.image);

  return (
    <div className="min-h-screen bg-neutral-50">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: article.categoryName, href: article.categoryHref },
          { label: 'Comparisons', href: '/compare' },
          { label: article.title },
        ]}
      />
      <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
        <main className="mx-auto max-w-4xl space-y-8">
          <header>
            <SectionLabel>Head to head</SectionLabel>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-900 md:text-4xl">
              {article.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-600">
              {article.description}
            </p>
            <GuideUpdatedNote
              items={[article.left, article.right].map((p) => ({ name: p.name, href: `/articles/${p.slug}` }))}
              className="mt-3 text-xs text-neutral-500"
            />
          </header>

          <section
            aria-labelledby="quick-verdict"
            className="rounded-xl border border-primary/20 bg-primary-lightest/40 p-5 sm:p-6"
          >
            <h2
              id="quick-verdict"
              className="text-sm font-bold uppercase tracking-wide text-primary"
            >
              The short answer
            </h2>
            <p className="mt-2 leading-relaxed text-neutral-800">{article.verdict}</p>
          </section>

          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {products.map((product) => (
              <article
                key={product.slug}
                className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5"
              >
                {showImages && product.image && (
                  <OptimizedImage
                    src={product.image}
                    alt={product.name}
                    fill
                    wrapperClassName="aspect-[4/3] w-full"
                    sizes="(max-width: 640px) 50vw, 400px"
                    className="object-contain"
                  />
                )}
                <h2 className="mt-3 text-base font-bold text-neutral-900">{product.name}</h2>
                <Link
                  href={`/articles/${product.slug}`}
                  className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  Read the full review →
                </Link>
              </article>
            ))}
          </div>

          <section aria-labelledby="specifications">
            <h2 id="specifications" className="text-2xl font-bold text-neutral-900">
              Side-by-side comparison
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Specifications and reported measurements do not guarantee real-world performance.
            </p>
            <div
              role="region"
              aria-label="Side-by-side comparison"
              tabIndex={0}
              className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-neutral-100 text-neutral-900">
                  <tr>
                    <th scope="col" className="px-4 py-3">
                      Feature
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {article.left.name}
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {article.right.name}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {article.specs.map((row) => (
                    <tr key={row.label} className="border-t border-neutral-200">
                      <th scope="row" className="px-4 py-3 font-semibold text-neutral-800">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-neutral-700">{row.left}</td>
                      <td className="px-4 py-3 text-neutral-700">{row.right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-neutral-900">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-relaxed text-neutral-700">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <section aria-labelledby="comparison-faq">
            <h2 id="comparison-faq" className="text-2xl font-bold text-neutral-900">
              Frequently asked questions
            </h2>
            <div className="mt-4 space-y-5">
              {article.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-bold text-neutral-900">{faq.question}</h3>
                  <p className="mt-1 leading-relaxed text-neutral-700">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="comparison-sources"
            className="border-t border-neutral-200 pt-5"
          >
            <h2 id="comparison-sources" className="text-sm font-bold text-neutral-900">
              Sources
            </h2>
            <ul className="mt-2 space-y-1 text-sm">
              {article.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <Link
            href="/compare"
            className="inline-block text-sm font-semibold text-primary hover:underline"
          >
            ← All comparisons
          </Link>
        </main>
      </div>
    </div>
  );
}
