import type { Metadata } from 'next';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { ComparisonArticle, type ComparisonArticleData } from '@/components/ComparisonArticle';

const article = {
  title: 'Insta360 X6 vs DJI Osmo 360 II: Which 360 Camera Fits Your Shoot?',
  description:
    'Compare the X6 and Osmo 360 II on 8K frame rates, storage, rated runtime, waterproofing, color workflows, and microphone compatibility.',
  categoryName: '360 Cameras',
  categoryHref: '/best/360-cameras',
  left: { name: 'Insta360 X6', slug: 'insta360_x6' },
  right: { name: 'DJI Osmo 360 II', slug: 'dji_osmo_360_ii' },
  verdict:
    'For a general-purpose 360 camera, choose the Insta360 X6 if longer manufacturer-rated 8K/30 recording and its deeper body-water rating suit your plans. Choose the DJI Osmo 360 II instead when native 8K/60, more usable built-in storage, or direct support for your DJI microphone matters more. Those are different strengths—not proof that either camera makes better footage in every scene.',
  specs: [
    { label: 'Maximum standard 360 video', left: '8K at 50 fps', right: '8K at 60 fps' },
    { label: 'Usable built-in storage', left: '47 GB', right: '105 GB' },
    {
      label: 'Manufacturer runtime rating',
      left: '140 min at 8K/30',
      right: '100 min at 8K/30',
    },
    { label: 'Waterproof rating, camera body', left: '20 m', right: '10 m' },
    { label: 'Weight', left: '196 g', right: '183 g' },
    {
      label: 'Published color options',
      left: '10-bit, I-Log, and native Dolby Vision',
      right: '10-bit and D-Log M',
    },
    {
      label: 'Direct wireless microphone support',
      left: 'Up to two Mic Air or Mic Pro transmitters',
      right: 'DJI Mic 3, Mic 2, Mic Mini 2S, Mic Mini 2, and Mic Mini',
    },
  ],
  sections: [
    {
      heading: 'The quick decision: endurance and protection or 60 fps and storage',
      paragraphs: [
        'The X6 is the more natural fit if you expect long 8K/30 takes, want 47 GB of built-in space as a card-free fallback, or value its 20 m body rating. DJI’s Osmo 360 II is lighter, has more usable internal storage, and raises the maximum standard spherical frame rate to 60 fps. That makes it the clearer choice for fast motion when you want to keep the resolution at 8K.',
        'Neither spec sheet settles image quality, stitching, or how comfortable either app will feel in your workflow. This comparison uses published manufacturer specifications; it does not claim a controlled head-to-head image, battery, or heat test. Choose around the mode and accessories you will actually use, and verify current local warranty and bundle details before ordering.',
      ],
    },
    {
      heading: '8K capture: 50 fps versus 60 fps is a real but narrow distinction',
      paragraphs: [
        'Insta360 lists 8K/50fps as the X6’s maximum standard 360-video mode. DJI lists 8K/60fps for the Osmo 360 II. The extra frame rate can give fast action more temporal detail or provide more room for slow motion in editing, but it does not make every final export sharper: 360 resolution covers the whole sphere, while a reframed flat clip uses only part of it.',
        'The cameras also offer separate specialty modes, so do not treat every headline number as interchangeable. DJI’s release describes 8K/120fps Vortex as a distinct effect, not ordinary full-sphere 8K/120 capture. For either camera, check that the exact resolution, frame rate, color profile, and stabilization option you need can be used together before building a shoot around them.',
      ],
    },
    {
      heading: 'Color modes are different workflows, not a winner on paper',
      paragraphs: [
        'The X6 offers 10-bit recording, I-Log, and native Dolby Vision; DJI lists 10-bit color and D-Log M. These options matter most when you have a deliberate color-management and delivery plan. Log footage generally needs post-production work, while a Dolby Vision workflow depends on compatible editing and playback. A feature list cannot tell you which camera’s processed colors you will prefer.',
        'Make a short test clip in the intended mode and take it through the complete edit on your own phone or computer. Keep an eye on how highlights, shadows, skin, and moving detail survive the export. We do not infer a measured low-light or dynamic-range winner from manufacturer percentages or sensor labels.',
      ],
    },
    {
      heading: 'Runtime claims and built-in storage solve different problems',
      paragraphs: [
        'Both brands publish a runtime figure for 8K/30: Insta360 rates the X6 at 140 minutes, while DJI rates the Osmo 360 II at 100 minutes. These are manufacturer figures, not a matched independent endurance run; test conditions and real-world factors such as heat, screen use, wireless features, and airflow matter. In particular, the ratings do not establish how long either model records at its maximum frame rate.',
        'The Osmo 360 II has 105 GB of usable built-in storage against 47 GB on the X6. More onboard space can reduce the chance that a missing or full card interrupts a short outing, but it is not an archive. High-resolution originals still need an offload plan; check the current expansion options and supported cards for the exact model you choose.',
      ],
    },
    {
      heading: 'Water ratings, lenses, and the camera you carry',
      paragraphs: [
        'Insta360 rates the X6 body to 20 m and DJI rates the Osmo 360 II body to 10 m. These are manufacturer limits, not independently verified dive results. Water resistance also does not guarantee clean underwater stitching: refraction can distort the view, so follow the maker’s case and underwater-use guidance for the specific shot.',
        'Both models have user-replaceable outer lenses, which is a meaningful ownership advantage for exposed two-sided optics; replacement does not protect a lens during the take or repair damage behind it. The Osmo 360 II is 13 g lighter on the published figures. For either camera, prioritize a clean lens, suitable mount, and a protective transport routine over small weight differences if your activity puts the camera at risk.',
      ],
    },
    {
      heading: 'Audio and editing ecosystem can settle a close call',
      paragraphs: [
        'The X6 supports direct connection to up to two Insta360 Mic Air or Mic Pro transmitters. DJI lists direct OsmoAudio support for several DJI Mic generations, including Mic 3 and Mic 2. If you already own compatible transmitters, that can avoid extra setup and hardware; starting from scratch, compare the cost and compatibility of the complete kit rather than assuming either ecosystem is free.',
        'The choice is therefore practical: pick X6 for its longer published 8K/30 runtime and deeper rated body protection, or Osmo 360 II for native 8K/60, more built-in capacity, and DJI audio integration. If your work needs none of those distinctions, compare supported local offers and warranty terms instead of paying a premium for a headline specification you will not use.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does the Insta360 X6 record standard 8K video at 60 fps?',
      answer:
        'No. Insta360 lists standard 360 capture up to 8K/50fps. The Osmo 360 II reaches 8K/60fps in standard 360 video; DJI’s 8K/120fps Vortex is a separate special mode.',
    },
    {
      question: 'Are the 140-minute and 100-minute battery figures directly comparable?',
      answer:
        'They are both manufacturer ratings at 8K/30fps, not results from the same controlled test. Conditions and settings differ, and neither figure predicts runtime at 8K/50 or 8K/60.',
    },
    {
      question: 'Which camera has more built-in storage?',
      answer:
        'DJI lists 105 GB of usable built-in storage for the Osmo 360 II; Insta360 lists 47 GB for the X6. Check each manufacturer’s current specifications for card expansion and compatibility.',
    },
    {
      question: 'Can either camera be used underwater without a case?',
      answer:
        'The manufacturers publish body waterproof ratings of 20 m for X6 and 10 m for Osmo 360 II. Those ratings do not ensure clean stitched footage underwater; check each manufacturer’s current case and use guidance.',
    },
  ],
  sources: [
    {
      label: 'Insta360 X6 official specifications and comparison',
      href: 'https://www.insta360.com/product/insta360-x6',
    },
    {
      label: 'Insta360 X6 official launch announcement',
      href: 'https://www.insta360.com/blog/insta360-x6-launch.html',
    },
    {
      label: 'DJI Osmo 360 II official announcement and specifications',
      href: 'https://www.dji.com/media-center/announcements/dji-release-osmo-360-2',
    },
  ],
} satisfies ComparisonArticleData;

const PATH = '/best/360-cameras/compare/insta360-x6-vs-dji-osmo-360-ii';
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

export default function Insta360X6VsDjiOsmo360IIPage() {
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
