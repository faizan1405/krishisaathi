import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Layers } from 'lucide-react';
import { t, type Lang } from '@/i18n/translations';

gsap.registerPlugin(ScrollTrigger);

const GROWTH_STAGES = [
  {
    day: { en: 'DAY 01–05 • GERMINATION', hi: 'दिन 01–05 • अंकुरण' },
    title: {
      en: 'A single seed awakens in warm, living soil.',
      hi: 'गर्म, जीवंत मिट्टी में एक बीज अंकुरित होता है।',
    },
    desc: {
      en: 'Moisture softens the seed coat as the primary radicle reaches downward into nutrient-rich humus.',
      hi: 'नमी बीज के आवरण को नरम करती है और प्राथमिक जड़ पोषक ह्यूमस में नीचे की ओर बढ़ती है।',
    },
    image: '/images/seed-to-plant-growth.jpg',
  },
  {
    day: { en: 'DAY 06–18 • ROOT NETWORK', hi: 'दिन 06–18 • जड़ विकास' },
    title: {
      en: 'Branching roots weave through moisture & minerals.',
      hi: 'फैलती जड़ें नमी और खनिजों को सोखती हैं।',
    },
    desc: {
      en: 'Mycorrhizal networks expand the rhizosphere, unlocking phosphorus, zinc, and deep soil hydration.',
      hi: 'माइकोराइजा नेटवर्क जड़ क्षेत्र का विस्तार करता है, जिससे फॉस्फोरस, जिंक और गहरी नमी मिलती है।',
    },
    image: '/images/underground-soil-roots.jpg',
  },
  {
    day: { en: 'DAY 19–35 • VEGETATIVE CANOPY', hi: 'दिन 19–35 • वानस्पतिक विकास' },
    title: {
      en: 'Dew-kissed leaves unfurl into morning sunlight.',
      hi: 'ओस से भीगी पत्तियाँ सुबह की धूप में खुलती हैं।',
    },
    desc: {
      en: 'Balanced NPK and chelated micronutrients fuel vigorous chlorophyll synthesis and sturdy stems.',
      hi: 'संतुलित एनपीके और सूक्ष्म पोषक तत्व स्वस्थ पत्तियों और मजबूत तने का निर्माण करते हैं।',
    },
    image: '/images/plant-nutrition-banner.jpg',
  },
  {
    day: { en: 'DAY 36–60 • GOLDEN HARVEST', hi: 'दिन 36–60 • सुनहरी फसल' },
    title: {
      en: 'From root strength to a thriving, golden harvest.',
      hi: 'जड़ की मजबूती से समृद्ध, सुनहरी फसल तक।',
    },
    desc: {
      en: 'Every stage of growth—from seed to mature grain—supported by KrishiSaathi’s label-verified care.',
      hi: 'बीज से परिपक्व फसल तक हर चरण में कृषिसाथी की प्रमाणित देखभाल।',
    },
    image: '/images/golden-harvest.jpg',
  },
];

export function Underground3D({
  lang,
  onSelectRootCare,
}: {
  lang: Lang;
  onSelectRootCare: () => void;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = Math.min(
            GROWTH_STAGES.length - 1,
            Math.floor(p * GROWTH_STAGES.length)
          );
          setActiveIdx(idx);

          if (!shouldReduceMotion) {
            imgRefs.current.forEach((img, i) => {
              if (!img) return;
              // Cinematic slow zoom & subtle vertical pan per stage
              const stageStart = i / GROWTH_STAGES.length;
              const localP = Math.max(0, Math.min(1, (p - stageStart) * GROWTH_STAGES.length));
              const scale = 1.02 + localP * 0.1;
              const y = (localP - 0.5) * -24;
              img.style.transform = `scale(${scale}) translate3d(0, ${y}px, 0)`;
            });
          }
        },
      });
    }, container);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const stage = GROWTH_STAGES[activeIdx];

  return (
    <section
      id="underground-world"
      ref={containerRef}
      className="relative h-[280vh] w-full bg-[#140C08] text-[#FAF7F0]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Cinematic Multi-Stage Background Sequence */}
        {GROWTH_STAGES.map((item, idx) => (
          <img
            key={item.image}
            ref={(el) => {
              imgRefs.current[idx] = el;
            }}
            src={item.image}
            alt={item.title.en}
            loading="lazy"
            decoding="async"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
              idx === activeIdx ? 'opacity-90' : 'opacity-0'
            }`}
          />
        ))}

        {/* Editorial Scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120B07]/90 via-[#120B07]/55 to-transparent md:w-[70%]" />

        {/* Foreground Editorial Copy */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E2AE46]/40 bg-[#140C08]/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#F7D27A] backdrop-blur-md">
              <Layers className="h-3.5 w-3.5" />
              {t(stage.day, lang)}
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#FAF7F0] sm:text-5xl">
              {t(stage.title, lang)}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#E7DEC9]/95 sm:text-base">
              {t(stage.desc, lang)}
            </p>

            <button
              onClick={onSelectRootCare}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E2AE46] px-6 py-3.5 text-sm font-bold text-[#112218] shadow-gold-glow transition hover:bg-[#F0BE59]"
            >
              <span>
                {lang === 'en' ? 'Explore Root & Soil Care' : 'जड़ और मिट्टी पोषण देखें'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
