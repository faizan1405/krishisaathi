import { useMemo, useState } from 'react';
import { SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import {
  CATEGORIES,
  CROPS,
  PRODUCTS,
  calcDiscountPercent,
  type CategoryId,
  type CropId,
  type Product,
} from '@/data/products';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';
import { Navbar } from '@/components/Navbar';
import { HeroWelcome3D } from '@/components/three/HeroWelcome3D';
import { Underground3D } from '@/components/three/Underground3D';
import { ProductShowcase3D } from '@/components/three/ProductShowcase3D';
import { SeedToHarvest3D } from '@/components/three/SeedToHarvest3D';
import { PromoBanners } from '@/components/PromoBanners';
import { ProductCard } from '@/components/ProductCard';
import {
  CartDrawer,
  ProductDetailModal,
  UtilityModal,
  type CartItem,
  type PreviewOrder,
} from '@/components/EcommerceModals';
import { BrandSections } from '@/components/BrandSections';

/** Real crop-specific photography replacing generic crop icons */
const CROP_PHOTOS: Record<CropId, string> = {
  wheat: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80',
  paddy: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=700&q=80',
  cotton: 'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=700&q=80',
  sugarcane: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=700&q=80',
  vegetables: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=700&q=80',
  fruits: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=80',
  pulses: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80',
  oilseeds: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=80',
};

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedCrop, setSelectedCrop] = useState<CropId | 'all'>('all');
  const [collectionTab, setCollectionTab] = useState<'all' | 'bestseller' | 'offer' | 'new'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'discount'>(
    'featured'
  );

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<PreviewOrder[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [utilityMode, setUtilityMode] = useState<'tracking' | 'wishlist' | 'account' | null>(null);

  const scrollToCatalog = () => {
    document.getElementById('complete-catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategoryFromBanner = (
    cat: CategoryId | 'all',
    badge?: 'offer' | 'new'
  ) => {
    setSelectedCategory(cat);
    setSelectedCrop('all');
    setCollectionTab(badge ?? 'all');
    scrollToCatalog();
  };

  const handleAddToCart = (product: Product, packIndex: number, qty: number) => {
    if (product.regulatoryRestricted) return;
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.packIndex === packIndex
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { product, packIndex, qty }];
    });
    setCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string, packIndex: number) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.packIndex === packIndex))
    );
  };

  const handlePlacePreviewOrder = (customerName: string, location: string): PreviewOrder => {
    const total = cart.reduce(
      (sum, item) => sum + item.product.packVariants[item.packIndex].price * item.qty,
      0
    );
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const order: PreviewOrder = {
      id: `KS-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      customerName,
      location,
      total,
      itemCount,
      status: 'Confirmed (Preview)',
      createdAt: new Date().toLocaleDateString(),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedCrop !== 'all' && !p.crops.includes(selectedCrop)) return false;
      if (collectionTab === 'bestseller' && !(p.featured || p.badge === 'bestseller')) return false;
      if (
        collectionTab === 'offer' &&
        !(p.badge === 'offer' || calcDiscountPercent(p.packVariants[0].mrp, p.packVariants[0].price) >= 21)
      ) {
        return false;
      }
      if (collectionTab === 'new' && p.badge !== 'new') return false;
      if (q) {
        const hay = `${p.name.en} ${p.name.hi} ${p.composition.en} ${p.composition.hi} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const aV = a.packVariants[0];
      const bV = b.packVariants[0];
      if (sortBy === 'price-asc') return aV.price - bV.price;
      if (sortBy === 'price-desc') return bV.price - aV.price;
      if (sortBy === 'discount') {
        return calcDiscountPercent(bV.mrp, bV.price) - calcDiscountPercent(aV.mrp, aV.price);
      }
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [searchQuery, selectedCategory, selectedCrop, collectionTab, sortBy]);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const tabs: Array<{ id: 'all' | 'bestseller' | 'offer' | 'new'; en: string; hi: string }> = [
    { id: 'all', en: 'All Formulations', hi: 'सभी उत्पाद' },
    { id: 'bestseller', en: 'Best Sellers', hi: 'सर्वाधिक बिकने वाले' },
    { id: 'offer', en: 'Catalogue Offers', hi: 'विशेष ऑफ़र' },
    { id: 'new', en: 'New Arrivals', hi: 'नए उत्पाद' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#111E16]">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim()) {
            document.getElementById('complete-catalog')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setUtilityMode('wishlist')}
        onOpenAccount={() => setUtilityMode('account')}
        onOpenTracking={() => setUtilityMode('tracking')}
      />

      <main>
        {/* 1. Monumental Full-Bleed Hero */}
        <HeroWelcome3D lang={lang} onExplore={scrollToCatalog} />

        {/* 2. Editorial Promotional Banners */}
        <PromoBanners lang={lang} onSelectCategory={handleSelectCategoryFromBanner} />

        {/* 3. Photographic Crop-Specific Navigation (Zero Generic Icons) */}
        <section id="shop-by-crop" className="border-y border-[#111E16]/10 bg-[#F2EFE8] py-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-architect text-[11px] uppercase tracking-[0.24em] text-[#B87D2B]">
                  {lang === 'en' ? 'Crop-Specific Nutrition' : 'फसल-विशिष्ट पोषण'}
                </span>
                <h2 className="font-editorial mt-2 text-4xl font-normal tracking-tight text-[#111E16] sm:text-5xl">
                  {t(UI_STRINGS.sections.shopByCrop, lang)}
                </h2>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-[#52665A]">
                {t(UI_STRINGS.sections.shopByCropSub, lang)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {CROPS.map((crop) => (
                <button
                  key={crop.id}
                  onClick={() => {
                    setSelectedCrop(crop.id);
                    setSelectedCategory('all');
                    setCollectionTab('all');
                    scrollToCatalog();
                  }}
                  className="group relative h-52 cursor-pointer overflow-hidden bg-[#111E16] text-left"
                >
                  <img
                    src={CROP_PHOTOS[crop.id]}
                    alt={crop.name.en}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-85 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1C12]/85 via-[#0B1C12]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-[#F8F6F1]">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-[#E5B85B]">
                        {t(crop.season, lang)}
                      </span>
                      <span className="mt-0.5 block text-base font-semibold">
                        {t(crop.name, lang)}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#E5B85B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Unified Interactive Storefront (Zero Repetitive Grids) */}
        <section id="complete-catalog" className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#111E16]/12 pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-architect text-[11px] uppercase tracking-[0.24em] text-[#2E7D43]">
                {lang === 'en' ? 'Plant Care House Catalogue' : 'प्लांट केयर हाउस कैटलॉग'}
              </span>
              <h2 className="font-editorial mt-2 text-4xl font-normal tracking-tight text-[#111E16] sm:text-5xl">
                {t(UI_STRINGS.sections.completeCatalog, lang)}
              </h2>
            </div>

            {/* Architectural Collection Tabs */}
            <div className="flex flex-wrap items-center gap-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setCollectionTab(tab.id)}
                  className={`cursor-pointer pb-1 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                    collectionTab === tab.id
                      ? 'border-b-2 border-[#111E16] text-[#111E16]'
                      : 'text-[#6B7A70] hover:text-[#111E16]'
                  }`}
                >
                  {lang === 'en' ? tab.en : tab.hi}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter + Sort Bar */}
          <div className="mt-6 mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`shrink-0 cursor-pointer border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                  selectedCategory === 'all'
                    ? 'border-[#111E16] bg-[#111E16] text-[#F8F6F1]'
                    : 'border-[#111E16]/15 bg-transparent text-[#2F4538] hover:border-[#111E16]/45'
                }`}
              >
                {t(UI_STRINGS.product.allCategories, lang)}
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`shrink-0 cursor-pointer border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                    selectedCategory === c.id
                      ? 'border-[#111E16] bg-[#111E16] text-[#F8F6F1]'
                      : 'border-[#111E16]/15 bg-transparent text-[#2F4538] hover:border-[#111E16]/45'
                  }`}
                >
                  {t(c.name, lang)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 border border-[#111E16]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#111E16]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#2E7D43]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-transparent outline-none"
              >
                <option value="featured">{t(UI_STRINGS.product.sortFeatured, lang)}</option>
                <option value="price-asc">{t(UI_STRINGS.product.sortPriceLow, lang)}</option>
                <option value="price-desc">{t(UI_STRINGS.product.sortPriceHigh, lang)}</option>
                <option value="discount">{t(UI_STRINGS.product.sortDiscount, lang)}</option>
              </select>
            </div>
          </div>

          {selectedCrop !== 'all' && (
            <div className="mb-8 flex items-center gap-3 text-xs">
              <span className="bg-[#111E16] px-3 py-1.5 font-semibold text-[#F8F6F1]">
                {lang === 'en' ? 'Crop:' : 'फसल:'}{' '}
                {t(CROPS.find((c) => c.id === selectedCrop)!.name, lang)}
              </span>
              <button
                onClick={() => setSelectedCrop('all')}
                className="cursor-pointer font-semibold uppercase tracking-wider text-[#7A2F22] underline"
              >
                {lang === 'en' ? 'Clear Filter' : 'फ़िल्टर हटाएँ'}
              </button>
            </div>
          )}

          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                lang={lang}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddToCart}
                onOpenDetail={setDetailProduct}
              />
            ))}
          </div>
        </section>

        {/* 5. Underground Soil Cross-Section */}
        <Underground3D
          lang={lang}
          onSelectRootCare={() => handleSelectCategoryFromBanner('root-care')}
        />

        {/* 6. Packaging Atelier Showcase */}
        <ProductShowcase3D lang={lang} />

        {/* 7. Seed-to-Harvest Scroll Crossfade */}
        <SeedToHarvest3D lang={lang} />

        {/* 8. About KrishiSaathi, WhatsApp Agronomy Desk, FAQs & Footer */}
        <BrandSections lang={lang} />
      </main>

      <ProductDetailModal
        product={detailProduct}
        lang={lang}
        onClose={() => setDetailProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        lang={lang}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={handleRemoveFromCart}
        onPlacePreviewOrder={handlePlacePreviewOrder}
      />

      <UtilityModal
        mode={utilityMode}
        lang={lang}
        orders={orders}
        wishlistProducts={wishlistProducts}
        onClose={() => setUtilityMode(null)}
        onSelectProduct={setDetailProduct}
      />
    </div>
  );
}

export default App;
