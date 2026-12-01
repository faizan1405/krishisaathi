import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Droplets, Layers, Sprout } from 'lucide-react';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';

gsap.registerPlugin(ScrollTrigger);

export function Underground3D({
  lang,
  onSelectRootCare,
}: {
  lang: Lang;
  onSelectRootCare: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [depthCm, setDepthCm] = useState(12);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;

    const ctx = gsap.context(() => {
      if (!shouldReduceMotion) {
        gsap.fromTo(
          img,
          { scale: 1.14, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              onUpdate: (self) => {
                setDepthCm(Math.round(5 + self.progress * 40));
              },
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="underground-world"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1D130D] py-24 text-[#FAF7F0] lg:py-32"
    >
      {/* Full-bleed photorealistic underground soil & branching roots macro photography */}
      <img
        ref={imgRef}
        src="/images/underground-soil-roots.jpg"
        alt="Photorealistic underground soil cross-section with branching roots and moisture droplets"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A100A]/92 via-[#1A100A]/70 to-[#1A100A]/25" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2AE46]/35 bg-[#1A100A]/60 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#F7D27A] backdrop-blur-md">
            <Layers className="h-3.5 w-3.5" />
            {t(UI_STRINGS.chapters.c2Label, lang)}
          </span>

          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[#FAF7F0] sm:text-5xl">
            {t(UI_STRINGS.chapters.c2Title, lang)}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#E7DEC9]/95 sm:text-base">
            {t(UI_STRINGS.chapters.c2Desc, lang)}
          </p>

          {/* Soil telemetry readout */}
          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/15 bg-[#1A100A]/65 p-3.5 backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#E2AE46]">
                <Layers className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Soil Depth' : 'मिट्टी की गहराई'}</span>
              </div>
              <p className="mt-1 font-mono text-lg font-bold text-white">-{depthCm} cm</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#1A100A]/65 p-3.5 backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#7AD1FF]">
                <Droplets className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Moisture' : 'नमी'}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-white">
                {lang === 'en' ? 'Active Zone' : 'सक्रिय क्षेत्र'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#1A100A]/65 p-3.5 backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#7FE09A]">
                <Sprout className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Rhizosphere' : 'जड़ क्षेत्र'}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-white">
                {lang === 'en' ? 'Root Care' : 'जड़ पोषण'}
              </p>
            </div>
          </div>

          <button
            onClick={onSelectRootCare}
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E2AE46] px-6 py-3.5 text-sm font-bold text-[#112218] shadow-gold-glow transition hover:bg-[#F0BE59]"
          >
            <span>{t(UI_STRINGS.chapters.c2Cta, lang)}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
