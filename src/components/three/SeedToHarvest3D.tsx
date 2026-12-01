import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { Sun, Sprout } from 'lucide-react';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';

gsap.registerPlugin(ScrollTrigger);

export function SeedToHarvest3D({ lang }: { lang: Lang }) {
  const containerRef = useRef<HTMLElement>(null);
  const seedImgRef = useRef<HTMLImageElement>(null);
  const harvestImgRef = useRef<HTMLImageElement>(null);
  const [phase, setPhase] = useState<'seed' | 'harvest'>('seed');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          setPhase(self.progress >= 0.5 ? 'harvest' : 'seed');
          if (!shouldReduceMotion && seedImgRef.current && harvestImgRef.current) {
            const p = self.progress;
            seedImgRef.current.style.transform = `scale(${1 + p * 0.1})`;
            harvestImgRef.current.style.transform = `scale(${1.12 - p * 0.1})`;
          }
        },
      });
    }, el);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="seed-to-harvest"
      ref={containerRef}
      className="relative h-[190vh] w-full bg-[#143A26]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Stage 1: Photorealistic Seed Germination & Sprouting Seedling */}
        <img
          ref={seedImgRef}
          src="/images/seed-to-plant-growth.jpg"
          alt="Photorealistic sprouting crop seedling in fertile soil"
          loading="lazy"
          decoding="async"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            phase === 'seed' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Stage 2: Photorealistic Golden Harvest Fields */}
        <img
          ref={harvestImgRef}
          src="/images/golden-harvest.jpg"
          alt="Golden Indian harvest field at sunset"
          loading="lazy"
          decoding="async"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            phase === 'harvest' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Editorial legibility scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F2619]/88 via-[#0F2619]/55 to-transparent md:w-[68%]" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            {phase === 'seed' ? (
              <>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F0]/25 bg-[#0F2619]/65 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#9EE8B2] backdrop-blur-md">
                  <Sprout className="h-3.5 w-3.5" />
                  {t(UI_STRINGS.chapters.c3Label, lang)}
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#FAF7F0] sm:text-5xl">
                  {t(UI_STRINGS.chapters.c3Title, lang)}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#EFE9DC]/90 sm:text-base">
                  {t(UI_STRINGS.chapters.c3Desc, lang)}
                </p>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E2AE46]/40 bg-[#1A1206]/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#F7D27A] backdrop-blur-md">
                  <Sun className="h-3.5 w-3.5 text-[#E2AE46]" />
                  {t(UI_STRINGS.chapters.c5Label, lang)}
                </span>
                <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-[#FAF7F0] sm:text-6xl">
                  {t(UI_STRINGS.chapters.c5Title, lang)}
                </h2>
                <p className="mt-3 text-xl font-bold text-[#F0C45C] sm:text-2xl">
                  {UI_STRINGS.chapters.c5Tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#EFE9DC]/92 sm:text-base">
                  {t(UI_STRINGS.chapters.c5Desc, lang)}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
