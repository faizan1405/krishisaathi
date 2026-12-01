import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Heart, Plus, Minus, ShoppingBag, ShieldAlert } from 'lucide-react';
import { calcDiscountPercent, type Product } from '@/data/products';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  lang: Lang;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, packIndex: number, qty: number) => void;
  onOpenDetail: (product: Product) => void;
  index?: number;
}

export function ProductCard({
  product,
  lang,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOpenDetail,
  index = 0,
}: ProductCardProps) {
  const [packIdx, setPackIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const shouldReduceMotion = useReducedMotion();

  const variant = product.packVariants[packIdx] ?? product.packVariants[0];
  const discount = calcDiscountPercent(variant.mrp, variant.price);

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col border-b border-[#111E16]/12 pb-6 transition-colors hover:border-[#111E16]/35"
    >
      {/* Top image frame */}
      <div className="relative">
        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
          {discount > 0 && (
            <span className="bg-[#B87D2B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              -{discount}%
            </span>
          )}
          {product.regulatoryRestricted && (
            <span className="inline-flex items-center gap-1 bg-[#7A2F22] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
              <ShieldAlert className="h-3 w-3" />
              {lang === 'en' ? 'Advisory' : 'सलाह'}
            </span>
          )}
        </div>

        <button
          onClick={() => onToggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center transition ${
            isWishlisted
              ? 'bg-[#7A2F22] text-white'
              : 'bg-[#F8F6F1]/90 text-[#111E16] hover:bg-white'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <button
          onClick={() => onOpenDetail(product)}
          className="block w-full cursor-pointer text-left"
        >
          <ProductVisual product={product} packSize={variant.size} lang={lang} />
        </button>
      </div>

      {/* Product typography — crisp Plus Jakarta Sans (no repetitive serif!) */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <button onClick={() => onOpenDetail(product)} className="cursor-pointer text-left">
            <h3 className="text-[15px] font-semibold leading-snug text-[#111E16] transition-colors group-hover:text-[#2E7D43]">
              {t(product.name, lang)}
            </h3>
          </button>
          <div className="shrink-0 text-right">
            <span className="block text-[15px] font-bold tabular-nums text-[#111E16]">
              ₹{variant.price}
            </span>
            <span className="block text-[11px] tabular-nums text-[#6B7A70] line-through">
              ₹{variant.mrp}
            </span>
          </div>
        </div>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#52665A]">
          {t(product.composition, lang)}
        </p>

        {/* Minimal Pack Size Selector */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {product.packVariants.map((v, idx) => (
            <button
              key={v.size}
              onClick={() => setPackIdx(idx)}
              className={`cursor-pointer border px-2.5 py-1 text-[11px] font-medium transition ${
                idx === packIdx
                  ? 'border-[#111E16] bg-[#111E16] text-[#F8F6F1]'
                  : 'border-[#111E16]/15 bg-transparent text-[#2F4538] hover:border-[#111E16]/40'
              }`}
            >
              {v.size}
            </button>
          ))}
        </div>

        {/* Purchase / Advisory Row */}
        <div className="mt-auto pt-4">
          {product.regulatoryRestricted ? (
            <button
              onClick={() => onOpenDetail(product)}
              className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#7A2F22]/40 bg-transparent px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A2F22] transition hover:bg-[#7A2F22] hover:text-white"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>{t(UI_STRINGS.product.advisoryOnly, lang)}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex items-center border border-[#111E16]/15 bg-white">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-8 cursor-pointer items-center justify-center text-[#111E16] hover:bg-[#F3EFE6]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-7 text-center text-xs font-semibold tabular-nums text-[#111E16]">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="flex h-9 w-8 cursor-pointer items-center justify-center text-[#111E16] hover:bg-[#F3EFE6]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
              <button
                onClick={() => onAddToCart(product, packIdx, qty)}
                className="btn-sweep flex flex-1 cursor-pointer items-center justify-center gap-2 bg-[#111E16] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F8F6F1] transition hover:bg-[#1C4F34]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{t(UI_STRINGS.product.addToCart, lang)}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
