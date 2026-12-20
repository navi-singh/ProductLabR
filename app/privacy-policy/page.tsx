import type { Metadata } from 'next';
import PrivacyPage from '../privacy/page';
import { canonicalUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Verdict Hound and third-party partners including Google AdSense and Google Analytics collect, use, and protect data, and how to manage your cookie and privacy choices.',
  alternates: { canonical: canonicalUrl('/privacy') },
  robots: { index: false, follow: true },
};

export default PrivacyPage;
