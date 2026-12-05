import type { Metadata } from 'next';
import { SITE_URL } from './site-url';

export const rootMetadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Verdict Hound - Expert Reviews You Can Trust',
    template: '%s | Verdict Hound',
  },
  description:
    'Expert reviews of power stations, cameras, and tech gear. Evidence-based scoring and honest comparisons to help you make informed buying decisions.',
  keywords:
    'product reviews, power stations, cameras, tech reviews, buying guides, product comparisons',
  authors: [{ name: 'Verdict Hound Team' }],
  creator: 'Verdict Hound',
  publisher: 'Verdict Hound',
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Verdict Hound',
    images: [
      {
        url: `${SITE_URL}/og-default.png`,
        width: 1200,
        height: 630,
        alt: 'Verdict Hound - Independent reviews, clearer decisions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [`${SITE_URL}/og-default.png`],
  },
} satisfies Metadata;
