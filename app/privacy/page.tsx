import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { CONTACT_EMAIL } from '@/lib/contact';
import { canonicalUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Verdict Hound and third-party partners including Google AdSense and Google Analytics collect, use, and protect data, and how to manage your cookie and privacy choices.',
  alternates: { canonical: canonicalUrl('/privacy') },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Privacy policy' }]} />

      <article className="mt-5">
        <h1 className="text-3xl font-bold text-neutral-900 md:text-4xl">Privacy policy</h1>
        <p className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
          Last updated: December 20, 2026
        </p>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">
          Verdict Hound (<span className="font-medium text-neutral-800">verdicthound.com</span>) is
          an independent product review website served as static pages. We do not require user
          accounts. This Privacy Policy explains what information we and our third-party service
          providers collect when you visit the site, how cookies and advertising technologies work,
          and how you can exercise your privacy rights.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">
            Google AdSense and third-party advertising
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            We use Google AdSense to display advertisements on Verdict Hound. Third-party vendors,
            including Google, may place and read cookies on your browser, or use web beacons and IP
            addresses to collect information as a result of ad serving on this website.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            Google&apos;s use of advertising cookies enables Google and its partners to serve ads to
            you based on your visit to Verdict Hound and/or other websites on the internet. These
            cookies allow ad networks to measure ad effectiveness, cap how often you see the same
            ad, and (where permitted) show personalised ads matched to your interests.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            Learn how Google collects and processes data on partner websites by visiting{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              rel="noopener noreferrer"
              target="_blank"
              className="text-primary hover:underline"
            >
              How Google uses information from sites or apps that use our services
            </a>{' '}
            and{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              rel="noopener noreferrer"
              target="_blank"
              className="text-primary hover:underline"
            >
              Google Advertising Privacy &amp; Terms
            </a>
            .
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            You may opt out of personalised advertising at any time by visiting{' '}
            <a
              href="https://www.google.com/settings/ads"
              rel="noopener noreferrer nofollow"
              target="_blank"
              className="text-primary hover:underline"
            >
              Google Ads Settings
            </a>
            . You can also opt out of third-party vendors&apos; use of cookies for personalised
            advertising at{' '}
            <a
              href="https://www.aboutads.info/choices/"
              rel="noopener noreferrer nofollow"
              target="_blank"
              className="text-primary hover:underline"
            >
              www.aboutads.info/choices
            </a>{' '}
            (US) or{' '}
            <a
              href="https://www.youronlinechoices.eu/"
              rel="noopener noreferrer nofollow"
              target="_blank"
              className="text-primary hover:underline"
            >
              www.youronlinechoices.eu
            </a>{' '}
            (EEA and UK). If you reject cookies in our consent controls, we do not load the AdSense
            script.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">Cookie consent and regional choices</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Visitors in the European Economic Area (EEA), the United Kingdom, and Switzerland are
            presented with a Google-certified Consent Management Platform (CMP) message in
            accordance with the IAB Transparency and Consent Framework (TCF). In those regions,
            Google Analytics and advertising cookies remain denied until you grant consent, and you
            can review vendors or withdraw consent at any time via{' '}
            <strong className="font-semibold text-neutral-800">Cookie settings</strong> in the
            website footer.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            Outside those regions, analytics and advertising cookies load by default to measure
            readership and fund the site, and you can opt out at any time using the cookie banner or{' '}
            <strong className="font-semibold text-neutral-800">Cookie settings</strong> in the
            footer. Your choice is saved in local browser storage so we respect it on future visits.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">Analytics and server logs</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Our hosting and content delivery providers (GitHub Pages and Cloudflare) automatically
            process standard HTTP request data—such as IP address, browser user agent, referring
            URL, and timestamp—to deliver pages securely and protect against abuse.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            We use Google Analytics to understand which reviews people read and how they found them.
            Google Analytics sets first-party cookies to distinguish returning browsers and reports
            aggregated traffic metrics including page views, referring sites, approximate geographic
            region, and device category. If you reject cookies, analytics storage is denied.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            You can also prevent Google Analytics collection across all websites with the{' '}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              rel="noopener noreferrer nofollow"
              target="_blank"
              className="text-primary hover:underline"
            >
              Google Analytics opt-out browser add-on
            </a>
            . Blocking analytics or advertising cookies never restricts access to our reviews.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">Affiliate links</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Outbound links to retailers on Verdict Hound are often affiliate links, including links
            participating in the Amazon Services LLC Associates Program and Impact partner programs.
            When you click a retailer link, that retailer may set its own cookie under its privacy
            policy to attribute a qualifying purchase. We receive aggregated commission reports and
            never receive your name, shipping address, or payment details. Read our{' '}
            <Link href="/disclosure" className="text-primary hover:underline">
              affiliate disclosure
            </Link>{' '}
            for full details.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">Newsletter</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            If a newsletter sign-up form is active and you choose to submit your email address, that
            address is transmitted to our email delivery provider solely to send updates you
            requested and manage your subscription. Every email includes an unsubscribe link, and we
            never sell subscriber email addresses.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">
            Your privacy rights (GDPR, UK GDPR, and US state privacy laws)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Depending on where you live, you may have the right to request access to, correction of,
            or deletion of personal information we hold about you; to object to or restrict certain
            processing; and to withdraw cookie consent at any time without affecting prior lawful
            processing.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            <strong className="font-semibold text-neutral-800">
              California and US state residents (CCPA / CPRA):
            </strong>{' '}
            We do not sell personal information for money. Allowing third-party advertising partners
            such as Google AdSense to collect cookie and device identifiers for personalised ads may
            be considered &ldquo;sharing&rdquo; for cross-context behavioral advertising under
            California and similar state laws. You can opt out at any time by clicking{' '}
            <strong className="font-semibold text-neutral-800">Reject</strong> in our cookie banner
            or reopening <strong className="font-semibold text-neutral-800">Cookie settings</strong>{' '}
            in the footer.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">Children&apos;s privacy</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Verdict Hound is written for a general adult audience and is not directed to children
            under 13 (or under 16 in the EEA and UK). We do not knowingly collect personal
            information from children.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900">Changes and contact</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            When we make material updates to this policy, we update the date at the top of this
            page. For privacy questions, data requests, or concerns, email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-primary hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            or visit our{' '}
            <Link href="/contact" className="text-primary hover:underline">
              contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
