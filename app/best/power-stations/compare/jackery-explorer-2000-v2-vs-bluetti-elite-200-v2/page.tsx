import type { Metadata } from 'next';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { ComparisonArticle, type ComparisonArticleData } from '@/components/ComparisonArticle';

const article: ComparisonArticleData = {
  title: 'Jackery Explorer 2000 v2 vs Bluetti Elite 200 V2',
  description:
    'Compare two 2kWh power stations on portability, appliance output, solar charging, and backup needs.',
  categoryName: 'Power Stations',
  categoryHref: '/best/power-stations',
  left: { name: 'Jackery Explorer 2000 v2', slug: 'jackery_explorer_2000_v2' },
  right: { name: 'Bluetti Elite 200 V2', slug: 'bluetti_elite_200_v2' },
  verdict:
    'Choose the Jackery if you regularly lift and move your power station. Choose the Bluetti if you can manage the extra weight and want more continuous output and solar input. Their similar battery sizes alone are not a reason to choose either one.',
  specs: [
    { label: 'Battery capacity', left: '2,042Wh', right: 'About 2,074Wh' },
    { label: 'Battery chemistry', left: 'LiFePO4', right: 'LiFePO4' },
    { label: 'Continuous AC output', left: '2,200W', right: '2,600W' },
    { label: 'Maximum solar input', left: '400W', right: '1,000W' },
    {
      label: 'Reported idle draw',
      left: 'About 17W, inverter on',
      right: 'About 9.5W; output settings not fully specified',
    },
    { label: 'Weight', left: '39.5 lb', right: '53.4 lb' },
    { label: 'US AC outlets', left: '3', right: '4' },
    { label: 'App control', left: 'Jackery app', right: 'Bluetti app' },
  ],
  sections: [
    {
      heading: 'Capacity is close; portability is not',
      paragraphs: [
        'Both store roughly 2kWh, so neither offers a meaningful capacity advantage on its label. The Jackery weighs about 14 pounds less, which matters each time you lift it into a vehicle or carry it up stairs. Neither is a light backpacking battery; choose a size you can move safely.',
        'The Bluetti makes more sense as a station that stays near a campsite or backup location. Before buying, check the route from storage to where you will actually use it, not just the dimensions on a product page.',
      ],
    },
    {
      heading: 'Size the inverter for the actual load',
      paragraphs: [
        'Bluetti rates the Elite 200 V2 for 2,600W continuous AC output, versus 2,200W for the Jackery. That extra headroom can matter when a large appliance shares the station with other devices, but add their running wattages and check startup demand before relying on either.',
        'Bluetti also advertises a special power-lifting mode for certain resistive loads. It is not equivalent to a higher normal continuous-output rating and should not be assumed to run every device above the inverter limit.',
      ],
    },
    {
      heading: 'Solar input changes the off-grid equation',
      paragraphs: [
        'The Bluetti accepts up to 1,000W of solar input, while the Jackery is rated for up to 400W. If you have enough compatible panels and good sun, the higher ceiling gives the Bluetti more opportunity to replenish a similarly sized battery during the day.',
        'Panel ratings are not a promise of actual production. Weather, angle, temperature, wiring and input voltage limits all affect the result. Check the station manual and panel specifications before connecting an array.',
      ],
    },
    {
      heading: 'Runtime depends on more than watt-hours',
      paragraphs: [
        'A battery capacity divided by a device’s watts is an upper-bound starting point, not a measured runtime. AC conversion losses, the inverter’s own consumption, device cycling, temperature and battery condition reduce or change what you can actually use.',
        'Small overnight loads can make inverter overhead especially relevant. If you have a compatible direct-DC option, compare it with AC use and measure your own setup before depending on an overnight estimate.',
        'Independent reports put Jackery idle draw at about 17W with the inverter on and Bluetti at about 9.5W, but the Bluetti result does not specify every output setting. Those figures are not necessarily directly comparable, and neither is a refrigerator runtime.',
      ],
    },
    {
      heading: 'Outlets and backup planning',
      paragraphs: [
        'The US Bluetti has four AC outlets to the Jackery’s three, useful when several devices have separate plugs. Outlet count does not increase total inverter capacity, however; the combined load still needs to fit the station’s limit.',
        'For a home outage, prioritize essential loads, charge the battery before severe weather and keep the station indoors and dry. Jackery advises against using its stations for medical, life-support or other critical equipment where interruption could cause harm or significant damage.',
      ],
    },
    {
      heading: 'Which should you buy?',
      paragraphs: [
        'Buy the Jackery for frequent car trips or room-to-room moves where lifting weight is the deciding constraint. Buy the Bluetti for a more stationary setup that can use its greater solar input and AC headroom. Compare the total cost of compatible panels and accessories before deciding; the cheaper base unit is not necessarily the cheaper system.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does the Bluetti have much more battery capacity?',
      answer:
        'No. The rated capacities are close to 2kWh for both. Actual delivered energy depends on the load, conversion losses and operating conditions.',
    },
    {
      question: 'Which is easier to carry?',
      answer:
        'The Jackery is substantially lighter on the listed specifications, although either station is heavy enough to require care when lifting.',
    },
    {
      question: 'Will 1,000W of panels always charge the Bluetti at 1,000W?',
      answer:
        'No. That is a maximum input rating, not a guaranteed harvest. Sun, temperature, panel orientation and electrical compatibility all matter.',
    },
    {
      question: 'Can either power a refrigerator during an outage?',
      answer:
        'Potentially, if the refrigerator’s running and startup demands are within the station’s limits. Runtime varies with compressor cycling, temperature, other loads and conversion losses.',
    },
  ],
  sources: [
    {
      label: 'Jackery Explorer 2000 v2 product specifications',
      href: 'https://www.jackery.com/products/jackery-explorer-2000-v2-portable-power-station',
    },
    {
      label: 'Bluetti Elite 200 V2 product specifications',
      href: 'https://www.bluettipower.com/products/elite-200-v2-portable-power-station',
    },
  ],
};

const PATH = '/best/power-stations/compare/jackery-explorer-2000-v2-vs-bluetti-elite-200-v2';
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
