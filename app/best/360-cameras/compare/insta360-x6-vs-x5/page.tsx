import type { Metadata } from 'next';
import { GuideJsonLd } from '@/components/seo/GuideJsonLd';
import { ComparisonArticle, type ComparisonArticleData } from '@/components/ComparisonArticle';

const article = {
  title: 'Insta360 X6 vs X5: Is the Newer 360 Camera Worth It?',
  description:
    'See what changes from Insta360 X5 to X6: 8K frame rate, sensors, stills, storage, runtime claims, color, water rating, and size.',
  categoryName: '360 Cameras',
  categoryHref: '/best/360-cameras',
  left: { name: 'Insta360 X6', slug: 'insta360_x6' },
  right: { name: 'Insta360 X5', slug: 'insta360_x5' },
  verdict:
    'Keep or buy the X5 if 8K/30 capture, 72 MP stills, and replaceable lenses already cover your work. Choose the X6 when you can use its 8K/50 mode, 120 MP spherical photos, 47 GB of built-in storage, or longer manufacturer-rated 8K/30 runtime. The X6 is a meaningful capability upgrade, but the spec sheet alone does not establish a universal image-quality or value win.',
  specs: [
    { label: 'Maximum standard 360 video', left: '8K/50 fps', right: '8K/30 fps' },
    {
      label: 'Sensor size',
      left: 'Dual 1/1.1-inch square sensors',
      right: 'Dual 1/1.28-inch sensors',
    },
    { label: 'Maximum 360 photo resolution', left: '120 MP', right: '72 MP' },
    { label: 'Usable built-in storage', left: '47 GB', right: 'microSD card storage' },
    {
      label: 'Manufacturer runtime rating',
      left: '140 min at 8K/30',
      right: '93 min at 8K/30',
    },
    {
      label: 'Published color options',
      left: '10-bit, I-Log, and native Dolby Vision',
      right: '8-bit I-Log',
    },
    { label: 'Waterproof rating, camera body', left: '20 m', right: '15 m' },
    { label: 'Weight', left: '196 g', right: '200 g' },
    { label: 'Screen', left: '2.32-inch OLED, up to 1,200 nits', right: '2.5-inch LCD' },
  ],
  sections: [
    {
      heading: 'The upgrade question: buy the capability, not the generation number',
      paragraphs: [
        'The X6 adds a faster maximum standard 360 frame rate, higher-resolution spherical stills, more built-in storage, and a higher manufacturer runtime rating at 8K/30. It also changes the screen type and raises the manufacturer-rated body waterproof depth. The X5 remains a capable 8K/30 camera with replaceable outer lenses, so its age alone is not a reason to replace it.',
        'If you already own an X5, upgrade only when one of the X6’s specific additions removes a real constraint. For a new purchase, choose X6 when you will use its higher frame rate, still resolution, or built-in space; choose X5 if its modes already fit and the total kit is better for your budget. No current price or inventory is assumed here.',
      ],
    },
    {
      heading: 'The X6’s extra frame rate matters most for movement',
      paragraphs: [
        'Both cameras record 8K spherical video, but Insta360 lists the X6 at up to 8K/50fps and the X5 at 8K/30fps. X5 also has 5.7K/60fps Active HDR, while the X6 lists 6K/60fps in standard 360 mode. Frame rate is a meaningful format choice for action and editing flexibility, not a guarantee of sharper or cleaner finished footage.',
        'The 8K figure describes the full sphere, not an 8K flat crop in every direction. If you regularly reframe tightly or film distant subjects, inspect exported crops from the exact camera mode you plan to use. The official specifications establish available modes; they do not prove how much detail survives your scene, projection, and final delivery format.',
      ],
    },
    {
      heading: 'Larger specs and sensor labels need careful interpretation',
      paragraphs: [
        'Insta360 lists dual 1/1.1-inch square sensors for the X6 and dual 1/1.28-inch sensors for the X5. It also lists maximum 360 stills of 120 MP and 72 MP respectively. Those are useful specification differences, but they are not independent measurements of noise, dynamic range, color, or perceived detail in a real export.',
        'The X6 adds native Dolby Vision and 10-bit recording alongside I-Log; the X5 comparison lists 8-bit I-Log. That matters if you have a compatible color workflow and delivery target. If you normally share quick SDR clips, a higher bit depth or HDR label may add workflow steps without changing what your audience sees. Test one representative edit before making it the reason to upgrade.',
      ],
    },
    {
      heading: 'More rated runtime and onboard space, with important limits',
      paragraphs: [
        'Insta360 lists 140 minutes at 8K/30 for X6 and 93 minutes at 8K/30 for X5. These are manufacturer test figures, not side-by-side independent battery results; conditions and software can affect actual runtime. They do not show how long either camera runs at a different frame rate, with wireless features active, or in a restrictive mount.',
        'The X6 provides 47 GB of usable internal storage, while Insta360’s comparison lists microSD storage for X5. Built-in space can rescue a shoot when a card is forgotten, but 47 GB is finite and large originals still need regular offloads. Think of storage as a convenience, not a replacement for a card and backup plan.',
      ],
    },
    {
      heading: 'Water, lenses, and handling: mostly refinements rather than a new class',
      paragraphs: [
        'Both cameras have user-replaceable outer lenses. Insta360 rates the X6 body to 20 m and X5 to 15 m, and recommends a dive case for underwater spherical footage to address refraction and stitching. These are manufacturer ratings and guidance, not independent underwater tests. A higher depth number does not make unprotected underwater image quality a certainty.',
        'At 196 g, the X6 is 4 g lighter than the 200 g X5 on Insta360’s published figures. The X6 has a 2.32-inch OLED rated up to 1,200 nits; X5 has a larger 2.5-inch LCD. Screen size and display technology are different trade-offs, so judge outdoor readability and on-camera controls with your own use in mind rather than treating either dimension as decisive.',
      ],
    },
    {
      heading: 'Bottom line: when the X6 premium earns its keep',
      paragraphs: [
        'For a current X5 owner, the strongest reasons to move up are 8K/50 capture, 120 MP spherical stills, 47 GB of built-in storage, and the newer 8K/30 runtime rating. If none changes the way you shoot or deliver, keeping the X5 avoids replacing a camera whose core 8K/30 spherical mode and replaceable lenses already meet your needs.',
        'For a first 360 camera, select the X6 if those extra capabilities are part of your actual plan and your phone or desktop can handle the files. Otherwise, the X5 is a sensible way to get the essential 360 workflow without paying for modes you will not use. Check current bundles and local warranty terms; neither model’s launch pricing is a reliable stand-in for today’s offer.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does X6 record 8K/60 video?',
      answer:
        'No. Insta360 lists standard 360 video up to 8K/50fps for X6. X5 tops out at 8K/30fps, while both list 6K/60-class options in their respective mode lineups.',
    },
    {
      question: 'Are the 140-minute and 93-minute figures independently tested?',
      answer:
        'They are manufacturer-published 8K/30 runtime figures, not a matched independent test. Actual recording time depends on conditions, settings, and firmware.',
    },
    {
      question: 'Does X6 have a physically larger sensor than X5?',
      answer:
        'Insta360 lists dual 1/1.1-inch square sensors for X6 and dual 1/1.28-inch sensors for X5. The specification difference alone is not a controlled measure of final-image quality.',
    },
    {
      question: 'Should an X5 owner upgrade?',
      answer:
        'Only if X6’s higher frame rate, still resolution, built-in storage, or rated runtime addresses a real need. Both cameras have replaceable outer lenses, and X5 remains an 8K/30 spherical camera.',
    },
  ],
  sources: [
    {
      label: 'Insta360 X6 official specifications and X6-versus-X5 comparison',
      href: 'https://www.insta360.com/product/insta360-x6',
    },
    {
      label: 'Insta360 X6 official launch announcement',
      href: 'https://www.insta360.com/blog/insta360-x6-launch.html',
    },
    {
      label: 'Insta360 X5 official specifications and product information',
      href: 'https://www.insta360.com/product/insta360-x5',
    },
  ],
} satisfies ComparisonArticleData;

const PATH = '/best/360-cameras/compare/insta360-x6-vs-x5';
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

export default function Insta360X6VsX5Page() {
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
