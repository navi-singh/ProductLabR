import type { Metadata } from 'next';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { ComparisonArticle, type ComparisonArticleData } from '@/components/ComparisonArticle';

const article: ComparisonArticleData = {
  title: 'Sony WH-1000XM5 vs Bose QuietComfort Ultra Headphones',
  description:
    'Compare the Sony WH-1000XM5 with the original Bose QuietComfort Ultra Headphones for travel, sound, battery life, and everyday use.',
  categoryName: 'Headphones',
  categoryHref: '/best/headphones',
  left: { name: 'Sony WH-1000XM5', slug: 'sony_wh1000xm5' },
  right: { name: 'Bose QuietComfort Ultra Headphones', slug: 'bose_qc_ultra_headphones' },
  verdict:
    'Choose the Sony WH-1000XM5 for longer claimed battery life and LDAC support on compatible devices. Choose the original Bose QuietComfort Ultra for its folding design and optional Immersive Audio. Fit and noise cancellation are personal, so try both if possible.',
  specs: [
    {
      label: 'Model compared',
      left: 'WH-1000XM5',
      right: 'QuietComfort Ultra Headphones, original generation',
    },
    {
      label: 'Claimed wireless battery life',
      left: 'Up to 30 hours with ANC and AAC',
      right: 'Up to 24 hours; Immersive Audio off',
    },
    {
      label: 'Noise control',
      left: 'Noise cancellation and ambient sound mode',
      right: 'Quiet and Aware modes; customizable modes',
    },
    {
      label: 'Bluetooth codecs',
      left: 'SBC, AAC, LDAC',
      right: 'SBC, AAC, aptX Adaptive on compatible devices',
    },
    { label: 'Multipoint', left: 'Two devices', right: 'Two devices with current firmware' },
    {
      label: 'Storage',
      left: 'Earcups swivel flat; headband does not fold',
      right: 'Folding design with carry case',
    },
    { label: 'Charging', left: 'USB-C', right: 'USB-C' },
    {
      label: 'Wired listening',
      left: 'Included headphone cable',
      right: 'Included 2.5mm-to-3.5mm audio cable; power required',
    },
  ],
  sections: [
    {
      heading: 'Which Bose is this?',
      paragraphs: [
        'This comparison covers the original QuietComfort Ultra Headphones, not the later model labeled 2nd Gen. Bose lists up to 24 hours for the original and up to 30 hours for the second generation, so check the generation on the listing before comparing battery claims or accessories.',
        'Neither set has a universal comfort advantage. Head shape, glasses, earcup fit and clamping pressure change the experience; a good seal also affects noise cancellation. Try a returnable pair for a full listening session if you can.',
      ],
    },
    {
      heading: 'Noise cancellation for commuting and work',
      paragraphs: [
        'Both provide active noise cancellation and a mode that lets outside sound in. Those features are useful on public transport or in a shared office, but they respond differently to low rumbles, speech and sudden noises; neither should be treated as hearing protection.',
        'The Bose app lets you create modes with different noise-control settings. Sony offers ambient sound controls and Speak-to-Chat, which can pause audio when you speak. Decide whether those controls fit your routine rather than assuming one product will eliminate every distraction.',
      ],
    },
    {
      heading: 'Music, codecs and spatial listening',
      paragraphs: [
        'Sony supports LDAC alongside AAC and SBC; Bose supports aptX Adaptive alongside AAC and SBC. The source device must support the relevant codec, and a codec label alone does not guarantee better sound. Both can work with common Bluetooth sources using their supported standard codecs.',
        'The original Bose offers optional Immersive Audio that spatializes sound, including a motion setting. It is a different presentation rather than an automatic upgrade for every recording. Sony’s conventional listening and app controls may be the simpler fit if you do not want that effect.',
      ],
    },
    {
      heading: 'Battery and charging trade-offs',
      paragraphs: [
        'Sony specifies up to 30 hours of music with noise cancellation and AAC; its own table gives up to 26 hours with LDAC and noise cancellation. Bose claims up to 24 hours for the original Ultra with Immersive Audio off. Volume, features, codec and usage all affect the result, so treat these figures as manufacturer estimates.',
        'Both charge over USB-C. Sony says a three-minute charge can provide up to three hours under specified conditions with a suitable USB-PD adapter; do not expect that result from every charger. Bose includes a wired audio cable, but says the original Ultra must still be powered on when using it.',
      ],
    },
    {
      heading: 'Packing and switching devices',
      paragraphs: [
        'Bose folds for its case, while the XM5 earcups swivel flat but its headband does not fold inward. That matters if the case must fit in a small bag, although checking the actual case dimensions is more useful than judging by the folding mechanism alone.',
        'Both support connections to two devices for switching between a phone and computer. Bose says multipoint arrived through a software update for the original Ultra, so update the headset and app if a pair does not show the feature.',
      ],
    },
    {
      heading: 'Our buying recommendation',
      paragraphs: [
        'For a frequent traveler who wants fewer charging stops and a compatible LDAC source, start with the Sony. For someone who prioritizes a folding design and wants to experiment with spatialized listening, start with the original Bose. Compare current offers and return policies, and make fit the tiebreaker rather than treating specifications as a comfort test.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is this the Bose QuietComfort Ultra Headphones 2nd Gen?',
      answer:
        'No. The Bose model here is the original generation. The 2nd Gen is a different product with a different claimed battery life.',
    },
    {
      question: 'Which has longer claimed battery life?',
      answer:
        'Sony lists up to 30 hours with ANC and AAC, versus Bose’s up to 24 hours for the original Ultra with Immersive Audio off. Settings and usage affect both.',
    },
    {
      question: 'Do both support two connected devices?',
      answer:
        'Yes. The original Bose Ultra needs the software update that added multipoint; Sony also supports a multipoint connection.',
    },
    {
      question: 'Can the Bose play through its cable with an empty battery?',
      answer:
        'No. Bose says the original Ultra must be powered on even when using its auxiliary audio cable.',
    },
  ],
  sources: [
    {
      label: 'Sony WH-1000XM5 operating times',
      href: 'https://helpguide.sony.net/mdr/wh1000xm5/v1/en/contents/TP1000534508.html',
    },
    {
      label: 'Sony WH-1000XM5 supported codecs',
      href: 'https://helpguide.sony.net/mdr/wh1000xm5/v1/en/contents/TP1000534600.html',
    },
    {
      label: 'Sony WH-1000XM5 help guide',
      href: 'https://helpguide.sony.net/mdr/wh1000xm5/v1/en/index.html',
    },
    {
      label: 'Bose original QuietComfort Ultra Headphones',
      href: 'https://www.bose.com/p/headphones/bose-quietcomfort-ultra-headphones/QCUH-HEADPHONEARN.html',
    },
    {
      label: 'Bose original QuietComfort Ultra announcement',
      href: 'https://www.bose.com/pressroom/bose-announces-new-quietcomfort-ultra-headphones-and-earbuds',
    },
    {
      label: 'Bose QuietComfort Ultra Headphones 2nd Gen',
      href: 'https://www.bose.com/p/headphones/bose-quietcomfort-ultra-headphones-2nd-gen/QCUH2-HEADPHONEARN.html',
    },
  ],
};

const PATH = '/best/headphones/compare/sony-wh-1000xm5-vs-bose-quietcomfort-ultra';
const guideItems = [article.left, article.right].map(({ name, slug }) => ({
  name,
  href: `/articles/${slug}`,
}));

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: PATH },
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
