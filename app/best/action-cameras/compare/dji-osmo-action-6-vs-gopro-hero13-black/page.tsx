import { Metadata } from 'next';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { ComparisonArticle, type ComparisonArticleData } from '@/components/ComparisonArticle';

const article: ComparisonArticleData = {
  title: 'DJI Osmo Action 6 vs GoPro HERO13 Black',
  description:
    'Compare DJI Action 6 and GoPro HERO13 Black for reframing, video modes, GPS, lenses and practical ownership.',
  categoryName: 'Action Cameras',
  categoryHref: '/best/action-cameras',
  left: { name: 'DJI Osmo Action 6', slug: 'dji_osmo_action_6' },
  right: { name: 'GoPro HERO13 Black', slug: 'gopro_hero13_black' },
  verdict:
    'Choose the Action 6 for square capture, variable-aperture options and built-in storage. Choose the HERO13 Black if GPS overlays, its mounting options or the separately sold HB-Series lenses are central to your shooting. Neither spec sheet alone proves which camera will produce better footage in your conditions.',
  specs: [
    { label: 'Sensor / framing', left: '1/1.1-inch square CMOS', right: '8:7 sensor' },
    { label: 'High-resolution video', left: '8K up to 30 fps, 16:9', right: '5.3K up to 60 fps' },
    {
      label: 'Alternative reframing',
      left: '3840 × 3840 Custom up to 60 fps',
      right: '1:1 with optional Ultra Wide Lens Mod',
    },
    {
      label: 'Stabilization',
      left: 'RockSteady; HorizonSteady up to 4K60',
      right: 'HyperSmooth; 4K60 Horizon Lock with optional Ultra Wide Lens Mod',
    },
    {
      label: 'Lens options',
      left: 'Variable f/2.0–f/4.0 aperture',
      right: 'Optional auto-detected HB-Series lenses and ND filters',
    },
    { label: 'Storage', left: '50 GB usable built-in; microSD', right: 'microSD card' },
    { label: 'Battery', left: '1950 mAh removable', right: '1900 mAh removable Enduro' },
    {
      label: 'Mounting',
      left: 'DJI quick-release mounting system',
      right: 'Built-in fingers and 1/4-20 thread; optional magnetic latch',
    },
    { label: 'GPS', left: 'Optional GPS remote accessory', right: 'Built-in GPS' },
  ],
  sections: [
    {
      heading: 'Pick the shape of your final video first',
      paragraphs: [
        'The Action 6 records a 3840 × 3840 square frame in Custom mode at up to 60 fps. That is useful when one carefully composed shot must serve both a wide edit and a vertical clip. Its 8K mode is 16:9 rather than square and tops out at 30 fps.',
        'The HERO13 Black uses a tall 8:7 sensor for flexible framing, and GoPro offers 1:1 capture with the separately sold Ultra Wide Lens Mod. The GoPro records standard 5.3K up to 60 fps; its 5.3K120 burst is a short special-purpose mode, not a continuous equivalent. Choose a capture mode based on the crop and motion you actually need.',
      ],
    },
    {
      heading: 'Lens and image choices',
      paragraphs: [
        'DJI gives the Action 6 a variable f/2.0–f/4.0 aperture and a 1/1.1-inch sensor. The aperture options offer control over how the camera handles different scenes, although available modes depend on the shooting setting. The sensor and aperture specifications alone cannot establish a head-to-head low-light result.',
        'GoPro takes a different approach with separately sold, automatically detected HB-Series accessories. Its Ultra Wide lens expands the field of view, while the Macro lens adds a manual focus ring for close subjects; ND filters and an anamorphic option address other creative goals. Price the camera and the particular accessory you need together, not just the bodies.',
      ],
    },
    {
      heading: 'Stabilization and action shooting',
      paragraphs: [
        'DJI offers RockSteady and HorizonSteady, with HorizonSteady available up to 4K60 in supported formats. At 8K, DJI restricts electronic stabilization to RockSteady and RockSteady+, so a buyer who wants horizon locking should not plan on getting it at that resolution.',
        'The HERO13 Black has HyperSmooth stabilization; GoPro specifies 360-degree Horizon Lock up to 4K60 with the optional Ultra Wide Lens Mod. That accessory requirement matters when comparing a desired setup. Stabilization options vary with mode, and a steady mount and careful framing still matter on either camera.',
      ],
    },
    {
      heading: 'Mounts, GPS and what you already own',
      paragraphs: [
        'The HERO13 has built-in mounting fingers and a 1/4-20 tripod thread, plus an optional magnetic latch. It also has GPS for location and performance overlays, which can be a persuasive reason for riders who want to add speed or route information to a video.',
        'The Action 6 uses DJI quick-release mounting and supports a separate GPS remote accessory for GPS data. Before switching systems, check the exact mounts, cables and audio accessories you need: the body is only part of the kit and existing accessories may require adapters or replacements.',
      ],
    },
    {
      heading: 'Storage, batteries and travel planning',
      paragraphs: [
        'DJI lists 50 GB of usable internal storage plus microSD expansion for the Action 6, a useful fallback if a card is left behind. Plan card capacity for either camera around the length and resolution of your shoots, and back up footage before clearing space.',
        'DJI quotes 240 minutes for Action 6 at 1080p24 with screens off; GoPro quotes over 2.5 hours for HERO13 at 1080p30 under a different set of conditions. Those are manufacturer reference figures, not a controlled comparison. Temperature, settings, airflow and battery age can all change the experience, so carry spare power for important shoots.',
      ],
    },
    {
      heading: 'Which is the better buy?',
      paragraphs: [
        'The Action 6 is the more direct fit for a buyer who wants square capture without adding an ultra-wide lens, or values built-in storage and 4K horizon locking. The HERO13 makes sense when GPS, its native tripod thread or a specific HB-Series lens is worth building around.',
        'Neither recommendation assumes a current discount or availability. Check local offers, included mounts and batteries, accessory costs, and whether your editing device handles your chosen video mode before deciding.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does 8K mean the Action 6 is automatically better?',
      answer:
        'No. Its 8K30 mode can help with resolution or cropping, but it has stabilization and workflow restrictions. The HERO13 offers 5.3K60, which may suit higher-frame-rate shooting better.',
    },
    {
      question: 'Which camera has GPS?',
      answer:
        'The HERO13 Black has built-in GPS. DJI offers a separate GPS remote accessory for the Action 6; check accessory compatibility and the overlay workflow before purchase.',
    },
    {
      question: 'Can both shoot footage for vertical and horizontal edits?',
      answer:
        'Yes. The Action 6 has square Custom capture, while the HERO13 has a tall 8:7 sensor and an optional Ultra Wide lens with 1:1 capture. Compose for both crops and check mode limits.',
    },
    {
      question: 'Are GoPro HB-Series lenses included?',
      answer:
        'GoPro describes the lenses and filters as separate accessories. Check the specific bundle before buying, since included accessories vary.',
    },
  ],
  sources: [
    { label: 'DJI Osmo Action 6 specifications', href: 'https://www.dji.com/osmo-action-6/specs' },
    {
      label: 'DJI Osmo Action 6 FAQ and accessories',
      href: 'https://www.dji.com/osmo-action-6/faq',
    },
    {
      label: 'GoPro HERO13 Black product details',
      href: 'https://gopro.com/en/us/shop/cameras/learn/hero13black/CHDHX-131-master.html',
    },
    {
      label: 'GoPro HERO13 Black announcement and accessory details',
      href: 'https://investor.gopro.com/press-releases/press-release-details/2024/GoPro-Announces-Two-New-Cameras-The-399-HERO13-Black-and-the-199-HERO/default.aspx',
    },
  ],
};

const PATH = '/best/action-cameras/compare/dji-osmo-action-6-vs-gopro-hero13-black';
const guideItems = [article.left, article.right].map(({ name, slug }) => ({
  name,
  href: `/articles/${slug}`,
}));

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: PATH },
};

export default function Action6VsHero13BlackPage() {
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
