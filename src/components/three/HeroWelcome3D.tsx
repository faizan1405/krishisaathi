import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';

gsap.registerPlugin(ScrollTrigger);

const HERO_SCENES = [
  {
    eyebrow: { en: 'ACT 01 • DAWN OVER LIVING SOIL', hi: 'अध्याय 01 • भोर और जीवंत मिट्टी' },
    image: '/images/hero-sunrise-fields.jpg',
    alt: 'Golden sunrise over lush emerald-green Indian agricultural fields',
  },
  {
    eyebrow: { en: 'ACT 02 • THRIVING CROP CANOPY', hi: 'अध्याय 02 • स्वस्थ फसल विकास' },
    image: '/images/indian-crops-editorial.jpg',
    alt: 'Indian farmer inspecting healthy green crops in morning sunlight',
  },
  {
    eyebrow: { en: 'ACT 03 • GOLDEN HARVEST', hi: 'अध्याय 03 • सुनहरी फसल' },
    image: '/images/golden-harvest.jpg',
    alt: 'Golden Indian harvest field at sunset',
  },
];

export function HeroWelcome3D({
  lang,
  onExplore,
}: {
  lang: Lang;
  onExplore: () => void;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const titleRef = useRef<HTMLDivElement>(null);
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
          const idx = Math.min(HERO_SCENES.length - 1, Math.floor(p * HERO_SCENES.length));
          setActiveIdx(idx);

          if (!shouldReduceMotion) {
            imgRefs.current.forEach((img, i) => {
              if (!img) return;
              const stageStart = i / HERO_SCENES.length;
              const localP = Math.max(0, Math.min(1, (p - stageStart) * HERO_SCENES.length));
              const scale = 1.03 + localP * 0.09;
              const y = (localP - 0.5) * -22;
              img.style.transform = `scale(${scale}) translate3d(0, ${y}px, 0)`;
            });
          }
        },
      });
    }, container);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const currentScene = HERO_SCENES[activeIdx];

  return (
    <section
      id="hero-journey"
      ref={containerRef}
      className="relative h-[240vh] w-full bg-[#0F2418] text-[#F8F6F1]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
        {/* Cinematic Multi-Stage Background Sequence */}
        {HERO_SCENES.map((scene, idx) => (
          <img
            key={scene.image}
            ref={(el) => {
              imgRefs.current[idx] = el;
            }}
            src={scene.image}
            alt={scene.alt}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
              idx === activeIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Cinematic editorial vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1C12]/90 via-[#0F2418]/35 to-[#0B1C12]/30" />

        {/* Top Editorial Provenance Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pt-8 text-[11px] uppercase tracking-[0.22em] text-[#E6DFD1]/85 sm:px-8 lg:px-12">
          <span>Agrotix Bio Harvest Pvt Ltd</span>
          <span className="hidden sm:inline">
            {lang === 'en' ? 'Plant Care House • India' : 'प्लांट केयर हाउस • भारत'}
          </span>
        </div>

        {/* Monumental Editorial Centerpiece */}
        <div
          ref={titleRef}
          className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12"
        >
          <p className="font-architect text-[11px] uppercase tracking-[0.26em] text-[#E5B85B]">
            {t(currentScene.eyebrow, lang)}
          </p>

          <h1 className="font-editorial mt-4 max-w-5xl text-[2.25rem] font-light leading-[1.02] tracking-[-0.025em] text-[#F8F6F1] sm:text-6xl lg:text-[5.25rem]">
            {lang === 'en' ? (
              <>
                Nurturing India’s{' '}
                <em className="font-normal italic text-[#F0C86E]">living soil.</em>
              </>
            ) : (
              t(UI_STRINGS.hero.title, lang)
            )}
          </h1>

          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xl font-semibold tracking-wide text-[#F0C86E] sm:text-2xl">
                {UI_STRINGS.hero.hindiTagline}
              </p>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#E6DFD1]/90 sm:text-[15px]">
                {t(UI_STRINGS.hero.subtitle, lang)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onExplore}
                className="btn-sweep group inline-flex cursor-pointer items-center gap-3 bg-[#E5B85B] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0F2418] transition hover:bg-[#F0C86E]"
              >
                <span>{t(UI_STRINGS.hero.exploreBtn, lang)}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href="#underground-world"
                className="group inline-flex items-center gap-2 border border-white/30 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F6F1] backdrop-blur-xs transition hover:border-[#E5B85B] hover:text-[#E5B85B]"
              >
                <span>{lang === 'en' ? 'Begin Journey' : 'यात्रा शुरू करें'}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="h-6" />
      </div>
    </section>
  );
}
