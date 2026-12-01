import { useState } from 'react';
import { Search, ShoppingBag, Heart, User, Menu, X, Truck } from 'lucide-react';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onOpenTracking: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenTracking,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#shop-by-crop', label: UI_STRINGS.nav.crops },
    { href: '#complete-catalog', label: UI_STRINGS.nav.catalog },
    { href: '#underground-world', label: UI_STRINGS.nav.journey },
    { href: '#about-krishisaathi', label: UI_STRINGS.nav.about },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Deep Forest Announcement Bar */}
      <div className="bg-[#0F2418] px-4 py-2 text-center text-[11px] tracking-wide text-[#E6DFD1]">
        <p className="mx-auto max-w-[1400px] truncate">{t(UI_STRINGS.announcement, lang)}</p>
      </div>

      {/* Sharp Editorial Alabaster Header */}
      <div className="border-b border-[#111E16]/10 bg-[#F8F6F1]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
          {/* Editorial Wordmark */}
          <a href="#hero-journey" className="shrink-0">
            <span className="font-editorial block text-2xl font-semibold tracking-tight text-[#111E16] sm:text-[1.65rem]">
              KrishiSaathi
            </span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#2E7D43]">
              Plant Care House
            </span>
          </a>

          {/* Centered Minimal Navigation */}
          <nav className="hidden items-center gap-8 xl:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-line text-xs font-medium uppercase tracking-[0.16em] text-[#2F4538] transition-colors hover:text-[#111E16]"
              >
                {t(item.label, lang)}
              </a>
            ))}
          </nav>

          {/* Right Utility Cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Minimal Underline Search (Desktop) */}
            <div className="relative hidden w-56 lg:block">
              <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52665A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t(UI_STRINGS.nav.searchPlaceholder, lang)}
                className="w-full border-b border-[#111E16]/20 bg-transparent py-1.5 pl-6 pr-2 text-xs text-[#111E16] placeholder-[#6B7A70] outline-none transition focus:border-[#111E16]"
              />
            </div>

            {/* Crisp EN | हिंदी Switcher */}
            <div className="flex items-center border border-[#111E16]/15 text-[11px] font-semibold">
              <button
                onClick={() => onToggleLang('en')}
                className={`cursor-pointer px-2.5 py-1.5 transition ${
                  lang === 'en' ? 'bg-[#111E16] text-[#F8F6F1]' : 'text-[#2F4538] hover:text-[#111E16]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onToggleLang('hi')}
                className={`cursor-pointer px-2.5 py-1.5 transition ${
                  lang === 'hi' ? 'bg-[#111E16] text-[#F8F6F1]' : 'text-[#2F4538] hover:text-[#111E16]'
                }`}
              >
                हिंदी
              </button>
            </div>

            <button
              onClick={onOpenTracking}
              title={t(UI_STRINGS.nav.track, lang)}
              className="hidden h-9 w-9 cursor-pointer items-center justify-center text-[#111E16] transition hover:text-[#B87D2B] sm:flex"
            >
              <Truck className="h-4 w-4" />
            </button>

            <button
              onClick={onOpenWishlist}
              title={t(UI_STRINGS.nav.wishlist, lang)}
              className="relative hidden h-9 w-9 cursor-pointer items-center justify-center text-[#111E16] transition hover:text-[#B87D2B] sm:flex"
            >
              <Heart className="h-4 w-4" />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#B87D2B] text-[9px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenAccount}
              title={t(UI_STRINGS.nav.account, lang)}
              className="hidden h-9 w-9 cursor-pointer items-center justify-center text-[#111E16] transition hover:text-[#B87D2B] sm:flex"
            >
              <User className="h-4 w-4" />
            </button>

            <button
              onClick={onOpenCart}
              className="btn-sweep flex cursor-pointer items-center gap-2 bg-[#111E16] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F6F1] transition hover:bg-[#1C4F34]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t(UI_STRINGS.nav.cart, lang)}</span>
              <span className="text-[#E5B85B]">({cartCount})</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#111E16] xl:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#111E16]/10 bg-[#F8F6F1] px-5 py-5 xl:hidden">
            <div className="relative mb-4">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52665A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t(UI_STRINGS.nav.searchPlaceholder, lang)}
                className="w-full border border-[#111E16]/15 bg-white py-2.5 pl-9 pr-4 text-sm"
              />
            </div>
            <div className="flex flex-col divide-y divide-[#111E16]/8">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111E16]"
                >
                  {t(item.label, lang)}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
