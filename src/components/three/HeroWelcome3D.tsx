import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';

gsap.registerPlugin(ScrollTrigger);

export function HeroWelcome3D({
  lang,
  onExplore,
}: {
  lang: Lang;
  onExplore: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const section = sectionRef.current;
    const bg = bgRef.current;
    const title = titleRef.current;
    if (!section || !bg) return;

    const ctx = gsap.context(() => {
      gsap.to(bg, {
        yPercent: 16,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      if (title) {
        gsap.to(title, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="hero-journey"
      ref={sectionRef}
      className="relative flex min-h-[90vh] w-full flex-col justify-between overflow-hidden bg-[#0F2418] text-[#F8F6F1]"
    >
      {/* Full-bleed golden sunrise terraced Indian farmland */}
      <img
        ref={bgRef}
        src="/images/hero-sunrise-fields.jpg"
        alt="Golden sunrise over lush emerald-green Indian agricultural fields"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center"
      />

      {/* Cinematic editorial vignette — keeps the sunrise radiant while grounding typography */}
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
        className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12"
      >
        <p className="font-architect text-[11px] uppercase tracking-[0.26em] text-[#E5B85B]">
          {lang === 'en' ? 'From Soil to Harvest' : 'मिट्टी से फसल तक'}
        </p>

        <h1 className="font-editorial mt-4 max-w-5xl text-[clamp(2.85rem,7.8vw,6.8rem)] font-light leading-[0.96] tracking-[-0.025em] text-[#F8F6F1]">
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

      {/* Bottom Architectural Hairline Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#0B1C12]/40 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1400px] grid-cols-3 divide-x divide-white/15 px-5 py-4 text-[11px] text-[#E6DFD1]/90 sm:px-8 lg:px-12">
          <div className="pr-4">
            <span className="font-architect block text-xs font-semibold text-[#E5B85B]">01</span>
            <span className="mt-0.5 block truncate">
              {lang === 'en' ? 'Label-Verified Formulations' : 'लेबल-सत्यापित उत्पाद'}
            </span>
          </div>
          <div className="px-4">
            <span className="font-architect block text-xs font-semibold text-[#E5B85B]">02</span>
            <span className="mt-0.5 block truncate">
              {lang === 'en' ? 'Crop-Specific Nutrition' : 'फसल-विशिष्ट पोषण'}
            </span>
          </div>
          <div className="pl-4">
            <span className="font-architect block text-xs font-semibold text-[#E5B85B]">03</span>
            <span className="mt-0.5 block truncate">
              {lang === 'en' ? 'Hindi & English Advisory' : 'हिंदी व अंग्रेजी सलाह'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
