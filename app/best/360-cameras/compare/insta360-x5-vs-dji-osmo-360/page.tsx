import type { Metadata } from 'next';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { ComparisonArticle, type ComparisonArticleData } from '@/components/ComparisonArticle';

const article = {
  title: 'Insta360 X5 vs DJI Osmo 360: Which 360 Camera Should You Buy?',
  description:
    'Compare the Insta360 X5 and original DJI Osmo 360 on capture modes, repairability, storage, water ratings, runtime claims, and audio.',
  categoryName: '360 Cameras',
  categoryHref: '/best/360-cameras',
  left: { name: 'Insta360 X5', slug: 'insta360_x5' },
  right: { name: 'DJI Osmo 360', slug: 'dji_osmo_360' },
  verdict:
    'For exposed travel and action use, the Insta360 X5 is the safer default because its outer lenses are user-replaceable and its body has the higher published water rating. The DJI Osmo 360 is the better fit if its 8K/50fps modes, 105 GB of usable internal storage, or direct DJI microphone support solve a specific need. Buy the DJI only after weighing its lens-repair path and underwater-use caveat.',
  specs: [
    {
      label: 'Maximum standard 360 video',
      left: '8K/30 fps; 5.7K/60 fps Active HDR',
      right: '8K/50 fps; 6K/60 fps; 4K/100 fps',
    },
    {
      label: 'Sensor format',
      left: 'Dual 1/1.28-inch sensors',
      right: 'Dual 1/1.1-inch square CMOS sensors',
    },
    { label: 'Maximum 360 photo resolution', left: '72 MP', right: '120 MP' },
    {
      label: 'Usable built-in storage',
      left: 'microSD card storage',
      right: '105 GB, plus microSD',
    },
    {
      label: 'Outer-lens repair',
      left: 'User-replaceable lenses',
      right: 'No user-replaceable lens option reported independently',
    },
    {
      label: 'Waterproof rating, camera body',
      left: '15 m',
      right: '10 m; DJI discourages body-only underwater filming',
    },
    { label: 'Weight', left: '200 g', right: '183 g' },
    { label: 'Screen', left: '2.5-inch LCD', right: '2.0-inch OLED' },
    {
      label: 'Manufacturer runtime rating',
      left: '93 min at 8K/30',
      right: '100 min at 8K/30',
    },
  ],
  sections: [
    {
      heading: 'The choice in brief: repairability or DJI capture and storage',
      paragraphs: [
        'The X5 is the more reassuring pick for adventure use: Insta360 specifies user-replaceable outer lenses, and rates the body to 15 m. The original Osmo 360 is lighter and offers more 8K frame-rate options, 105 GB of usable internal storage, and direct compatibility with selected DJI microphones. It also has the higher maximum still resolution on its published specifications.',
        'The central caveat is ownership, not a blanket image-quality verdict. Independent reporting indicates that the original Osmo 360 lenses are not user-replaceable; DJI recommends lens protection and cautions against body-only underwater shooting because of refraction and stitching.',
      ],
    },
    {
      heading: 'Spherical video modes: DJI has more frame-rate choices',
      paragraphs: [
        'Insta360 lists the X5 at 8K/30fps and 5.7K/60fps Active HDR. DJI lists the Osmo 360 at 8K/50fps, 6K/60fps, and 4K/100fps for standard panoramic video. For fast movement, those higher frame rates can be useful; for a final flat reframe, remember that the camera’s resolution is spread over a full sphere and the exported view uses only a portion of it.',
        'The X5’s 5.7K/60fps mode is Active HDR, while DJI’s 6K/60fps specification is a different capture mode. Do not equate their output from numbers alone or assume that a top rate is available with every profile and feature enabled. Check the exact mode list for the format and stabilization settings you intend to use.',
      ],
    },
    {
      heading: 'Sensor and photo numbers are not a measured image-quality contest',
      paragraphs: [
        'The listed sensors are dual 1/1.28-inch units in the X5 and dual 1/1.1-inch square CMOS in DJI’s Osmo 360. Those formats and published still-resolution maxima—72 MP for X5 and 120 MP for DJI—describe specifications, not a controlled comparison of detail, noise, color, or usable crops.',
        'The Osmo 360 also offers a 120 MP panoramic still mode and DJI’s SuperNight mode; the X5 offers PureVideo and Insta360’s own processing. A feature label does not establish that one camera produces a better result in your scene. If night movement, faces near the stitch, or deep cropping matters, compare representative sample files from a trusted source rather than treating sensor dimensions as proof.',
      ],
    },
    {
      heading: 'Lens damage and underwater stitching change the risk calculation',
      paragraphs: [
        'The X5’s replaceable outer lenses give owners a defined self-replacement route for damaged outer glass. Independent reporting indicates that the original Osmo 360 lenses are not user-replaceable; protective covers are sold separately. That distinction matters for a camera that exposes two lenses while mounted on a pole or moving rig.',
        'The manufacturers rate the bodies to 15 m for X5 and 10 m for Osmo 360, but water resistance and clean underwater panoramas are separate issues. Insta360 recommends a dive case for underwater spherical footage; DJI warns that refraction can distort and mis-stitch body-only footage. Follow the relevant case and maintenance guidance, and do not treat a depth rating as evidence of underwater image quality.',
      ],
    },
    {
      heading: 'Storage, sound, and editing depend on the kit you already own',
      paragraphs: [
        'DJI specifies 128 GB of built-in capacity, with 105 GB available, plus microSD support. The X5 product material specifies microSD storage but does not list a comparable built-in capacity. Internal space is convenient when a card is forgotten, though neither option replaces an offload and backup routine for large 360 originals.',
        'DJI confirms direct Mic 2 and Mic Mini support for Osmo 360. Insta360 advertises its Mic Air for direct X5 connection. Existing compatible microphones can make one ecosystem more convenient, but confirm exact transmitter and device support before relying on it. Both cameras require editing and reframing choices; neither makes a finished, well-directed flat video automatic.',
      ],
    },
    {
      heading: 'Runtime claims should not decide this without matching conditions',
      paragraphs: [
        'The X5 and Osmo 360 are each listed at 8K/30 runtime figures—93 minutes and 100 minutes respectively—by their manufacturers. These are not results from a shared battery test. DJI describes its 100-minute laboratory setup, while Insta360’s X5 comparison lists 93 minutes; screen use, wireless features, ambient temperature, and firmware can alter real recording time.',
        'The small difference between those ratings is a weak reason to choose one camera. Consider spare batteries, charging access, card capacity, and expected session length together. If you need long continuous recording, validate the exact mode in representative conditions before relying on a published maximum.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Which camera records 8K at a higher frame rate?',
      answer:
        'The original DJI Osmo 360 is listed for standard 8K/50fps panoramic video; the X5 is listed at 8K/30fps. Their other modes differ too, so compare the exact resolution and frame rate you plan to use.',
    },
    {
      question: 'Can you replace the original Osmo 360 lenses yourself?',
      answer:
        'Independent reporting indicates that the original Osmo 360 lenses are not user-replaceable. Protective covers are available; check DJI support for the current repair route before purchase.',
    },
    {
      question: 'Does the higher water rating make one camera better underwater?',
      answer:
        'Not by itself. Insta360 rates the X5 body to 15 m and DJI rates Osmo 360 to 10 m, but both manufacturers discuss additional underwater considerations; DJI specifically warns about body-only refraction and stitching.',
    },
    {
      question: 'Are their battery runtimes a direct comparison?',
      answer:
        'No. The 93-minute X5 and 100-minute Osmo 360 figures are manufacturer claims for 8K/30 capture, not a matched independent test. Their test conditions and real-world settings can differ.',
    },
  ],
  sources: [
    {
      label: 'Insta360 X5 official specifications and product information',
      href: 'https://www.insta360.com/product/insta360-x5',
    },
    {
      label: 'DJI Osmo 360 official specifications',
      href: 'https://www.dji.com/360/specs',
    },
    {
      label: 'DJI Osmo 360 official FAQ: underwater use and microphones',
      href: 'https://www.dji.com/360/faq',
    },
    {
      label: 'Independent reporting on lens repair',
      href: 'https://www.techradar.com/cameras/360-cameras/dji-osmo-360-review',
    },
  ],
} satisfies ComparisonArticleData;

const PATH = '/best/360-cameras/compare/insta360-x5-vs-dji-osmo-360';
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

export default function Insta360X5VsDjiOsmo360Page() {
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
