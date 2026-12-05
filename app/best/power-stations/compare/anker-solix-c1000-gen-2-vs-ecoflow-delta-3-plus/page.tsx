import type { Metadata } from 'next';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { ComparisonArticle, type ComparisonArticleData } from '@/components/ComparisonArticle';

const article: ComparisonArticleData = {
  title: 'Anker SOLIX C1000 Gen 2 vs EcoFlow DELTA 3 Plus',
  description:
    'Compare two 1kWh power stations on output, expansion, charging, portability, and outage backup.',
  categoryName: 'Power Stations',
  categoryHref: '/best/power-stations',
  left: { name: 'Anker SOLIX C1000 Gen 2', slug: 'anker_solix_c1000_gen2' },
  right: { name: 'EcoFlow DELTA 3 Plus', slug: 'ecoflow_delta_3_plus' },
  verdict:
    'Choose the C1000 Gen 2 for a lighter, fixed-capacity station with more rated continuous AC output. Choose the DELTA 3 Plus if expandable capacity and a higher solar-input ceiling matter more than carrying weight.',
  specs: [
    { label: 'Battery capacity', left: '1,024Wh', right: '1,024Wh' },
    { label: 'Continuous AC output', left: '2,000W', right: '1,800W' },
    { label: 'Maximum solar input', left: '600W', right: '1,000W across two inputs' },
    {
      label: 'Reported idle draw',
      left: 'About 13.8W, inverter on with no load',
      right: 'No comparable independent result available',
    },
    {
      label: 'Fast AC charging claim',
      left: '49 minutes to full with UltraFast enabled',
      right: '56 minutes to full',
    },
    {
      label: 'Expansion',
      left: 'Not supported',
      right: 'Up to 5kWh with compatible extra battery',
    },
    { label: 'UPS switchover', left: 'Under 10ms claimed', right: 'Under 10ms claimed' },
    { label: 'Weight', left: '24.9 lb', right: 'About 27.6 lb' },
    { label: 'Battery chemistry', left: 'LiFePO4', right: 'LiFePO4' },
  ],
  sections: [
    {
      heading: 'Equal capacity, different room to grow',
      paragraphs: [
        'Both stations start at 1,024Wh, a useful size for electronics and intermittent appliance use, but not a promise of an entire day of backup. The C1000 Gen 2 does not support an expansion battery; buy it knowing its built-in capacity is the ceiling.',
        'The DELTA 3 Plus can use compatible EcoFlow extra batteries, with a stated maximum of 5kWh depending on the battery and connection. Expansion adds cost, bulk and complexity, so check the specific battery and cable requirements before building around it.',
      ],
    },
    {
      heading: 'Output is not the same as runtime',
      paragraphs: [
        'Anker rates its inverter for 2,000W continuous, compared with EcoFlow’s 1,800W. That gives the Anker more nameplate headroom for a demanding appliance or several devices at once; check startup surges and the combined load rather than assuming any appliance will work.',
        'A higher inverter rating does not add stored energy. At high loads a 1kWh battery can drain quickly, and actual runtime is reduced by conversion losses and the station’s own consumption. EcoFlow’s X-Boost mode is a compatibility feature, not a replacement for the normal continuous rating.',
        'An independent measurement put the Anker at about 13.8W with the inverter on and no load. We do not have a comparable figure for the EcoFlow, so that number alone cannot establish which wastes less energy while waiting for an appliance to cycle.',
      ],
    },
    {
      heading: 'Recharge at home or from solar',
      paragraphs: [
        'Anker claims a full AC recharge in 49 minutes with UltraFast charging enabled in its app; EcoFlow claims 56 minutes for the DELTA 3 Plus. These are manufacturer figures under particular conditions, not guaranteed times in every room or charging mode.',
        'EcoFlow lists up to 1,000W solar input across two 500W inputs, versus 600W for Anker. The EcoFlow ceiling is attractive for a larger compatible array, but clouds, panel angle and electrical limits still govern real charging. Verify panel voltage, current and connectors before wiring.',
      ],
    },
    {
      heading: 'Moving the station and using its outlets',
      paragraphs: [
        'Anker lists the C1000 Gen 2 at 24.9 pounds; EcoFlow lists the DELTA 3 Plus at approximately 27.6 pounds. The difference is modest but relevant if you routinely carry the unit between a car and a campsite. An extra battery makes the EcoFlow setup heavier still.',
        'Look at the actual plugs you need as well as total power: USB-C can be convenient for a laptop, while AC may be necessary for a particular charger or appliance. Check per-port limits and any shared-output restrictions in the current manuals.',
      ],
    },
    {
      heading: 'UPS claims need a real-world check',
      paragraphs: [
        'Both companies advertise a switchover under 10 milliseconds. That is useful for planning backup for compatible electronics, but it does not guarantee every computer, power supply or medical device will ride through an interruption.',
        'Test the exact setup safely before relying on it, save work frequently and use a dedicated UPS or other backup where the equipment maker requires one. For medical equipment, follow its manufacturer’s guidance and keep an independent contingency plan.',
      ],
    },
    {
      heading: 'The practical choice',
      paragraphs: [
        'The Anker is the better fit if one portable box and 1kWh are enough and you value the extra continuous-output headroom. The EcoFlow is the more flexible purchase if your likely needs include another battery or substantial solar charging. Compare the complete system, including any panels, batteries and cables, rather than only the base units.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can the C1000 Gen 2 use an expansion battery?',
      answer:
        'No. Anker says the Gen 2 is not expandable; do not assume compatibility from the older C1000 model.',
    },
    {
      question: 'Does the DELTA 3 Plus have a 2,400W continuous inverter?',
      answer:
        'No. EcoFlow rates the North American DELTA 3 Plus at 1,800W continuous. X-Boost is a separate feature for compatible loads.',
    },
    {
      question: 'Will both stations keep a computer running through an outage?',
      answer:
        'Their manufacturers claim under 10ms UPS switchover, but compatibility depends on the connected equipment. Verify your exact setup and maintain a backup plan.',
    },
    {
      question: 'Is the claimed solar maximum a guaranteed charging rate?',
      answer:
        'No. The maximum depends on compatible panels and favorable conditions; real output changes with weather, orientation and other losses.',
    },
  ],
  sources: [
    {
      label: 'Anker SOLIX C1000 Gen 2 specifications',
      href: 'https://www.ankersolix.com/products/c1000-gen2',
    },
    {
      label: 'EcoFlow DELTA 3 Plus product information',
      href: 'https://www.ecoflow.com/us/delta-3-series-portable-power-station',
    },
    {
      label: 'EcoFlow DELTA 3 Plus specifications and expansion',
      href: 'https://ca.ecoflow.com/products/delta-3-plus-portable-power-station',
    },
  ],
};

const PATH = '/best/power-stations/compare/anker-solix-c1000-gen-2-vs-ecoflow-delta-3-plus';
const guideItems = [article.left, article.right].map(({ name, slug }) => ({
  name,
  href: `/articles/${slug}`,
}));

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: {
    canonical: PATH,
  },
};

export default function Page() {
  return (
    <>
      <GuideJsonLd
        title={article.title}
        description={article.description}
        path={PATH}
        items={guideItems}
      />
      <ComparisonArticle article={article} />
    </>
  );
}
