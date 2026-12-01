import type { Product } from '@/data/products';
import type { Lang } from '@/i18n/translations';

/**
 * Architectural gallery product frame:
 * - Sharp editorial framing (no generic rounded-3xl boxes)
 * - Honest studio hover zoom + transparent "Illustrative Packaging" indicator
 * - Bilingual EN/HI Quick View slide-up bar
 */
export function ProductVisual({
  product,
  packSize,
  lang = 'en',
  compact = false,
}: {
  product: Product;
  packSize: string;
  lang?: Lang;
  compact?: boolean;
}) {
  const primarySrc =
    product.regulatoryRestricted && product.packagingType === 'bottle'
      ? '/images/product-crop-care-bottle.jpg'
      : product.packagingType === 'bottle'
        ? '/images/product-studio-bottle.jpg'
        : product.packagingType === 'bag'
          ? '/images/product-studio-bag.jpg'
          : '/images/product-studio-pouch.jpg';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#ECE8DF] ${
        compact ? 'h-48' : 'h-72'
      }`}
    >
      <img
        src={primarySrc}
        alt={product.name[lang]}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.06]"
      />

      {/* Subtle bottom gradient for pack-size legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F2418]/55 to-transparent" />

      {/* Pack size & illustrative packaging transparency micro-tag */}
      <div className="absolute bottom-3 left-3 flex items-center gap-2 transition-transform duration-300 group-hover:-translate-y-8">
        <span className="bg-[#0F2418] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F8F6F1]">
          {packSize}
        </span>
        <span className="bg-[#F8F6F1]/90 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-[#2F4538]">
          {lang === 'en' ? 'Illustrative' : 'प्रतीकात्मक'}
        </span>
      </div>

      {/* Sharp bilingual Quick View slide-up bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-[#111E16]/95 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F6F1] transition-transform duration-300 ease-out group-hover:translate-y-0">
        {lang === 'en' ? 'Quick View • Label & Usage' : 'त्वरित दृश्य • लेबल व उपयोग'}
      </div>
    </div>
  );
}
