import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { GuideJsonLd, GuideUpdatedNote } from '@/components/seo/GuideJsonLd';
import { SectionLabel } from '@/components/SectionLabel';
import { QuickPicks } from '@/components/QuickPicks';
import { RankedProductCard } from '@/components/RankedProductCard';
import { Newsletter } from '@/components/Newsletter';
import AdBanner from '@/components/ads/AdBanner';
import { ADSENSE_CONFIG } from '@/lib/adsense-config';
import { getPostBySlug } from '@/lib/Posts';
import { articleScore } from '@/lib/articleUtils';
import { getComparisonsByCategory } from '@/lib/comparisons';

const PATH = '/best/headphones';
const TITLE = 'Best Headphones & Earbuds - Expert Reviews & Buying Guide';
const DESCRIPTION =
  'The best headphones and wireless earbuds for every listener. Independent evaluations of noise-cancelling headphones and true wireless earbuds.';

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: TITLE,
  description: DESCRIPTION,
};

interface HeadphoneEntry {
  rank: number;
  name: string;
  href: string;
  image?: string;
  summary: string;
  score: number;
  price: string;
  badge?: 'best-overall' | 'best-value' | 'budget-pick';
  specs?: Record<string, string>;
}

const rawHeadphones: HeadphoneEntry[] = [
  {
    rank: 1,
    name: 'Sony WH-1000XM5',
    href: '/articles/sony_wh1000xm5',
    summary:
      'Industry-leading active noise cancellation with exceptional sound quality, 30-hour battery, and premium comfort for all-day wear.',
    score: 8.8,
    price: '$349',
    badge: 'best-overall' as const,
    specs: {
      'Driver Size': '30mm',
      ANC: 'Best-in-class',
      Battery: '30hr',
      Weight: '250g',
      Codec: 'LDAC, AAC',
    },
  },
  {
    rank: 2,
    name: 'Sony WF-1000XM5',
    href: '/articles/sony_wf1000xm5',
    summary:
      'The best true wireless earbuds with world-class ANC, hi-res LDAC support, and a dramatically smaller, lighter design.',
    score: 8.6,
    price: '$279',
    badge: 'best-value' as const,
    specs: {
      Driver: '8.4mm',
      ANC: 'Industry-leading',
      Battery: '8hr + 16hr',
      'Water Resistance': 'IPX4',
      Codec: 'LDAC, AAC',
    },
  },
  {
    rank: 3,
    name: 'Apple AirPods Pro 2',
    href: '/articles/apple_airpods_pro_2',
    summary:
      "Apple's H2 chip delivers best-in-class ANC for iOS users, Adaptive Audio, IP54 durability on the USB-C model, and seamless Apple switching.",
    score: 9.2,
    price: '$249',
    specs: {
      Chip: 'Apple H2',
      ANC: 'Adaptive Audio',
      Battery: '6hr + 24hr',
      'Water Resistance': 'IP54 (USB-C)',
      Codec: 'AAC',
    },
  },
  {
    rank: 4,
    name: 'Bose QuietComfort Ultra Headphones',
    href: '/articles/bose_qc_ultra_headphones',
    summary:
      'CustomTune personalized ANC, Immersive Audio spatial sound, and plush all-day travel comfort with 24-hour battery life.',
    score: 9.0,
    price: '$429',
    specs: {
      Driver: '35mm TriPort',
      ANC: 'CustomTune',
      Battery: '24hr (18hr Immersive)',
      Weight: '254g',
      Charging: 'USB-C',
    },
  },
  {
    rank: 5,
    name: 'Apple AirPods Max',
    href: '/articles/apple_airpods_max',
    summary:
      "Apple's over-ear flagship with computational audio, Personalized Spatial Audio, and premium aluminum build for Apple ecosystem listeners.",
    score: 8.6,
    price: '$549',
    specs: {
      Chip: 'Apple H1 x2',
      ANC: 'Adaptive EQ',
      Battery: '20hr',
      Weight: '385g',
      Build: 'Aluminum + mesh',
    },
  },
  {
    rank: 6,
    name: 'Jabra Elite 10',
    href: '/articles/jabra_elite_10',
    summary:
      'Semi-open ComfortFit earbuds with strong call pickup, Dolby Atmos head tracking, IP57 durability, and reliable Bluetooth multipoint.',
    score: 8.6,
    price: '$249',
    specs: {
      Driver: '10mm',
      ANC: 'Advanced ANC',
      Battery: '6hr + 21hr',
      'Water Resistance': 'IP57',
      Codec: 'SBC, AAC',
    },
  },
  {
    rank: 7,
    name: 'Sennheiser Momentum 4 Wireless',
    href: '/articles/sennheiser_momentum_4_wireless',
    summary:
      '60-hour best-in-class battery life with audiophile-grade 42mm drivers, aptX Adaptive codec, and customizable Smart Control EQ.',
    score: 8.9,
    price: '$279',
    specs: {
      Driver: '42mm',
      ANC: 'Adaptive',
      Battery: '60hr',
      Weight: '293g',
      Codec: 'aptX Adaptive',
    },
  },
  {
    rank: 8,
    name: 'Sony WH-1000XM4',
    href: '/articles/sony_wh1000xm4',
    summary:
      "The XM5's predecessor remains a travel favorite with a compact folding hinge, LDAC high-res wireless support, and strong discounted value.",
    score: 8.6,
    price: '$248',
    specs: {
      Driver: '40mm',
      ANC: 'Dual Sensor',
      Battery: '30hr',
      Weight: '254g',
      Codec: 'LDAC, aptX HD',
    },
  },
  {
    rank: 9,
    name: 'Samsung Galaxy Buds3 Pro',
    href: '/articles/samsung_galaxy_buds3_pro',
    summary:
      "Samsung's flagship earbuds with blade-style design, intelligent ANC, and deep Galaxy ecosystem integration for Android users.",
    score: 8.8,
    price: '$249',
    specs: {
      Driver: '10.5mm',
      ANC: 'Intelligent',
      Battery: '6hr + 15hr',
      'Water Resistance': 'IPX7',
      Codec: 'SSC Hi-Fi',
    },
  },
  {
    rank: 10,
    name: 'Google Pixel Buds Pro 2',
    href: '/articles/google_pixel_buds_pro_2',
    summary:
      'Custom Tensor A1 chip powers Gemini AI integration, Conversation Detection, and Live Translate — the most intelligent earbuds for Android users.',
    score: 8.8,
    price: '$229',
    specs: {
      Chip: 'Tensor A1',
      ANC: 'Silent Seal 2.0',
      Battery: '8hr + 22hr',
      'Water Resistance': 'IPX4',
      AI: 'Gemini',
    },
  },
  {
    rank: 11,
    name: 'Bose QuietComfort 45',
    href: '/articles/bose_quietcomfort_45',
    summary:
      'Classic Bose comfort and reliable ANC performance in a lightweight foldable design — still a strong choice at its reduced street price.',
    score: 8.7,
    price: '$279',
    specs: { Driver: '40mm', ANC: 'TriPort', Battery: '24hr', Weight: '238g', Codec: 'aptX, AAC' },
  },
  {
    rank: 12,
    name: 'Nothing Ear (2)',
    href: '/articles/nothing_ear_2',
    summary:
      'Stylish transparent design with impressive ANC, LHDC 5.0 hi-res codec, and premium performance at a mid-range price.',
    score: 8.7,
    price: '$149',
    specs: {
      Driver: '11.6mm',
      ANC: 'Adaptive',
      Battery: '6hr + 30hr',
      'Water Resistance': 'IP54',
      Codec: 'LHDC 5.0',
    },
  },
  {
    rank: 13,
    name: 'Beats Studio Pro',
    href: '/articles/beats_studio_pro',
    summary:
      '40-hour battery, USB-C lossless audio, and dual Apple Find My / Google Find My Device compatibility — the best cross-platform wireless headphone.',
    score: 8.6,
    price: '$349',
    specs: {
      Driver: '40mm',
      ANC: 'Active',
      Battery: '40hr',
      Weight: '260g',
      USB: 'Lossless via USB-C',
    },
  },
  {
    rank: 14,
    name: 'Jabra Elite 8 Active',
    href: '/articles/jabra_elite_8_active',
    summary:
      'MIL-STD-810H military-grade durability, IP68 full waterproofing, ShakeGrip secure sport fit, and 6-mic wind-resistant call quality at $149.',
    score: 8.5,
    price: '$149',
    specs: {
      Durability: 'MIL-STD-810H',
      'Water Resistance': 'IP68',
      Battery: '8hr + 32hr',
      Fit: 'ShakeGrip',
      Mics: '6-microphone',
    },
  },
  {
    rank: 15,
    name: 'Anker Soundcore Q45',
    href: '/articles/anker_soundcore_q45',
    summary:
      'Exceptional value with solid ANC, 50-hour battery, and Hi-Res Audio certification at a budget-friendly $79 price point.',
    score: 8.2,
    price: '$79',
    badge: 'budget-pick' as const,
    specs: { Driver: '40mm', ANC: 'Active', Battery: '50hr', Weight: '227g', Codec: 'LDAC, AAC' },
  },
];

