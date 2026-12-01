import { useState } from 'react';
import {
  MessageCircle,
  PhoneCall,
  Sprout,
  ShieldCheck,
  ChevronDown,
  MapPin,
  Mail,
} from 'lucide-react';
import { UI_STRINGS, t, type Lang } from '@/i18n/translations';

export function BrandSections({ lang }: { lang: Lang }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: {
        en: 'Are all products on KrishiSaathi genuine and label-verified?',
        hi: 'क्या कृषिसाथी पर सभी उत्पाद असली और लेबल-सत्यापित हैं?',
      },
      a: {
        en: 'Yes. KrishiSaathi is the Plant Care House of Agrotix Bio Harvest Pvt Ltd. Every product lists its official composition, pack size, MRP, and safety label.',
        hi: 'हाँ। कृषिसाथी, एग्रोटिक्स बायो हार्वेस्ट प्रा. लि. का प्लांट केयर हाउस है। हर उत्पाद पर उसकी आधिकारिक संरचना, पैक आकार, एमआरपी और सुरक्षा लेबल दिया गया है।',
      },
    },
    {
      q: {
        en: 'Why do some insecticides, fungicides, and herbicides show "Request Advisory"?',
        hi: 'कुछ कीटनाशक, फफूंदनाशक और खरपतवारनाशक पर "सलाह का अनुरोध करें" क्यों दिखता है?',
      },
      a: {
        en: 'In compliance with responsible agricultural practices and CIB&RC guidelines, regulated crop protection formulations are not enabled for unrestricted checkout and require verified agronomic guidance.',
        hi: 'जिम्मेदार कृषि पद्धतियों और CIB&RC दिशानिर्देशों के अनुसार, नियामक फसल सुरक्षा उत्पादों की सीधी खरीद सक्षम नहीं है और उनके लिए प्रमाणित कृषि सलाह आवश्यक है।',
      },
    },
    {
      q: {
        en: 'How can I get crop-specific guidance in Hindi or English?',
        hi: 'मुझे हिंदी या अंग्रेजी में फसल-विशिष्ट मार्गदर्शन कैसे मिल सकता है?',
      },
      a: {
        en: 'Use the WhatsApp Farmer Assistance button below to connect with our agronomy desk, or switch the entire website between English and Hindi using the top navigation switcher.',
        hi: 'हमारे कृषि विशेषज्ञों से जुड़ने के लिए नीचे दिए गए व्हाट्सएप किसान सहायता बटन का उपयोग करें, या ऊपर दिए गए स्विचर से पूरी वेबसाइट को हिंदी और अंग्रेजी में बदलें।',
      },
    },
  ];

  return (
    <>
      {/* 13. About KrishiSaathi */}
      <section id="about-krishisaathi" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-[2rem] border border-[#143A26]/10 bg-white p-8 shadow-premium lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8922A]">
              AGROTIX BIO HARVEST PVT LTD
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#112218] sm:text-4xl">
              {t(UI_STRINGS.sections.aboutTitle, lang)}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#2F4538] sm:text-base">
              {lang === 'en'
                ? 'KrishiSaathi — Plant Care House is built by Agrotix Bio Harvest Pvt Ltd to bring transparent, science-backed plant nutrition, root care, organic conditioners, and responsible crop protection directly to Indian farmers.'
                : 'कृषिसाथी — प्लांट केयर हाउस, एग्रोटिक्स बायो हार्वेस्ट प्रा. लि. की पहल है, जिसका उद्देश्य भारतीय किसानों तक पारदर्शी, विज्ञान-आधारित पादप पोषण, जड़ देखभाल, जैविक सुधारक और जिम्मेदार फसल सुरक्षा पहुँचाना है।'}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F1F5EE] p-4">
                <Sprout className="h-5 w-5 text-[#2E7D43]" />
                <h3 className="mt-2 text-sm font-bold text-[#112218]">
                  {lang === 'en' ? 'Transparent Composition' : 'पारदर्शी संरचना'}
                </h3>
                <p className="mt-1 text-xs text-[#52665A]">
                  {lang === 'en'
                    ? 'Clear active ingredients, pack sizes, MRP, and usage instructions on every card.'
                    : 'हर उत्पाद पर स्पष्ट सक्रिय तत्व, पैक आकार, एमआरपी और उपयोग विधि।'}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FBF6EA] p-4">
                <ShieldCheck className="h-5 w-5 text-[#C8922A]" />
                <h3 className="mt-2 text-sm font-bold text-[#112218]">
                  {lang === 'en' ? 'Safety-First Compliance' : 'सुरक्षा-प्रथम अनुपालन'}
                </h3>
                <p className="mt-1 text-xs text-[#52665A]">
                  {lang === 'en'
                    ? 'Regulated pesticides are gated behind verified advisory rather than unrestricted checkout.'
                    : 'नियामक कीटनाशकों के लिए सीधी खरीद के बजाय प्रमाणित कृषि सलाह।'}
                </p>
              </div>
            </div>
            <blockquote className="mt-5 border-l-2 border-[#C8922A] pl-4 font-display text-base italic text-[#143A26]">
              {lang === 'en'
                ? '“Honest formulations, transparent pricing, and dependable guidance for every acre.”'
                : '“हर एकड़ के लिए ईमानदार उत्पाद, पारदर्शी कीमतें और भरोसेमंद मार्गदर्शन।”'}
            </blockquote>
          </div>
          <div className="relative lg:col-span-5">
            <img
              src="/images/indian-crops-editorial.jpg"
              alt="KrishiSaathi — Indian farmer inspecting healthy crops"
              loading="lazy"
              className="h-84 w-full rounded-3xl object-cover shadow-lg"
            />
            {/* Overlapping editorial studio detail inset */}
            <div className="absolute -bottom-5 -left-4 hidden w-36 overflow-hidden rounded-2xl border-4 border-white bg-[#FAF7F0] shadow-xl sm:block">
              <img
                src="/images/product-studio-bottle.jpg"
                alt="KrishiSaathi studio bottle"
                loading="lazy"
                className="h-28 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 14. Farmer Assistance & WhatsApp Support */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#143A26] p-8 text-[#FAF7F0] shadow-premium sm:p-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2AE46]/20 px-3 py-1 text-xs font-bold text-[#F7D27A]">
                <MessageCircle className="h-3.5 w-3.5" />
                {lang === 'en' ? 'FARMER HELPDESK' : 'किसान सहायता केंद्र'}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                {t(UI_STRINGS.sections.supportTitle, lang)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E7DEC9] sm:text-base">
                {lang === 'en'
                  ? 'Need help selecting the right nutrition schedule, pack size, or label-compliant crop protection? Connect with our KrishiSaathi agronomy team in Hindi or English.'
                  : 'सही पोषण शेड्यूल, पैक आकार या लेबल-अनुरूप फसल सुरक्षा चुनने में सहायता चाहिए? हिंदी या अंग्रेजी में हमारी कृषिसाथी टीम से जुड़ें।'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/919999999999?text=Namaste%20KrishiSaathi%20Team"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0C2417] shadow-lg transition hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'en' ? 'Chat on WhatsApp' : 'व्हाट्सएप पर बात करें'}</span>
              </a>
              <a
                href="tel:+911800000000"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" />
                <span>{lang === 'en' ? 'Call Agronomy Desk' : 'कृषि हेल्पलाइन कॉल करें'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 15. FAQs */}
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-3xl font-bold text-[#112218] sm:text-4xl">
          {t(UI_STRINGS.sections.faqTitle, lang)}
        </h2>
        <div className="mt-8 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-[#143A26]/10 bg-white"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left text-sm font-bold text-[#112218]"
                >
                  <span>{t(item.q, lang)}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#2E7D43] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#143A26]/5 px-6 py-4 text-sm leading-relaxed text-[#52665A]">
                    {t(item.a, lang)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-[#0C2417] text-[#E7DEC9]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1C4F34] text-[#E2AE46]">
                  <Sprout className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-display text-xl font-bold text-white">
                    KrishiSaathi
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#E2AE46]">
                    Plant Care House • Agrotix Bio Harvest Pvt Ltd
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-[#E7DEC9]/80">
                {lang === 'en'
                  ? 'Authentic Indian agricultural inputs, plant nutrition, root care, and label-compliant crop protection. Preview frontend — no live payments connected.'
                  : 'असली भारतीय कृषि उत्पाद, पादप पोषण, जड़ देखभाल और लेबल-अनुरूप फसल सुरक्षा। प्रीव्यू फ्रंटएंड — कोई लाइव भुगतान जुड़ा नहीं है।'}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#E2AE46]">
                {lang === 'en' ? 'Quick Links' : 'त्वरित लिंक'}
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li><a href="#hero-journey" className="hover:text-white">From Soil to Harvest 3D</a></li>
                <li><a href="#shop-by-category" className="hover:text-white">{t(UI_STRINGS.sections.shopByCategory, lang)}</a></li>
                <li><a href="#shop-by-crop" className="hover:text-white">{t(UI_STRINGS.sections.shopByCrop, lang)}</a></li>
                <li><a href="#complete-catalog" className="hover:text-white">{t(UI_STRINGS.sections.completeCatalog, lang)}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#E2AE46]">
                {lang === 'en' ? 'Contact' : 'संपर्क'}
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#E7DEC9]/85">
                <li className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#E2AE46]" />
                  <span>Agrotix Bio Harvest Pvt Ltd, India</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#E2AE46]" />
                  <span>care@krishisaathi.in</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#E7DEC9]/65 sm:flex-row">
            <p>© {new Date().getFullYear()} Agrotix Bio Harvest Pvt Ltd. All rights reserved.</p>
            <p>खेती का भरोसेमंद साथी। • किसान की तरक्की, हमारी प्रेरणा।</p>
          </div>
        </div>
      </footer>
    </>
  );
}
