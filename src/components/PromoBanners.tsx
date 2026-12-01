import { ArrowRight, Sparkles, ShieldCheck, Tag, Leaf, Award } from 'lucide-react';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';
import type { CategoryId } from '@/data/products';

interface PromoBannersProps {
  lang: Lang;
  onSelectCategory: (cat: CategoryId | 'all', badgeFilter?: 'offer' | 'new') => void;
}

export function PromoBanners({ lang, onSelectCategory }: PromoBannersProps) {
  return (
    <section id="promotional-banners" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8922A]">
            {lang === 'en' ? 'KRISHISAATHI SHOWCASE' : 'कृषिसाथी प्रदर्शनी'}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#112218] sm:text-4xl">
            {t(UI_STRINGS.sections.bannersTitle, lang)}
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#52665A]">
          {lang === 'en'
            ? 'All discounts reflect verified MRP vs. selling prices from our official catalogue.'
            : 'सभी छूट हमारे आधिकारिक कैटलॉग के सत्यापित एमआरपी और बिक्री मूल्य पर आधारित हैं।'}
        </p>
      </div>

      {/* Row 1: Banner 1 (Welcome to KrishiSaathi — appears FIRST) + Banner 2 (Seasonal Mega Sale — major priority) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Banner 1: Welcome to KrishiSaathi */}
        <div className="group relative overflow-hidden rounded-3xl bg-[#143A26] p-8 text-[#FAF7F0] shadow-premium lg:col-span-7">
          <img
            src="/images/indian-crops-editorial.jpg"
            alt="Welcome to KrishiSaathi — Indian farmland"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-35 transition duration-700 group-hover:scale-105"
          />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2AE46]/20 px-3 py-1 text-xs font-semibold text-[#F7D27A] backdrop-blur-sm">
                <Award className="h-3.5 w-3.5" />
                {lang === 'en' ? 'PLANT CARE HOUSE' : 'प्लांट केयर हाउस'}
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                {lang === 'en' ? 'Welcome to KrishiSaathi' : 'कृषिसाथी में आपका स्वागत है'}
              </h3>
              <p className="mt-2 text-lg font-semibold text-[#E2AE46]">
                खेती का भरोसेमंद साथी।
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E7DEC9]">
                {lang === 'en'
                  ? 'By Agrotix Bio Harvest Pvt Ltd — authentic plant nutrition, root care, and label-verified crop solutions.'
                  : 'एग्रोटिक्स बायो हार्वेस्ट प्रा. लि. द्वारा — असली पादप पोषण, जड़ देखभाल और लेबल-सत्यापित फसल समाधान।'}
              </p>
            </div>
            <div className="mt-8">
              <button
                onClick={() => onSelectCategory('all')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FAF7F0] px-6 py-3 text-sm font-bold text-[#143A26] transition hover:bg-[#E2AE46]"
              >
                <span>{lang === 'en' ? 'Explore Full Catalogue' : 'पूरा कैटलॉग देखें'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Banner 2: Seasonal Mega Sale */}
        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#C8922A] via-[#B37D1C] to-[#7B5416] p-8 text-[#FAF7F0] shadow-gold-glow lg:col-span-5">
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#112218]/25 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FAF7F0]">
                <Tag className="h-3.5 w-3.5" />
                {lang === 'en' ? 'SEASONAL MEGA SALE' : 'मौसमी मेगा सेल'}
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                {lang === 'en' ? 'Save Up to 24% on Catalogue MRP' : 'कैटलॉग एमआरपी पर 24% तक की बचत'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/90">
                {lang === 'en'
                  ? 'Direct savings across water-soluble NPK, chelated micronutrients, humic flakes, and organic soil nutrition.'
                  : 'जल में घुलनशील एनपीके, चिलेटेड सूक्ष्म पोषक तत्व, ह्यूमिक फ्लेक्स और जैविक पोषण पर सीधी बचत।'}
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => onSelectCategory('all', 'offer')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#112218] px-6 py-3 text-sm font-bold text-[#FAF7F0] transition hover:bg-[#1C4F34]"
              >
                <span>{lang === 'en' ? 'Shop Sale Offers' : 'सेल ऑफ़र देखें'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="font-display text-3xl font-extrabold text-[#FAF7F0]/90">24%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Banner 3 (Plant Nutrition) + Banner 4 (Crop Protection) */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* Banner 3: Plant Nutrition Collection */}
        <div className="group relative overflow-hidden rounded-3xl bg-[#1C4F34] p-7 text-[#FAF7F0] shadow-premium">
          <img
            src="/images/plant-nutrition-banner.jpg"
            alt="Plant Nutrition Collection"
            className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105"
          />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Leaf className="h-3.5 w-3.5 text-[#7FE09A]" />
              {lang === 'en' ? 'PLANT NUTRITION COLLECTION' : 'पादप पोषण संग्रह'}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              {lang === 'en' ? 'Balanced NPK & Chelated Micronutrients' : 'संतुलित एनपीके और चिलेटेड सूक्ष्म पोषक'}
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#E7DEC9]">
              {lang === 'en'
                ? '100% water-soluble formulations for foliar spray and drip fertigation.'
                : 'पर्णीय छिड़काव और ड्रिप सिंचाई के लिए 100% जल में घुलनशील उत्पाद।'}
            </p>
            <button
              onClick={() => onSelectCategory('fertilizers')}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FAF7F0] px-5 py-2.5 text-xs font-bold text-[#143A26] transition hover:bg-[#E2AE46]"
            >
              <span>{lang === 'en' ? 'Shop Nutrition' : 'पोषण उत्पाद देखें'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Banner 4: Crop Protection Collection */}
        <div className="group relative overflow-hidden rounded-3xl border border-[#143A26]/12 bg-[#FAF7F0] p-7 text-[#112218] shadow-premium">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#143A26]/10 px-3 py-1 text-xs font-semibold text-[#143A26]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#2E7D43]" />
              {lang === 'en' ? 'CROP PROTECTION COLLECTION' : 'फसल सुरक्षा संग्रह'}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              {lang === 'en' ? 'Responsible, Label-Verified Protection' : 'जिम्मेदार, लेबल-सत्यापित फसल सुरक्षा'}
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#52665A]">
              {lang === 'en'
                ? 'Insecticides, fungicides, and herbicides supplied with qualified agronomic advisory and CIB&RC safety compliance.'
                : 'कीटनाशक, फफूंदनाशक और खरपतवारनाशक — योग्य कृषि सलाह और CIB&RC सुरक्षा अनुपालन के साथ।'}
            </p>
            <button
              onClick={() => onSelectCategory('insecticides')}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#143A26] px-5 py-2.5 text-xs font-bold text-[#FAF7F0] transition hover:bg-[#1C4F34]"
            >
              <span>{lang === 'en' ? 'View Protection & Advisory' : 'सुरक्षा और सलाह देखें'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Banner 5 (Special Offers) + Banner 6 (New Arrivals) */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {/* Banner 5: Special Offers */}
        <div className="relative overflow-hidden rounded-3xl bg-[#F1F5EE] p-7 border border-[#2E7D43]/15">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E7D43]/15 px-3 py-1 text-xs font-bold text-[#143A26]">
            <Tag className="h-3.5 w-3.5" />
            {lang === 'en' ? 'SPECIAL OFFERS' : 'विशेष ऑफ़र'}
          </span>
          <h3 className="mt-3 font-display text-2xl font-bold text-[#112218]">
            {lang === 'en' ? 'Value Packs for Every Acre' : 'हर एकड़ के लिए वैल्यू पैक'}
          </h3>
          <p className="mt-2 text-sm text-[#52665A]">
            {lang === 'en'
              ? 'Save more on 1 kg, 4 kg, and 5 kg farmer-friendly packs across fertilizers, boron, and neem cake.'
              : 'उर्वरक, बोरॉन और नीम खली के 1 किग्रा, 4 किग्रा और 5 किग्रा किसान-अनुकूल पैक पर अधिक बचत।'}
          </p>
          <button
            onClick={() => onSelectCategory('all', 'offer')}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#143A26] hover:text-[#C8922A]"
          >
            <span>{lang === 'en' ? 'View Special Offers' : 'विशेष ऑफ़र देखें'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Banner 6: New Arrivals */}
        <div className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-3xl border border-[#C8922A]/25 bg-[#FBF6EA] p-7">
          <div className="max-w-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8922A]/15 px-3 py-1 text-xs font-bold text-[#8C5E0D]">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === 'en' ? 'NEW ARRIVALS' : 'नए उत्पाद'}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#112218]">
              {lang === 'en' ? 'SagarVital Plus & AminoBloom' : 'सागरवाइटल प्लस और अमीनोब्लूम'}
            </h3>
            <p className="mt-2 text-sm text-[#52665A]">
              {lang === 'en'
                ? 'Next-generation seaweed and plant amino acid formulations.'
                : 'नई पीढ़ी के समुद्री शैवाल और पादप अमीनो एसिड उत्पाद।'}
            </p>
            <button
              onClick={() => onSelectCategory('all', 'new')}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#143A26] hover:text-[#C8922A]"
            >
              <span>{lang === 'en' ? 'Discover New Arrivals' : 'नए उत्पाद देखें'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <img
            src="/images/product-studio-bottle.jpg"
            alt="New Arrival KrishiSaathi Bottle"
            className="hidden h-36 w-36 shrink-0 rounded-2xl object-cover shadow-md transition duration-500 group-hover:scale-105 sm:block"
          />
        </div>
      </div>
    </section>
  );
}