const headphones: HeadphoneEntry[] = rawHeadphones.map((entry) => {
  const slug = entry.href.replace(/^\/articles\//, '');
  const post = getPostBySlug(slug);
  const liveScore = post ? articleScore(post.metadata) : null;
  return {
    ...entry,
    image: post?.metadata.productImage ?? entry.image,
    score: liveScore != null ? Number((liveScore / 10).toFixed(1)) : entry.score,
  };
});

const pickByHref = new Map(headphones.map((hp) => [hp.href, hp]));

const quickPicks = [
  {
    label: 'Best Overall',
    name: pickByHref.get('/articles/sony_wh1000xm5')?.name ?? 'Sony WH-1000XM5',
    href: '/articles/sony_wh1000xm5',
    score: pickByHref.get('/articles/sony_wh1000xm5')?.score ?? 8.8,
    price: pickByHref.get('/articles/sony_wh1000xm5')?.price ?? '$349',
    availabilityLabel: 'Check retailers',
  },
  {
    label: 'Best Earbuds',
    name: pickByHref.get('/articles/sony_wf1000xm5')?.name ?? 'Sony WF-1000XM5',
    href: '/articles/sony_wf1000xm5',
    score: pickByHref.get('/articles/sony_wf1000xm5')?.score ?? 8.6,
    price: pickByHref.get('/articles/sony_wf1000xm5')?.price ?? '$279',
    availabilityLabel: 'Check retailers',
  },
  {
    label: 'Budget Pick',
    name: pickByHref.get('/articles/anker_soundcore_q45')?.name ?? 'Anker Soundcore Q45',
    href: '/articles/anker_soundcore_q45',
    score: pickByHref.get('/articles/anker_soundcore_q45')?.score ?? 8.2,
    price: pickByHref.get('/articles/anker_soundcore_q45')?.price ?? '$79',
    availabilityLabel: 'Check retailers',
  },
];

const categoryLinks = [
  {
    href: '/best/headphones/top-5-wireless-headphones',
    label: 'Top 5 Wireless Headphones',
    count: 5,
  },
  { href: '/best/headphones/top-5-earbuds', label: 'Top 5 Earbuds', count: 5 },
  {
    href: '/best/headphones/best-noise-cancelling-headphones',
    label: 'Best Noise-Cancelling',
    count: 8,
  },
];

const guideItems = headphones.map(({ name, href }) => ({ name, href }));

export default function HeadphonesPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Best Of', href: '/best' },
          { label: 'Headphones' },
        ]}
      />
      <GuideJsonLd title={TITLE} description={DESCRIPTION} path={PATH} items={guideItems} />

      {/* Editorial Guide Masthead */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-12">
          <p className="type-label text-accent">Buying Guide · Independent Benchmarks</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-neutral-900 md:text-5xl">
            Best Headphones &amp; Earbuds
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
            Independently evaluated wireless headphones and earbuds for commuters, travelers,
            audiophiles, and everyday listeners.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-200 pt-4 text-xs text-neutral-500">
            <GuideUpdatedNote items={guideItems} className="text-xs font-medium text-neutral-600" />
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <span>ANC &amp; Sound Evaluated</span>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <span>Zero Sponsored Reviews</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[7fr_3fr]">
          {/* Main Column */}
          <main className="space-y-6">
            <QuickPicks picks={quickPicks} />

            <div>
              <SectionLabel>Top Picks</SectionLabel>
              <div className="space-y-4">
                {headphones.map((hp, i) => (
                  <div key={hp.rank}>
                    <RankedProductCard {...hp} />
                    {i === 2 && (
                      <div className="mt-4">
                        <AdBanner
                          adSlot={ADSENSE_CONFIG.adSlots.categoryBottom}
                          adFormat="auto"
                          className="rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Headphone Categories */}
            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <SectionLabel>Explore by Category</SectionLabel>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {categoryLinks.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className="flex items-center justify-between rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 transition-colors hover:border-neutral-900 hover:bg-white"
                  >
                    <span className="text-sm font-semibold text-neutral-900">{cat.label}</span>
                    <span className="text-xs font-medium text-accent">View guide →</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Head-to-Head Headphones Matchups */}
            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <SectionLabel className="mb-0 flex-1">Head-to-Head Matchups</SectionLabel>
                <Link
                  href="/compare#compare-headphones"
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  View all or compare any two →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {getComparisonsByCategory('headphones').map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex flex-col justify-between rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 transition-colors hover:border-neutral-900 hover:bg-white"
                  >
                    <span className="text-sm font-semibold text-neutral-900 group-hover:text-accent">
                      {item.title}
                    </span>
                    <span className="mt-1.5 text-xs font-medium text-accent">
                      Side-by-side verdict →
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* How We Evaluate */}
            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <SectionLabel>Methodology</SectionLabel>
              <h2 className="mb-4 font-display text-2xl font-semibold text-neutral-900">
                How We Evaluate Headphones
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {[
                  {
                    title: 'Sound Quality',
                    desc: 'Frequency response, soundstage, detail retrieval, and tonal balance across genres of music and content types.',
                  },
                  {
                    title: 'ANC Performance',
                    desc: 'Measured noise attenuation across low, mid, and high frequencies in real-world environments like planes and offices.',
                  },
                  {
                    title: 'Comfort & Build',
                    desc: 'Long-wear comfort assessment, build quality, eartip fit (earbuds), clamping force, and materials durability.',
                  },
                ].map((item) => (
                  <div key={item.title} className="border-t border-neutral-200 pt-3">
                    <h3 className="mb-1.5 text-sm font-semibold text-neutral-900">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-neutral-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-xl border border-neutral-200 bg-white p-5">
              <h3 className="mb-3 border-b border-neutral-200 pb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-500">
                Jump To
              </h3>
              <ul className="space-y-2 text-sm">
                {headphones.map((hp) => (
                  <li key={`${hp.href}-${hp.rank}`}>
                    <Link
                      href={hp.href}
                      className="flex items-center gap-2 text-neutral-700 transition-colors hover:text-accent"
                    >
                      <span className="w-5 font-mono text-[11px] text-neutral-400">#{hp.rank}</span>
                      <span className="truncate">{hp.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-5">
              <h3 className="mb-3 border-b border-neutral-200 pb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-500">
                Related Guides
              </h3>
              <ul className="space-y-2 text-sm">
                {categoryLinks.map((cat) => (
                  <li key={cat.href}>
                    <Link
                      href={cat.href}
                      className="text-neutral-700 transition-colors hover:text-accent hover:underline"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <AdBanner
              adSlot={ADSENSE_CONFIG.adSlots.sidebar}
              adFormat="rectangle"
              style={{ minHeight: 250 }}
              className="rounded-lg"
            />

            <Newsletter />
          </aside>
        </div>
      </div>
    </div>
  );
}
