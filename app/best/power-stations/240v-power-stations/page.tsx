import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { GuideJsonLd, GuideUpdatedNote } from '@/components/seo/GuideJsonLd';
import { SectionLabel } from '@/components/SectionLabel';
import { QuickPicks } from '@/components/QuickPicks';
import { RankedProductCard } from '@/components/RankedProductCard';
import { Newsletter } from '@/components/Newsletter';
import AdBanner from '@/components/ads/AdBanner';
import { ADSENSE_CONFIG } from '@/lib/adsense-config';
import { getStationsByFeature, getQuickPicks } from '@/lib/power-station-data';

const PATH = '/best/power-stations/240v-power-stations';
const TITLE = 'Best 240V Portable Power Stations';
const DESCRIPTION =
  'Compare reviewed power stations with listed 240V split-phase output and check appliance and connection requirements.';

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: TITLE,
  description: DESCRIPTION,
};

export default function TwoFortyVPowerStationsPage() {
  const stations = getStationsByFeature('240v');
  const quickPicks = getQuickPicks(stations);

  const guideItems = stations.map((s) => ({ name: s.title, href: `/articles/${s.slug}` }));

  return (
    <div className="min-h-screen bg-neutral-50">
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Best Of', href: '/best' },
        { label: 'Power Stations', href: '/best/power-stations' },
        { label: '240V Power Stations' },
      ]} />
      <GuideJsonLd title={TITLE} description={DESCRIPTION} path={PATH} items={guideItems} />

      <div className="bg-gradient-to-br from-primary to-primary-dark px-6 py-10 text-white">
        <div className="mx-auto max-w-content">
          <SectionLabel className="text-white/70">Buying Guide</SectionLabel>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Best 240V Portable Power Stations</h1>
          <p className="mt-2 max-w-2xl text-base text-white/80">
            Compare reviewed models with listed 240V split-phase output. Verify the appliance load and connection requirements before choosing a system.
          </p>
          <GuideUpdatedNote items={guideItems} />
          <div className="mt-4 flex flex-wrap gap-2">
            {['240V Output', 'Split-Phase', 'Home Backup'].map((tag) => (
              <span key={tag} className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs text-white/90">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-content px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[7fr_3fr]">
          <main className="space-y-6">
            <QuickPicks picks={quickPicks} />

            <div>
              <SectionLabel>Ranked List</SectionLabel>
              <div className="space-y-4">
                {stations.map((station, i) => (
                  <div key={station.slug}>
                    <RankedProductCard
                      rank={i + 1}
                      name={station.title}
                      href={`/articles/${station.slug}`}
                      image={station.image}
                      summary={station.subtitle}
                      score={station.score}
                      specs={station.specs}
                    />
                    {i === 2 && (
                      <div className="mt-4">
                        <AdBanner adSlot={ADSENSE_CONFIG.adSlots.categoryBottom} adFormat="auto" className="rounded-lg" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-primary-lightest to-primary-light/20 p-6">
              <SectionLabel>Buying Guide</SectionLabel>
              <h2 className="mb-4 text-lg font-bold text-neutral-900">Understanding 240V Power Stations</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    title: 'What Requires 240V?',
                    items: [
                      'Electric dryers (5,000–6,000W)',
                      'Central air conditioning (3,500–5,000W)',
                      'Level 2 EV chargers (7,200W)',
                      'Many well pumps (750–2,000W)',
                      '240V ranges and ovens (3,000–12,000W)',
                    ],
                  },
                  {
                    title: 'Split-Phase Explained',
                    items: [
                      'US 240V uses two 120V legs 180° out of phase',
                      'A single inverter outputting 240V must generate both legs',
                      'Most portable stations do 120V only — 240V is a premium feature',
                      'Verify the outlet type: NEMA 14-50 (50A) vs L14-30 (30A)',
                    ],
                  },
                ].map((section) => (
                  <div key={section.title}>
                    <h3 className="mb-2 text-sm font-semibold text-primary">{section.title}</h3>
                    <ul className="space-y-1">
                      {section.items.map((item) => (
                        <li key={item} className="text-xs text-neutral-600">• {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </main>

          <aside className="space-y-5">
            <div className="rounded-xl border border-neutral-200 bg-white p-4">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Jump To</h3>
              <ul className="space-y-2 text-sm">
                {stations.slice(0, 8).map((s, i) => (
                  <li key={s.slug}>
                    <a href={`#rank-${i + 1}`} className="text-neutral-600 hover:text-primary">
                      #{i + 1} {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-primary-lightest to-primary-light/20 p-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">240V Appliance Wattage</h3>
              <div className="space-y-1.5 text-xs text-neutral-600">
                <p><strong>Electric dryer:</strong> 5,000–6,000W</p>
                <p><strong>Central AC:</strong> 3,500–5,000W</p>
                <p><strong>Level 2 EV charger:</strong> 7,200W</p>
                <p><strong>Well pump:</strong> 750–2,000W</p>
                <p className="mt-2">Always check your appliance&apos;s nameplate rating before selecting a power station.</p>
              </div>
            </div>

            <AdBanner adSlot={ADSENSE_CONFIG.adSlots.sidebar} adFormat="rectangle" style={{ minHeight: 250 }} className="rounded-lg" />

            <Newsletter />
          </aside>
        </div>
      </div>
    </div>
  );
}
