import { useState } from 'react';
import {
  X,
  ShoppingBag,
  ShieldAlert,
  CheckCircle2,
  Trash2,
  Truck,
  Heart,
  User,
  MessageCircle,
  Package,
} from 'lucide-react';
import { calcDiscountPercent, CROPS, type Product } from '@/data/products';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  product: Product;
  packIndex: number;
  qty: number;
}

export interface PreviewOrder {
  id: string;
  customerName: string;
  location: string;
  total: number;
  itemCount: number;
  status: 'Confirmed (Preview)' | 'Packed at Plant Care House' | 'Dispatched';
  createdAt: string;
}

export function ProductDetailModal({
  product,
  lang,
  onClose,
  onAddToCart,
}: {
  product: Product | null;
  lang: Lang;
  onClose: () => void;
  onAddToCart: (product: Product, packIndex: number, qty: number) => void;
}) {
  const [packIdx, setPackIdx] = useState(0);
  const [advisorySent, setAdvisorySent] = useState(false);

  if (!product) return null;
  const variant = product.packVariants[packIdx] ?? product.packVariants[0];
  const discount = calcDiscountPercent(variant.mrp, variant.price);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2417]/65 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#FAF7F0] p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#112218] shadow-sm hover:bg-[#F3EDE0]"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <ProductVisual product={product} packSize={variant.size} />
            <div className="mt-4 rounded-2xl border border-[#143A26]/10 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D43]">
                {t(UI_STRINGS.product.crops, lang)}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.crops.map((cid) => {
                  const crop = CROPS.find((c) => c.id === cid);
                  return crop ? (
                    <span
                      key={cid}
                      className="rounded-full bg-[#F1F5EE] px-2.5 py-1 text-xs font-semibold text-[#143A26]"
                    >
                      {t(crop.name, lang)}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C8922A]">
              SKU: {product.sku}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#112218]">
              {t(product.name, lang)}
            </h3>
            <p className="mt-1 text-sm text-[#52665A]">{t(product.subtitle, lang)}</p>

            {/* Pack selector */}
            <div className="mt-4">
              <p className="text-xs font-bold text-[#112218]">
                {t(UI_STRINGS.product.packSize, lang)}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.packVariants.map((v, idx) => (
                  <button
                    key={v.size}
                    onClick={() => setPackIdx(idx)}
                    className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      idx === packIdx
                        ? 'bg-[#143A26] text-[#FAF7F0]'
                        : 'border border-[#143A26]/15 bg-white text-[#112218]'
                    }`}
                  >
                    {v.size} — ₹{v.price}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-3xl font-extrabold text-[#112218]">₹{variant.price}</span>
              <span className="text-sm text-[#52665A] line-through">
                {t(UI_STRINGS.product.mrp, lang)} ₹{variant.mrp}
              </span>
              {discount > 0 && (
                <span className="rounded-full bg-[#C8922A] px-2.5 py-0.5 text-xs font-bold text-white">
                  {discount}% {t(UI_STRINGS.product.off, lang)}
                </span>
              )}
            </div>

            {/* Composition & Usage */}
            <div className="mt-4 space-y-3 rounded-2xl bg-white p-4 text-xs leading-relaxed text-[#2F4538]">
              <div>
                <span className="font-bold text-[#112218]">
                  {t(UI_STRINGS.product.composition, lang)}:{' '}
                </span>
                {t(product.composition, lang)}
              </div>
              <div>
                <span className="font-bold text-[#112218]">
                  {t(UI_STRINGS.product.usage, lang)}:{' '}
                </span>
                {t(product.usage, lang)}
              </div>
              <div className="rounded-xl bg-[#FDF5F3] p-2.5 text-[#7A2F22]">
                <span className="font-bold">{t(UI_STRINGS.product.safety, lang)}: </span>
                {t(product.safetyNote, lang)}
              </div>
            </div>

            {/* Action */}
            <div className="mt-5">
              {product.regulatoryRestricted ? (
                <div className="space-y-2.5">
                  <div className="flex items-start gap-2 rounded-2xl border border-[#8B3A2B]/25 bg-[#FDF5F3] p-3 text-xs text-[#8B3A2B]">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{t(UI_STRINGS.product.restrictedNote, lang)}</span>
                  </div>
                  {advisorySent ? (
                    <div className="flex items-center gap-2 rounded-full bg-[#E7F3E9] px-4 py-3 text-xs font-bold text-[#143A26]">
                      <CheckCircle2 className="h-4 w-4 text-[#2E7D43]" />
                      <span>
                        {lang === 'en'
                          ? 'Advisory request logged! Our agronomist will contact you.'
                          : 'सलाह अनुरोध दर्ज हो गया! हमारे कृषि विशेषज्ञ आपसे संपर्क करेंगे।'}
                      </span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setAdvisorySent(true)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8B3A2B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#722E21]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{t(UI_STRINGS.product.advisoryOnly, lang)}</span>
                    </button>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => {
                    onAddToCart(product, packIdx, 1);
                    onClose();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#143A26] px-6 py-3.5 text-sm font-bold text-[#FAF7F0] shadow-md transition hover:bg-[#1C4F34]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t(UI_STRINGS.product.addToCart, lang)}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CartDrawer({
  open,
  lang,
  items,
  onClose,
  onRemove,
  onPlacePreviewOrder,
}: {
  open: boolean;
  lang: Lang;
  items: CartItem[];
  onClose: () => void;
  onRemove: (productId: string, packIndex: number) => void;
  onPlacePreviewOrder: (name: string, location: string) => PreviewOrder;
}) {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [placedOrder, setPlacedOrder] = useState<PreviewOrder | null>(null);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.packVariants[item.packIndex].price * item.qty,
    0
  );
  const totalMrp = items.reduce(
    (sum, item) => sum + item.product.packVariants[item.packIndex].mrp * item.qty,
    0
  );
  const savings = Math.max(0, totalMrp - subtotal);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const order = onPlacePreviewOrder(name || 'Kisan Partner', location || 'India');
    setPlacedOrder(order);
    setCheckoutMode(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0C2417]/60 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FAF7F0] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#143A26]/10 px-6 py-4">
          <h3 className="font-display text-xl font-bold text-[#112218]">
            {t(UI_STRINGS.cart.title, lang)}
          </h3>
          <button
            onClick={() => {
              setPlacedOrder(null);
              setCheckoutMode(false);
              onClose();
            }}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-[#112218]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {placedOrder ? (
            <div className="rounded-3xl border border-[#2E7D43]/25 bg-[#E7F3E9] p-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#2E7D43]" />
              <h4 className="mt-3 font-display text-2xl font-bold text-[#143A26]">
                {lang === 'en' ? 'Preview Order Confirmed!' : 'प्रीव्यू ऑर्डर की पुष्टि हुई!'}
              </h4>
              <p className="mt-2 text-xs text-[#2F4538]">
                {lang === 'en' ? 'Tracking ID:' : 'ट्रैकिंग आईडी:'}{' '}
                <span className="font-mono font-extrabold text-[#112218]">{placedOrder.id}</span>
              </p>
              <p className="mt-3 text-xs text-[#52665A]">
                {t(UI_STRINGS.cart.previewNotice, lang)}
              </p>
            </div>
          ) : checkoutMode ? (
            <form onSubmit={handleCheckout} className="space-y-4">
              <p className="rounded-2xl bg-[#FBF2DD] p-3 text-xs font-medium text-[#8C5E0D]">
                {t(UI_STRINGS.cart.previewNotice, lang)}
              </p>
              <div>
                <label className="text-xs font-bold text-[#112218]">
                  {lang === 'en' ? 'Farmer / Buyer Name' : 'किसान / खरीदार का नाम'}
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. Rajesh Kumar' : 'उदा. राजेश कुमार'}
                  className="mt-1 w-full rounded-xl border border-[#143A26]/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#112218]">
                  {lang === 'en' ? 'Village / City & Pincode' : 'गाँव / शहर और पिनकोड'}
                </label>
                <input
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. Karnal, Haryana 132001' : 'उदा. करनाल, हरियाणा 132001'}
                  className="mt-1 w-full rounded-xl border border-[#143A26]/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#143A26] py-3.5 text-sm font-bold text-[#FAF7F0] hover:bg-[#1C4F34]"
              >
                {lang === 'en' ? `Confirm Preview Order (₹${subtotal})` : `प्रीव्यू ऑर्डर कन्फर्म करें (₹${subtotal})`}
              </button>
            </form>
          ) : items.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#52665A]">
              <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-[#143A26]/30" />
              {t(UI_STRINGS.cart.empty, lang)}
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const v = item.product.packVariants[item.packIndex];
                return (
                  <div
                    key={`${item.product.id}-${item.packIndex}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#143A26]/10 bg-white p-3.5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#112218]">
                        {t(item.product.name, lang)}
                      </p>
                      <p className="text-xs text-[#52665A]">
                        {v.size} × {item.qty}
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-[#143A26]">
                        ₹{v.price * item.qty}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemove(item.product.id, item.packIndex)}
                      className="cursor-pointer rounded-full p-2 text-[#8B3A2B] hover:bg-[#FDF5F3]"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {!placedOrder && !checkoutMode && items.length > 0 && (
          <div className="border-t border-[#143A26]/10 bg-white p-6">
            <div className="flex justify-between text-xs text-[#2E7D43]">
              <span>{t(UI_STRINGS.cart.savings, lang)}</span>
              <span className="font-bold">-₹{savings}</span>
            </div>
            <div className="mt-2 flex justify-between text-lg font-extrabold text-[#112218]">
              <span>{t(UI_STRINGS.cart.subtotal, lang)}</span>
              <span>₹{subtotal}</span>
            </div>
            <button
              onClick={() => setCheckoutMode(true)}
              className="mt-4 w-full cursor-pointer rounded-full bg-[#143A26] py-3.5 text-sm font-bold text-[#FAF7F0] hover:bg-[#1C4F34]"
            >
              {t(UI_STRINGS.cart.checkout, lang)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function UtilityModal({
  mode,
  lang,
  orders,
  wishlistProducts,
  onClose,
  onSelectProduct,
}: {
  mode: 'tracking' | 'wishlist' | 'account' | null;
  lang: Lang;
  orders: PreviewOrder[];
  wishlistProducts: Product[];
  onClose: () => void;
  onSelectProduct: (p: Product) => void;
}) {
  const [trackInput, setTrackInput] = useState('KS-2026-1042');
  if (!mode) return null;

  const matchedOrder =
    orders.find((o) => o.id.toLowerCase() === trackInput.trim().toLowerCase()) ||
    (trackInput.trim().toUpperCase() === 'KS-2026-1042'
      ? {
          id: 'KS-2026-1042',
          customerName: 'Demo Farmer Order',
          location: 'Indore, Madhya Pradesh',
          total: 1235,
          itemCount: 3,
          status: 'Packed at Plant Care House' as const,
          createdAt: 'Today',
        }
      : null);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2417]/65 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#FAF7F0] p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-[#112218]"
        >
          <X className="h-4 w-4" />
        </button>

        {mode === 'tracking' && (
          <div>
            <div className="flex items-center gap-2 text-[#143A26]">
              <Truck className="h-5 w-5 text-[#C8922A]" />
              <h3 className="font-display text-2xl font-bold">
                {t(UI_STRINGS.nav.track, lang)}
              </h3>
            </div>
            <p className="mt-1 text-xs text-[#52665A]">
              {lang === 'en'
                ? 'Try demo ID KS-2026-1042 or any preview order ID you placed.'
                : 'डेमो आईडी KS-2026-1042 या अपना प्रीव्यू ऑर्डर आईडी दर्ज करें।'}
            </p>
            <input
              value={trackInput}
              onChange={(e) => setTrackInput(e.target.value)}
              className="mt-4 w-full rounded-xl border border-[#143A26]/15 bg-white px-4 py-2.5 font-mono text-sm"
            />
            {matchedOrder ? (
              <div className="mt-4 rounded-2xl border border-[#2E7D43]/20 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#143A26]">
                    {matchedOrder.id}
                  </span>
                  <span className="rounded-full bg-[#E7F3E9] px-3 py-1 text-xs font-bold text-[#2E7D43]">
                    {matchedOrder.status}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#52665A]">
                  {matchedOrder.customerName} • {matchedOrder.location} • ₹{matchedOrder.total}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-xs text-[#8B3A2B]">
                {lang === 'en' ? 'No preview order found for this ID.' : 'इस आईडी के लिए कोई ऑर्डर नहीं मिला।'}
              </p>
            )}
          </div>
        )}

        {mode === 'wishlist' && (
          <div>
            <div className="flex items-center gap-2 text-[#143A26]">
              <Heart className="h-5 w-5 text-[#C8922A]" />
              <h3 className="font-display text-2xl font-bold">
                {t(UI_STRINGS.nav.wishlist, lang)}
              </h3>
            </div>
            {wishlistProducts.length === 0 ? (
              <p className="mt-4 text-sm text-[#52665A]">
                {lang === 'en' ? 'No saved products yet.' : 'अभी कोई पसंदीदा उत्पाद नहीं है।'}
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                {wishlistProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onClose();
                      onSelectProduct(p);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-white p-3.5 text-left hover:bg-[#F3EDE0]"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#112218]">{t(p.name, lang)}</p>
                      <p className="text-xs text-[#52665A]">
                        ₹{p.packVariants[0].price} ({p.packVariants[0].size})
                      </p>
                    </div>
                    <Package className="h-4 w-4 text-[#2E7D43]" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {mode === 'account' && (
          <div>
            <div className="flex items-center gap-2 text-[#143A26]">
              <User className="h-5 w-5 text-[#C8922A]" />
              <h3 className="font-display text-2xl font-bold">
                {lang === 'en' ? 'Farmer Account (Preview)' : 'किसान खाता (प्रीव्यू)'}
              </h3>
            </div>
            <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-[#2F4538]">
              <p className="font-bold text-[#112218]">Agrotix Bio Harvest — KrishiSaathi Portal</p>
              <p className="mt-1 text-xs text-[#52665A]">
                {lang === 'en'
                  ? 'Frontend preview mode is active. Live login and order history sync will connect when backend services are enabled.'
                  : 'फ्रंटएंड प्रीव्यू मोड सक्रिय है। बैकएंड जुड़ने पर लाइव लॉगिन और ऑर्डर इतिहास सिंक होगा।'}
              </p>
              <div className="mt-4 flex gap-3 text-xs font-bold">
                <span className="rounded-xl bg-[#F1F5EE] px-3 py-2 text-[#143A26]">
                  {orders.length} {lang === 'en' ? 'Preview Orders' : 'प्रीव्यू ऑर्डर'}
                </span>
                <span className="rounded-xl bg-[#FBF2DD] px-3 py-2 text-[#8C5E0D]">
                  {wishlistProducts.length} {lang === 'en' ? 'Saved Items' : 'पसंदीदा उत्पाद'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
