import { Metadata } from 'next';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { ComparisonArticle, type ComparisonArticleData } from '@/components/ComparisonArticle';

const article: ComparisonArticleData = {
  title: 'DJI Osmo Action 6 vs DJI Osmo Action 5 Pro',
  description:
    'Compare the Action 6 and Action 5 Pro on 8K, reframing, horizon stabilization, storage and everyday value.',
  categoryName: 'Action Cameras',
  categoryHref: '/best/action-cameras',
  left: { name: 'DJI Osmo Action 6', slug: 'dji_osmo_action_6' },
  right: { name: 'DJI Osmo Action 5 Pro', slug: 'dji_osmo_action_5_pro' },
  verdict:
    'Choose the Action 6 if square capture, 4K horizon locking or its variable aperture solves a specific shooting problem. The Action 5 Pro remains a sensible choice for 4K action and underwater trips, especially if its actual purchase price and included accessories make it the better deal.',
  specs: [
    { label: 'Sensor', left: '1/1.1-inch square CMOS', right: '1/1.3-inch CMOS' },
    { label: 'Lens aperture', left: 'Variable f/2.0–f/4.0', right: 'Fixed f/2.8' },
    { label: 'Maximum standard video', left: '8K at up to 30 fps', right: '4K at up to 120 fps' },
    {
      label: 'Reframing format',
      left: '3840 × 3840 Custom at up to 60 fps',
      right: '4:3 capture at up to 4K120',
    },
    { label: 'HorizonSteady', left: 'Up to 4K60, including Custom', right: 'Up to 2.7K60, 16:9' },
    {
      label: 'Usable internal storage',
      left: '50 GB; microSD expansion',
      right: '47 GB; microSD expansion',
    },
    {
      label: 'Waterproof rating',
      left: '20 m bare; 60 m with case',
      right: '20 m bare; 60 m with case',
    },
    { label: 'Battery', left: '1950 mAh removable', right: '1950 mAh removable' },
    { label: 'Weight', left: '149 g', right: '146 g' },
  ],
  sections: [
    {
      heading: 'The upgrade depends on your edit',
      paragraphs: [
        'The Action 6 adds a square 3840 × 3840 Custom mode up to 60 fps. That gives an editor a flexible frame to crop into horizontal and vertical deliveries later, provided the subject was composed with both crops in mind. The Action 5 Pro offers 4:3 4K capture, which also leaves room to reframe but is not the same square format.',
        'If your finished videos are already horizontal 4K and you rarely recrop, the Action 5 Pro covers that job at up to 120 fps. Paying more for a feature you will not use is harder to justify; compare actual offers and bundle contents rather than assuming a fixed price gap.',
      ],
    },
    {
      heading: '8K and aperture: useful options, not automatic wins',
      paragraphs: [
        'The Action 6 supports 8K30 in 16:9, while the Action 5 Pro tops out at 4K for standard recording. The extra pixels can be useful for crops or an 8K delivery, but DJI limits 8K stabilization to RockSteady and RockSteady+ and restricts other settings. DJI also lists limited Mimo mobile editing support for 8K; check current device compatibility before relying on a phone-only workflow.',
        'The newer camera pairs a 1/1.1-inch sensor with a variable f/2.0–f/4.0 aperture; the Action 5 Pro has a 1/1.3-inch sensor and fixed f/2.8 lens. Aperture modes and focusing distance depend on the setting. These specifications offer creative flexibility, but they do not establish a measured low-light winner for every scene.',
      ],
    },
    {
      heading: 'Stabilization for moving mounts',
      paragraphs: [
        'Both cameras offer RockSteady and horizon-oriented modes. The meaningful distinction for a rider who wants a level horizon in a 4K edit is that Action 6 supports HorizonSteady at up to 4K60, including Custom; Action 5 Pro limits HorizonSteady to 1080p or 2.7K at up to 60 fps.',
        'HorizonBalancing is a separate mode with different behavior and is available at up to 4K60 on both. Check the exact resolution, frame rate and stabilization combination before choosing a camera around a favorite shooting preset.',
      ],
    },
    {
      heading: 'Water, storage and recording days',
      paragraphs: [
        'DJI rates both bodies to 20 m without a case and 60 m with the dedicated waterproof case. Close the covers and secure the lens cover before use; DJI recommends the case for prolonged underwater shooting or high-impact water conditions. A depth rating is not a guarantee against every kind of water exposure.',
        'Both provide internal storage as well as microSD expansion: DJI lists 50 GB usable on the Action 6 and 47 GB on the Action 5 Pro. That small difference is a convenient backup, not a reason to skip a suitable card for a long trip.',
      ],
    },
    {
      heading: 'Battery estimates and upgrade costs',
      paragraphs: [
        'Both use a 1950 mAh battery, and DJI lists 240 minutes for each under controlled 1080p24 recording conditions with stabilization on and screens off. The listed conditions are not identical in every detail and do not predict continuous 4K120 or 8K runtime. Bring spare power for long days rather than choosing from the headline alone.',
        'For an existing Action 5 Pro owner, start with the footage you cannot currently make: square capture, 4K HorizonSteady or the new aperture options. For a first purchase, check which batteries, mounts and cases are included and verify accessory compatibility before treating a bundle as the better value.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is the Action 6 worth upgrading from the Action 5 Pro?',
      answer:
        'It can be if you need square reframing, 4K HorizonSteady or variable-aperture options. If your existing 4K footage and workflow already meet your needs, the Action 5 Pro remains capable.',
    },
    {
      question: 'Can both cameras shoot 4K slow motion?',
      answer:
        'Yes. Both list 4K recording at up to 120 fps. Check the chosen aspect ratio and stabilization mode, since not every combination is available.',
    },
    {
      question: 'Does the Action 6 record 8K with horizon locking?',
      answer:
        'No. DJI restricts 8K electronic stabilization to RockSteady and RockSteady+; HorizonSteady is available in supported modes up to 4K60.',
    },
    {
      question: 'Which camera is better for diving?',
      answer:
        'Their published depth ratings are the same: 20 m without a case and 60 m with the appropriate case. Choose based on your required settings and use the case when DJI recommends it.',
    },
  ],
  sources: [
    { label: 'DJI Osmo Action 6 specifications', href: 'https://www.dji.com/osmo-action-6/specs' },
    { label: 'DJI Osmo Action 6 FAQ', href: 'https://www.dji.com/osmo-action-6/faq' },
    {
      label: 'DJI Osmo Action 5 Pro specifications',
      href: 'https://www.dji.com/osmo-action-5-pro/specs',
    },
  ],
};

const PATH = '/best/action-cameras/compare/dji-osmo-action-6-vs-dji-osmo-action-5-pro';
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

export default function Action6VsAction5ProPage() {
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
