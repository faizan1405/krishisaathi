import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CheckCircle2, PackageCheck } from 'lucide-react';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';

const SHOWCASE_ITEMS = [
  {
    id: 'collection',
    image: '/images/product-collection-stone.jpg',
    label: { en: 'Complete Plant Care Trio', hi: 'संपूर्ण पादप देखभाल संग्रह' },
    desc: {
      en: 'Cohesive UV-protected bottles, moisture-barrier pouches, and woven organic bags crafted for Indian field conditions.',
      hi: 'भारतीय खेतों की परिस्थितियों के लिए निर्मित यूवी-सुरक्षित बोतलें, नमी-रोधी पाउच और मजबूत जैविक बैग।',
    },
  },
  {
    id: 'bottle',
    image: '/images/product-studio-bottle.jpg',
    label: { en: 'HDPE Liquid Bio-Nutrition', hi: 'HDPE तरल जैव-पोषण बोतल' },
    desc: {
      en: 'Tamper-evident HDPE bottle with precision cap for seaweed extracts, amino acids, and liquid plant nutrition.',
      hi: 'समुद्री शैवाल अर्क, अमीनो एसिड और तरल पादप पोषण के लिए सटीक ढक्कन वाली टैम्पर-एविडेंट बोतल।',
    },
  },
  {
    id: 'pouch',
    image: '/images/product-studio-pouch.jpg',
    label: { en: 'Moisture-Barrier Pouches', hi: 'नमी-रोधी मल्टी-लेयर पाउच' },
    desc: {
      en: 'Multi-layer laminated stand-up pouches keeping 100% water-soluble NPK and chelated micronutrients free-flowing.',
      hi: '100% जल में घुलनशील एनपीके और चिलेटेड सूक्ष्म पोषक तत्वों को सुरक्षित रखने वाले मल्टी-लेयर पाउच।',
    },
  },
  {
    id: 'bag',
    image: '/images/product-studio-bag.jpg',
    label: { en: 'Heavy-Duty Organic Bags', hi: 'मजबूत जैविक उर्वरक बैग' },
    desc: {
      en: 'Durable woven bags engineered for mycorrhizal granules, neem cake, and soil conditioning formulations.',
      hi: 'माइकोराइजा दानेदार, नीम खली और मिट्टी सुधारक उत्पादों के लिए टिकाऊ बैग।',
    },
  },
];

export function ProductShowcase3D({ lang }: { lang: Lang }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeItem = SHOWCASE_ITEMS[activeIdx];

  const specs = [
    {
      en: 'Tamper-evident HDPE bottles with UV protection',
      hi: 'यूवी सुरक्षा के साथ टैम्पर-एविडेंट HDPE बोतलें',
    },
    {
      en: 'Moisture-barrier multi-layer pouches for water-soluble NPK',
      hi: 'जल में घुलनशील एनपीके के लिए नमी-रोधी मल्टी-लेयर पाउच',
    },
    {
      en: 'Heavy-duty woven bags for soil & root care granules',
      hi: 'मिट्टी और जड़ देखभाल दानेदार उत्पादों के लिए मजबूत बैग',
    },
  ];

  return (
    <section
      id="product-showcase-3d"
      className="bg-[#F3EDE0] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Details */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#143A26]/15 bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#143A26]">
              <PackageCheck className="h-3.5 w-3.5 text-[#C8922A]" />
              {t(UI_STRINGS.chapters.c4Label, lang)}
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#112218] sm:text-5xl">
              {t(UI_STRINGS.chapters.c4Title, lang)}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#2F4538] sm:text-base">
              {t(activeItem.desc, lang)}
            </p>

            {/* Interactive Packaging Switcher */}
            <div className="mt-6 flex flex-wrap gap-2">
              {SHOWCASE_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                    idx === activeIdx
                      ? 'bg-[#143A26] text-[#FAF7F0] shadow-sm'
                      : 'border border-[#143A26]/15 bg-white text-[#2F4538] hover:bg-[#FAF7F0]'
                  }`}
                >
                  {t(item.label, lang)}
                </button>
              ))}
            </div>

            <ul className="mt-7 space-y-2.5 border-t border-[#143A26]/10 pt-6">
              {specs.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#112218]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D43]" />
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Photorealistic Studio Presentation */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#143A26]/10 bg-white p-3 shadow-premium">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.5rem] bg-[#FAF7F0]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.label.en}
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#112218]/60 via-transparent to-transparent p-5">
                  <p className="font-display text-lg font-bold text-white">
                    {t(activeItem.label, lang)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
