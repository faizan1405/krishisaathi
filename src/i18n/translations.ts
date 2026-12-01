export type Lang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const t = (text: BilingualText, lang: Lang) => text[lang];

export const UI_STRINGS = {
  announcement: {
    en: 'KrishiSaathi — Plant Care House by Agrotix Bio Harvest Pvt Ltd • Genuine Agri-Inputs Delivered Across India • Free Advisory on WhatsApp',
    hi: 'कृषिसाथी — प्लांट केयर हाउस (एग्रोटिक्स बायो हार्वेस्ट प्रा. लि.) • पूरे भारत में असली कृषि उत्पाद • व्हाट्सएप पर निःशुल्क कृषि सलाह',
  },
  nav: {
    home: { en: 'Home', hi: 'होम' },
    journey: { en: '3D Journey', hi: '3D यात्रा' },
    categories: { en: 'Categories', hi: 'श्रेणियाँ' },
    crops: { en: 'By Crop', hi: 'फसल अनुसार' },
    catalog: { en: 'All Products', hi: 'सभी उत्पाद' },
    offers: { en: 'Offers', hi: 'ऑफ़र' },
    track: { en: 'Track Order', hi: 'ऑर्डर ट्रैक करें' },
    about: { en: 'About', hi: 'हमारे बारे में' },
    searchPlaceholder: {
      en: 'Search products, crops, compositions...',
      hi: 'उत्पाद, फसल या संरचना खोजें...',
    },
    account: { en: 'Account', hi: 'खाता' },
    wishlist: { en: 'Wishlist', hi: 'पसंदीदा' },
    cart: { en: 'Cart', hi: 'कार्ट' },
  },
  hero: {
    eyebrow: {
      en: 'FROM SOIL TO HARVEST • INTERACTIVE 3D EXPERIENCE',
      hi: 'मिट्टी से फसल तक • इंटरैक्टिव 3D अनुभव',
    },
    title: {
      en: 'Welcome to KrishiSaathi',
      hi: 'कृषिसाथी में आपका स्वागत है',
    },
    hindiTagline: 'खेती का भरोसेमंद साथी।',
    subtitle: {
      en: 'Plant Care House by Agrotix Bio Harvest Pvt Ltd. Science-backed plant nutrition, root care, and crop protection crafted for modern Indian agriculture.',
      hi: 'एग्रोटिक्स बायो हार्वेस्ट प्रा. लि. का प्लांट केयर हाउस। आधुनिक भारतीय खेती के लिए विज्ञान-आधारित पादप पोषण, जड़ देखभाल और फसल सुरक्षा।',
    },
    exploreBtn: { en: 'Explore Products', hi: 'उत्पाद देखें' },
    storyBtn: { en: 'Scroll 3D Journey', hi: '3D यात्रा देखें' },
    scrollHint: {
      en: 'Scroll to travel through the fields',
      hi: 'खेतों की 3D यात्रा के लिए स्क्रॉल करें',
    },
  },
  chapters: {
    c1Label: { en: 'CHAPTER 01 • SUNRISE FIELDS', hi: 'अध्याय 01 • सूर्योदय के खेत' },
    c1Title: { en: 'Welcome to KrishiSaathi', hi: 'कृषिसाथी में आपका स्वागत है' },
    c1Desc: {
      en: 'Step into lush Indian farmland at dawn as KrishiSaathi formulations emerge to support every stage of your crop.',
      hi: 'भोर के हरे-भरे भारतीय खेतों में कदम रखें, जहाँ कृषिसाथी के उत्पाद आपकी फसल के हर चरण का साथ देते हैं।',
    },
    c2Label: { en: 'CHAPTER 02 • UNDERGROUND WORLD', hi: 'अध्याय 02 • भूमिगत संसार' },
    c2Title: { en: 'Beneath the Soil: Where Life Begins', hi: 'मिट्टी के नीचे: जहाँ जीवन शुरू होता है' },
    c2Desc: {
      en: 'Travel beneath the topsoil to explore rich humus layers, active root networks, moisture droplets, and essential mineral nutrients.',
      hi: 'ऊपरी मिट्टी के नीचे जाएं और उपजाऊ परतों, सक्रिय जड़ों, नमी की बूंदों और आवश्यक पोषक कणों को देखें।',
    },
    c2Cta: { en: 'Explore Root & Soil Care', hi: 'जड़ और मिट्टी पोषण देखें' },
    c3Label: { en: 'CHAPTER 03 • SEED TO PLANT', hi: 'अध्याय 03 • बीज से पौधा' },
    c3Title: { en: 'From Seed Germination to Mature Canopy', hi: 'बीज अंकुरण से परिपक्व पौधे तक' },
    c3Desc: {
      en: 'A symbolic visual journey through germination, root establishment, leaf emergence, and healthy vegetative growth.',
      hi: 'अंकुरण, जड़ विकास, पत्तियों के उभरने और स्वस्थ पौधे की प्रतीकात्मक 3D यात्रा।',
    },
    c4Label: { en: 'CHAPTER 04 • 3D PRODUCT SHOWCASE', hi: 'अध्याय 04 • 3D उत्पाद प्रदर्शनी' },
    c4Title: { en: 'Crafted Packaging. Verified Formulations.', hi: 'प्रीमियम पैकेजिंग। प्रमाणित संरचना।' },
    c4Desc: {
      en: 'Scroll to inspect KrishiSaathi bottles, pouches, and fertilizer bags in 360° spatial depth on natural stone pedestals.',
      hi: 'प्राकृतिक पत्थर के मंच पर कृषिसाथी की बोतलों, पाउच और उर्वरक बैग को 360° 3D में देखने के लिए स्क्रॉल करें।',
    },
    c5Label: { en: 'CHAPTER 05 • GOLDEN HARVEST', hi: 'अध्याय 05 • सुनहरी फसल' },
    c5Title: { en: 'Together, We Grow.', hi: 'साथ मिलकर, हम बढ़ते हैं।' },
    c5Tagline: 'किसान की तरक्की, हमारी प्रेरणा।',
    c5Desc: {
      en: 'Celebrating the dedication of Indian farmers with transparent pricing, authentic products, and dependable guidance.',
      hi: 'पारदर्शी कीमतों, असली उत्पादों और भरोसेमंद मार्गदर्शन के साथ भारतीय किसानों की मेहनत का सम्मान।',
    },
  },
  sections: {
    bannersTitle: { en: 'Featured Collections & Seasonal Offers', hi: 'प्रमुख संग्रह और मौसमी ऑफ़र' },
    shopByCategory: { en: 'Shop by Category', hi: 'श्रेणी के अनुसार खरीदें' },
    shopByCategorySub: {
      en: 'Structured agricultural inputs for every stage of crop nutrition and care.',
      hi: 'फसल पोषण और देखभाल के हर चरण के लिए व्यवस्थित कृषि उत्पाद।',
    },
    bestSellers: { en: 'Best Sellers & Featured Products', hi: 'सर्वाधिक बिकने वाले और प्रमुख उत्पाद' },
    shopByCrop: { en: 'Shop by Crop', hi: 'फसल के अनुसार खरीदें' },
    shopByCropSub: {
      en: 'Filter formulations associated with your specific crop.',
      hi: 'अपनी फसल के अनुसार उपयुक्त उत्पाद चुनें।',
    },
    specialOffers: { en: 'Special Catalogue Offers', hi: 'विशेष कैटलॉग ऑफ़र' },
    completeCatalog: { en: 'Complete Product Collection', hi: 'संपूर्ण उत्पाद संग्रह' },
    aboutTitle: { en: 'About KrishiSaathi', hi: 'कृषिसाथी के बारे में' },
    supportTitle: { en: 'Farmer Assistance & WhatsApp Support', hi: 'किसान सहायता और व्हाट्सएप समर्थन' },
    faqTitle: { en: 'Frequently Asked Questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
  },
  product: {
    addToCart: { en: 'Add to Cart', hi: 'कार्ट में जोड़ें' },
    advisoryOnly: { en: 'Request Advisory', hi: 'सलाह का अनुरोध करें' },
    restrictedNote: {
      en: 'Regulatory Restricted: Requires verified agronomic advisory / licensed dealer confirmation before dispatch.',
      hi: 'नियामक प्रतिबंधित: प्रेषण से पहले प्रमाणित कृषि सलाह / लाइसेंस प्राप्त डीलर पुष्टि आवश्यक है।',
    },
    mrp: { en: 'MRP', hi: 'एमआरपी' },
    off: { en: 'OFF', hi: 'छूट' },
    composition: { en: 'Composition', hi: 'संरचना' },
    packSize: { en: 'Pack Size', hi: 'पैक आकार' },
    crops: { en: 'Associated Crops', hi: 'उपयुक्त फसलें' },
    usage: { en: 'Application & Usage', hi: 'उपयोग विधि' },
    safety: { en: 'Label & Safety Information', hi: 'लेबल और सुरक्षा जानकारी' },
    viewDetails: { en: 'View Details', hi: 'विवरण देखें' },
    allCategories: { en: 'All Categories', hi: 'सभी श्रेणियाँ' },
    allCrops: { en: 'All Crops', hi: 'सभी फसलें' },
    sortFeatured: { en: 'Featured', hi: 'प्रमुख' },
    sortPriceLow: { en: 'Price: Low to High', hi: 'कीमत: कम से अधिक' },
    sortPriceHigh: { en: 'Price: High to Low', hi: 'कीमत: अधिक से कम' },
    sortDiscount: { en: 'Highest Discount', hi: 'अधिकतम छूट' },
  },
  cart: {
    title: { en: 'Your KrishiSaathi Cart', hi: 'आपका कृषिसाथी कार्ट' },
    empty: { en: 'Your cart is currently empty.', hi: 'आपका कार्ट अभी खाली है।' },
    subtotal: { en: 'Subtotal', hi: 'उप-योग' },
    savings: { en: 'Total MRP Savings', hi: 'कुल बचत' },
    checkout: { en: 'Proceed to Preview Checkout', hi: 'प्रीव्यू चेकआउट पर जाएं' },
    previewNotice: {
      en: 'Preview Mode: No live payment is charged. Orders generate a local tracking ID for demonstration.',
      hi: 'प्रीव्यू मोड: कोई लाइव भुगतान नहीं लिया जाता। प्रदर्शन के लिए स्थानीय ट्रैकिंग आईडी बनती है।',
    },
  },
};
