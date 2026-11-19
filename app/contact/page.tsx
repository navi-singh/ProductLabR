import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CONTACT_EMAIL } from '@/lib/contact';
import { canonicalUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Verdict Hound with corrections, product suggestions, or questions about a review.',
  alternates: { canonical: canonicalUrl('/contact') },
};

const TOPICS = [
  {
    title: 'Corrections',
    body: 'Include the review link and what is wrong. We fix errors in place and note material changes in the review.',
  },
  {
    title: 'Product suggestions',
    body: 'Tell us the exact model and what you are trying to decide between.',
  },
  {
    title: 'Brands and press',
    body: 'Spec sheets and launch details are welcome. Coverage, scores and rankings are never for sale.',
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

      <article className="mt-5">
        <h1 className="text-3xl font-bold text-neutral-900 md:text-4xl">Contact Verdict Hound</h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">
          Email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary hover:underline">
            {CONTACT_EMAIL}
          </a>
          . A person reads every message.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">What to include</h2>
          <dl className="mt-4 space-y-4">
            {TOPICS.map((topic) => (
              <div key={topic.title} className="rounded-lg border border-neutral-200 p-4">
                <dt className="text-sm font-semibold text-neutral-900">{topic.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-neutral-600">{topic.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10 text-sm leading-relaxed text-neutral-600">
          How we rate products is explained in{' '}
          <Link href="/methodology" className="text-primary hover:underline">
            How we score
          </Link>
          , and how we earn money in our{' '}
          <Link href="/disclosure" className="text-primary hover:underline">
            affiliate disclosure
          </Link>
          .
        </p>
      </article>
    </main>
  );
}
