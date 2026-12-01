import type { BilingualText } from '@/i18n/translations';

export type CategoryId =
  | 'insecticides'
  | 'fungicides'
  | 'herbicides'
  | 'fertilizers'
  | 'micronutrients'
  | 'pgr'
  | 'root-care'
  | 'organic';

export type CropId =
  | 'wheat'
  | 'paddy'
  | 'cotton'
  | 'sugarcane'
  | 'vegetables'
  | 'fruits'
  | 'pulses'
  | 'oilseeds';

export interface PackVariant {
  size: string;
  mrp: number;
  price: number;
}

export interface Product {
  id: string;
  sku: string;
  name: BilingualText;
  subtitle: BilingualText;
  category: CategoryId;
  composition: BilingualText;
  packVariants: PackVariant[];
  crops: CropId[];
  usage: BilingualText;
  safetyNote: BilingualText;
  packagingType: 'bottle' | 'pouch' | 'bag';
  accentColor: string;
  labelColor: string;
  badge?: 'bestseller' | 'new' | 'offer';
  regulatoryRestricted?: boolean;
  featured?: boolean;
}

export interface CategoryInfo {
  id: CategoryId;
  name: BilingualText;
  description: BilingualText;
  color: string;
  iconName: string;
}

export interface CropInfo {
  id: CropId;
  name: BilingualText;
  season: BilingualText;
  accent: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'fertilizers',
    name: { en: 'Fertilizers', hi: 'उर्वरक' },
    description: {
      en: 'Water-soluble NPK & balanced macro-nutrition.',
      hi: 'जल में घुलनशील एनपीके और संतुलित पोषण।',
    },
    color: '#1C4F34',
    iconName: 'Sprout',
  },
  {
    id: 'micronutrients',
    name: { en: 'Micronutrients', hi: 'सूक्ष्म पोषक तत्व' },
    description: {
      en: 'Chelated Zinc, Boron & multi-element blends.',
      hi: 'चिलेटेड जिंक, बोरॉन और मल्टी-माइक्रोन्यूट्रिएंट।',
    },
    color: '#2E7D43',
    iconName: 'Sparkles',
  },
  {
    id: 'root-care',
    name: { en: 'Root Care', hi: 'जड़ देखभाल' },
    description: {
      en: 'Mycorrhizal & rhizosphere support formulations.',
      hi: 'माइकोराइजा और जड़ क्षेत्र पोषण उत्पाद।',
    },
    color: '#5C3D28',
    iconName: 'Trees',
  },
  {
    id: 'organic',
    name: { en: 'Organic Nutrition', hi: 'जैविक पोषण' },
    description: {
      en: 'Humic, seaweed & bio-enriched soil conditioners.',
      hi: 'ह्यूमिक, सीवीड और जैविक मिट्टी सुधारक।',
    },
    color: '#3D7A38',
    iconName: 'Leaf',
  },
  {
    id: 'pgr',
    name: { en: 'Plant Growth Regulators', hi: 'पादप वृद्धि नियामक' },
    description: {
      en: 'Amino, humic & flowering-stage nutrition.',
      hi: 'अमीनो, ह्यूमिक और फूल अवस्था पोषण।',
    },
    color: '#B37D1C',
    iconName: 'Sun',
  },
  {
    id: 'insecticides',
    name: { en: 'Insecticides', hi: 'कीटनाशक' },
    description: {
      en: 'Targeted pest management (advisory verified).',
      hi: 'लक्षित कीट प्रबंधन (सलाह प्रमाणित)।',
    },
    color: '#8B3A2B',
    iconName: 'ShieldAlert',
  },
  {
    id: 'fungicides',
    name: { en: 'Fungicides', hi: 'फफूंदनाशक' },
    description: {
      en: 'Broad-spectrum fungal care (advisory verified).',
      hi: 'व्यापक फफूंद सुरक्षा (सलाह प्रमाणित)।',
    },
    color: '#2A5C6A',
    iconName: 'ShieldCheck',
  },
  {
    id: 'herbicides',
    name: { en: 'Herbicides', hi: 'खरपतवारनाशक' },
    description: {
      en: 'Selective weed management (advisory verified).',
      hi: 'चयनात्मक खरपतवार प्रबंधन (सलाह प्रमाणित)।',
    },
    color: '#6E5A28',
    iconName: 'Layers',
  },
];

export const CROPS: CropInfo[] = [
  { id: 'wheat', name: { en: 'Wheat', hi: 'गेहूँ' }, season: { en: 'Rabi', hi: 'रबी' }, accent: '#C8922A' },
  { id: 'paddy', name: { en: 'Paddy / Rice', hi: 'धान' }, season: { en: 'Kharif', hi: 'खरीफ' }, accent: '#2E7D43' },
  { id: 'cotton', name: { en: 'Cotton', hi: 'कपास' }, season: { en: 'Kharif', hi: 'खरीफ' }, accent: '#5C3D28' },
  { id: 'sugarcane', name: { en: 'Sugarcane', hi: 'गन्ना' }, season: { en: 'Annual', hi: 'वार्षिक' }, accent: '#1C4F34' },
  { id: 'vegetables', name: { en: 'Vegetables', hi: 'सब्जियाँ' }, season: { en: 'All Season', hi: 'सभी मौसम' }, accent: '#3D9B55' },
  { id: 'fruits', name: { en: 'Fruits & Orchards', hi: 'फल और बागवानी' }, season: { en: 'Perennial', hi: 'बारहमासी' }, accent: '#B37D1C' },
  { id: 'pulses', name: { en: 'Pulses', hi: 'दलहन' }, season: { en: 'Rabi / Kharif', hi: 'रबी / खरीफ' }, accent: '#7B5439' },
  { id: 'oilseeds', name: { en: 'Oilseeds', hi: 'तिलहन' }, season: { en: 'Rabi / Kharif', hi: 'रबी / खरीफ' }, accent: '#9A7020' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ks-humic-gold',
    sku: 'KS-ORG-101',
    name: { en: 'KrishiSaathi Humic Gold 98%', hi: 'कृषिसाथी ह्यूमिक गोल्ड 98%' },
    subtitle: { en: 'Potassium Humate Shiny Flakes', hi: 'पोटैशियम ह्यूमेट शाइनी फ्लेक्स' },
    category: 'organic',
    composition: {
      en: 'Potassium Humate 98% w/w (Water Soluble Humic & Fulvic Acid)',
      hi: 'पोटैशियम ह्यूमेट 98% w/w (जल में घुलनशील ह्यूमिक एवं फुल्विक एसिड)',
    },
    packVariants: [
      { size: '250 g', mrp: 320, price: 249 },
      { size: '500 g', mrp: 590, price: 465 },
      { size: '1 kg', mrp: 1120, price: 860 },
    ],
    crops: ['wheat', 'paddy', 'cotton', 'sugarcane', 'vegetables', 'fruits'],
    usage: {
      en: 'Soil drenching or drip: 500 g per acre. Foliar spray: 1–1.5 g per litre of water.',
      hi: 'ड्रेंचिंग या ड्रिप: 500 ग्राम प्रति एकड़। छिड़काव: 1–1.5 ग्राम प्रति लीटर पानी।',
    },
    safetyNote: {
      en: 'Store in a cool, dry place away from direct sunlight. Keep out of reach of children.',
      hi: 'सीधी धूप से दूर ठंडी, सूखी जगह पर रखें। बच्चों की पहुँच से दूर रखें।',
    },
    packagingType: 'pouch',
    accentColor: '#143A26',
    labelColor: '#C8922A',
    badge: 'bestseller',
    featured: true,
  },
  {
    id: 'ks-root-shakti',
    sku: 'KS-RC-201',
    name: { en: 'KrishiSaathi RootShakti Myco', hi: 'कृषिसाथी रूटशक्ति माइको' },
    subtitle: { en: 'Vesicular Arbuscular Mycorrhiza Granules', hi: 'माइकोराइजा दानेदार जड़ पोषक' },
    category: 'root-care',
    composition: {
      en: 'Endomycorrhizal Spores (100 IP/g) with Organic Carrier Base',
      hi: 'एंडोमाइकोराइजल स्पोर्स (100 IP/g) जैविक वाहक आधार के साथ',
    },
    packVariants: [
      { size: '1 kg', mrp: 480, price: 375 },
      { size: '4 kg', mrp: 1650, price: 1290 },
    ],
    crops: ['wheat', 'paddy', 'sugarcane', 'vegetables', 'fruits', 'cotton'],
    usage: {
      en: 'Broadcast 4 kg per acre at sowing or transplanting mixed with soil or compost.',
      hi: 'बुवाई या रोपाई के समय 4 किग्रा प्रति एकड़ मिट्टी या खाद के साथ मिलाएं।',
    },
    safetyNote: {
      en: 'Do not mix directly with chemical fungicides during application. Store below 35°C.',
      hi: 'उपयोग के समय रासायनिक फफूंदनाशक के साथ न मिलाएं। 35°C से नीचे संग्रहीत करें।',
    },
    packagingType: 'bag',
    accentColor: '#5C3D28',
    labelColor: '#E2AE46',
    badge: 'bestseller',
    featured: true,
  },
  {
    id: 'ks-npk-191919',
    sku: 'KS-FERT-301',
    name: { en: 'KrishiSaathi NutriSol 19:19:19', hi: 'कृषिसाथी न्यूट्रीसॉल 19:19:19' },
    subtitle: { en: '100% Water Soluble Balanced NPK', hi: '100% जल में घुलनशील संतुलित एनपीके' },
    category: 'fertilizers',
    composition: {
      en: 'Nitrogen 19% + Phosphorus (P2O5) 19% + Potassium (K2O) 19% + TE',
      hi: 'नाइट्रोजन 19% + फॉस्फोरस (P2O5) 19% + पोटाश (K2O) 19% + सूक्ष्म तत्व',
    },
    packVariants: [
      { size: '1 kg', mrp: 240, price: 185 },
      { size: '5 kg', mrp: 1150, price: 890 },
    ],
    crops: ['wheat', 'paddy', 'vegetables', 'fruits', 'cotton', 'pulses'],
    usage: {
      en: 'Foliar spray: 5–7 g per litre of water during vegetative stage. Drip: 3–5 kg/acre.',
      hi: 'पर्णीय छिड़काव: वानस्पतिक अवस्था में 5–7 ग्राम प्रति लीटर पानी। ड्रिप: 3–5 किग्रा/एकड़।',
    },
    safetyNote: {
      en: 'Reseal pouch tightly after partial use to prevent moisture absorption.',
      hi: 'नमी से बचाने के लिए आंशिक उपयोग के बाद पाउच को अच्छी तरह बंद करें।',
    },
    packagingType: 'pouch',
    accentColor: '#1C4F34',
    labelColor: '#3D9B55',
    badge: 'offer',
    featured: true,
  },
  {
    id: 'ks-zinc-chelate',
    sku: 'KS-MIC-401',
    name: { en: 'KrishiSaathi ZincPro EDTA 12%', hi: 'कृषिसाथी जिंकप्रो EDTA 12%' },
    subtitle: { en: 'Chelated Zinc Micronutrient', hi: 'चिलेटेड जिंक सूक्ष्म पोषक तत्व' },
    category: 'micronutrients',
    composition: {
      en: 'Chelated Zinc as Zn-EDTA 12% minimum (FCO Grade)',
      hi: 'चिलेटेड जिंक (Zn-EDTA 12% न्यूनतम, FCO ग्रेड)',
    },
    packVariants: [
      { size: '100 g', mrp: 195, price: 149 },
      { size: '250 g', mrp: 450, price: 345 },
      { size: '500 g', mrp: 860, price: 675 },
    ],
    crops: ['paddy', 'wheat', 'vegetables', 'fruits', 'pulses', 'oilseeds'],
    usage: {
      en: 'Foliar spray: 0.5–1 g per litre of water. Drip irrigation: 250 g per acre.',
      hi: 'छिड़काव: 0.5–1 ग्राम प्रति लीटर पानी। ड्रिप सिंचाई: 250 ग्राम प्रति एकड़।',
    },
    safetyNote: {
      en: 'Follow recommended dosage on pack label. Avoid spraying during peak midday heat.',
      hi: 'पैक लेबल पर दी गई मात्रा का पालन करें। तेज दोपहर की धूप में छिड़काव न करें।',
    },
    packagingType: 'pouch',
    accentColor: '#2E7D43',
    labelColor: '#E2AE46',
    badge: 'bestseller',
    featured: true,
  },
  {
    id: 'ks-seaweed-vital',
    sku: 'KS-PGR-501',
    name: { en: 'KrishiSaathi SagarVital Plus', hi: 'कृषिसाथी सागरवाइटल प्लस' },
    subtitle: { en: 'Ascophyllum Nodosum Seaweed Extract', hi: 'समुद्री शैवाल अर्क तरल पोषक' },
    category: 'pgr',
    composition: {
      en: 'Seaweed Extract 20% + Natural Amino Acids & Organic Carbon',
      hi: 'समुद्री शैवाल अर्क 20% + प्राकृतिक अमीनो एसिड और जैविक कार्बन',
    },
    packVariants: [
      { size: '250 ml', mrp: 390, price: 299 },
      { size: '500 ml', mrp: 720, price: 560 },
      { size: '1 L', mrp: 1350, price: 1040 },
    ],
    crops: ['vegetables', 'fruits', 'cotton', 'wheat', 'paddy', 'sugarcane'],
    usage: {
      en: 'Foliar spray: 2 ml per litre of water at branching and pre-flowering stages.',
      hi: 'छिड़काव: शाखा निकलने और फूल आने से पहले 2 मिली प्रति लीटर पानी।',
    },
    safetyNote: {
      en: 'Shake bottle well before use. Compatible with most standard foliar fertilizers.',
      hi: 'उपयोग से पहले बोतल को अच्छी तरह हिलाएं। अधिकांश पर्णीय उर्वरकों के साथ संगत।',
    },
    packagingType: 'bottle',
    accentColor: '#143A26',
    labelColor: '#E2AE46',
    badge: 'new',
    featured: true,
  },
  {
    id: 'ks-boron-20',
    sku: 'KS-MIC-402',
    name: { en: 'KrishiSaathi BoroMax 20%', hi: 'कृषिसाथी बोरोमैक्स 20%' },
    subtitle: { en: 'Disodium Octaborate Tetrahydrate', hi: 'जल में घुलनशील बोरॉन 20%' },
    category: 'micronutrients',
    composition: {
      en: 'Water Soluble Boron (B) 20% minimum (FCO Approved)',
      hi: 'जल में घुलनशील बोरॉन (B) 20% न्यूनतम (FCO अनुमोदित)',
    },
    packVariants: [
      { size: '250 g', mrp: 260, price: 205 },
      { size: '500 g', mrp: 490, price: 385 },
    ],
    crops: ['fruits', 'vegetables', 'oilseeds', 'cotton', 'pulses'],
    usage: {
      en: 'Foliar spray: 1–1.5 g per litre of water at flowering and fruit-set stage.',
      hi: 'छिड़काव: फूल और फल बनने की अवस्था में 1–1.5 ग्राम प्रति लीटर पानी।',
    },
    safetyNote: {
      en: 'Do not exceed recommended boron dosage as excess may cause leaf tip burn.',
      hi: 'अनुशंसित बोरॉन मात्रा से अधिक उपयोग न करें।',
    },
    packagingType: 'pouch',
    accentColor: '#256642',
    labelColor: '#C8922A',
    badge: 'offer',
  },
  {
    id: 'ks-npk-005234',
    sku: 'KS-FERT-302',
    name: { en: 'KrishiSaathi BloomSol 00:52:34', hi: 'कृषिसाथी ब्लूमसॉल 00:52:34' },
    subtitle: { en: 'Mono Potassium Phosphate (MKP)', hi: 'मोनो पोटैशियम फॉस्फेट' },
    category: 'fertilizers',
    composition: {
      en: 'Water Soluble Phosphorus (P2O5) 52% + Potassium (K2O) 34%',
      hi: 'जल में घुलनशील फॉस्फोरस (P2O5) 52% + पोटाश (K2O) 34%',
    },
    packVariants: [
      { size: '1 kg', mrp: 280, price: 225 },
      { size: '5 kg', mrp: 1320, price: 1050 },
    ],
    crops: ['fruits', 'vegetables', 'cotton', 'wheat', 'paddy'],
    usage: {
      en: 'Foliar spray: 5–8 g per litre at pre-flowering and flowering stages.',
      hi: 'छिड़काव: फूल आने से पहले और फूल अवस्था में 5–8 ग्राम प्रति लीटर पानी।',
    },
    safetyNote: {
      en: 'Do not mix with calcium or magnesium fertilizers in the same tank.',
      hi: 'एक ही टैंक में कैल्शियम या मैग्नीशियम उर्वरकों के साथ न मिलाएं।',
    },
    packagingType: 'bag',
    accentColor: '#1C4F34',
    labelColor: '#E2AE46',
    badge: 'bestseller',
    featured: true,
  },
  {
    id: 'ks-amino-bloom',
    sku: 'KS-PGR-502',
    name: { en: 'KrishiSaathi AminoBloom Liquid', hi: 'कृषिसाथी अमीनोब्लूम तरल' },
    subtitle: { en: 'Hydrolyzed Plant Amino Acid Complex', hi: 'पादप अमीनो एसिड कॉम्प्लेक्स' },
    category: 'pgr',
    composition: {
      en: 'Plant-Derived Free Amino Acids 40% + Botanical Peptides',
      hi: 'पादप-आधारित मुक्त अमीनो एसिड 40% + वनस्पति पेप्टाइड्स',
    },
    packVariants: [
      { size: '250 ml', mrp: 420, price: 325 },
      { size: '500 ml', mrp: 790, price: 615 },
    ],
    crops: ['vegetables', 'fruits', 'pulses', 'oilseeds', 'cotton'],
    usage: {
      en: 'Foliar spray: 2 ml per litre of water during flowering and pod development.',
      hi: 'छिड़काव: फूल और फली विकास के समय 2 मिली प्रति लीटर पानी।',
    },
    safetyNote: {
      en: 'Keep cap tightly closed. Store in shade away from heat.',
      hi: 'ढक्कन कसकर बंद रखें। गर्मी से दूर छांव में रखें।',
    },
    packagingType: 'bottle',
    accentColor: '#B37D1C',
    labelColor: '#143A26',
    badge: 'new',
  },
  {
    id: 'ks-neem-rich',
    sku: 'KS-ORG-102',
    name: { en: 'KrishiSaathi NeemRich Organic Cake', hi: 'कृषिसाथी नीमरिच जैविक खली' },
    subtitle: { en: 'Cold-Pressed Organic Neem Manure', hi: 'कोल्ड-प्रेस्ड जैविक नीम खाद' },
    category: 'organic',
    composition: {
      en: '100% Natural Cold-Pressed Neem Seed Cake (Organic Carbon & Natural Bitters)',
      hi: '100% प्राकृतिक कोल्ड-प्रेस्ड नीम बीज खली (जैविक कार्बन युक्त)',
    },
    packVariants: [
      { size: '5 kg', mrp: 450, price: 360 },
      { size: '25 kg', mrp: 1950, price: 1580 },
    ],
    crops: ['vegetables', 'fruits', 'sugarcane', 'wheat', 'paddy'],
    usage: {
      en: 'Apply 50–100 kg per acre during field preparation or around orchard tree basins.',
      hi: 'खेत की तैयारी के समय 50–100 किग्रा प्रति एकड़ या बागवानी पेड़ों के चारों ओर डालें।',
    },
    safetyNote: {
      en: 'Store in a dry, ventilated area.',
      hi: 'सूखे और हवादार स्थान पर संग्रहीत करें।',
    },
    packagingType: 'bag',
    accentColor: '#3D7A38',
    labelColor: '#FAF7F0',
    badge: 'offer',
  },
  {
    id: 'ks-root-guard-bio',
    sku: 'KS-RC-202',
    name: { en: 'KrishiSaathi TrichoRoot Bio', hi: 'कृषिसाथी ट्राइकोरूट बायो' },
    subtitle: { en: 'Trichoderma Viride Bio-Enriched Powder', hi: 'ट्राइकोडर्मा विरिडी जैव-संवर्धित पाउडर' },
    category: 'root-care',
    composition: {
      en: 'Trichoderma viride 1.5% WP (2 × 10⁶ CFU/g minimum)',
      hi: 'ट्राइकोडर्मा विरिडी 1.5% WP (न्यूनतम 2 × 10⁶ CFU/g)',
    },
    packVariants: [
      { size: '500 g', mrp: 290, price: 229 },
      { size: '1 kg', mrp: 540, price: 420 },
    ],
    crops: ['vegetables', 'fruits', 'pulses', 'cotton', 'sugarcane'],
    usage: {
      en: 'Seed treatment: 10 g/kg seed. Soil application: 1–2 kg mixed with 50 kg FYM per acre.',
      hi: 'बीज उपचार: 10 ग्राम/किग्रा बीज। भूमि उपयोग: 1–2 किग्रा प्रति एकड़ गोबर खाद के साथ।',
    },
    safetyNote: {
      en: 'Use before expiry date on pack. Avoid mixing with chemical fungicides.',
      hi: 'पैक पर अंकित समाप्ति तिथि से पहले उपयोग करें। रासायनिक फफूंदनाशक के साथ न मिलाएं।',
    },
    packagingType: 'pouch',
    accentColor: '#5C3D28',
    labelColor: '#3D9B55',
    badge: 'new',
  },
  {
    id: 'ks-shield-insect',
    sku: 'KS-INS-601',
    name: { en: 'KrishiSaathi AgroShield 17.8 SL', hi: 'कृषिसाथी एग्रोशील्ड 17.8 SL' },
    subtitle: { en: 'Imidacloprid 17.8% SL (Regulatory Verified)', hi: 'इमिडाक्लोप्रिड 17.8% SL (सलाह प्रमाणित)' },
    category: 'insecticides',
    composition: {
      en: 'Imidacloprid 17.8% SL Systemic Formulation (CIB&RC Labelled)',
      hi: 'इमिडाक्लोप्रिड 17.8% SL सिस्टमिक फॉर्मूलेशन (CIB&RC लेबल)',
    },
    packVariants: [
      { size: '100 ml', mrp: 280, price: 225 },
      { size: '250 ml', mrp: 620, price: 495 },
    ],
    crops: ['cotton', 'paddy', 'vegetables', 'sugarcane'],
    usage: {
      en: 'Strictly as per CIB&RC label leaflet and local agronomist recommendation.',
      hi: 'केवल CIB&RC लेबल पत्रक और स्थानीय कृषि विशेषज्ञ की सलाह के अनुसार।',
    },
    safetyNote: {
      en: 'REGULATED PESTICIDE: Wear protective gloves and mask. Keep away from water bodies, bees, and children. Available via verified advisory / licensed dealer only.',
      hi: 'नियामक कीटनाशक: दस्ताने और मास्क पहनें। जल स्रोतों, मधुमक्खियों और बच्चों से दूर रखें। केवल प्रमाणित सलाह/लाइसेंस डीलर के माध्यम से उपलब्ध।',
    },
    packagingType: 'bottle',
    accentColor: '#8B3A2B',
    labelColor: '#E2AE46',
    regulatoryRestricted: true,
  },
  {
    id: 'ks-fungi-care',
    sku: 'KS-FNG-701',
    name: { en: 'KrishiSaathi CarbManco 75 WP', hi: 'कृषिसाथी कार्बमैंको 75 WP' },
    subtitle: { en: 'Carbendazim 12% + Mancozeb 63% WP', hi: 'कार्बेन्डाजिम 12% + मैंकोजेब 63% WP' },
    category: 'fungicides',
    composition: {
      en: 'Carbendazim 12% + Mancozeb 63% WP (CIB&RC Labelled)',
      hi: 'कार्बेन्डाजिम 12% + मैंकोजेब 63% WP (CIB&RC लेबल)',
    },
    packVariants: [
      { size: '250 g', mrp: 295, price: 240 },
      { size: '500 g', mrp: 560, price: 455 },
    ],
    crops: ['paddy', 'wheat', 'vegetables', 'fruits', 'oilseeds'],
    usage: {
      en: 'Strictly as per approved label leaflet and qualified agronomist guidance.',
      hi: 'केवल अनुमोदित लेबल पत्रक और योग्य कृषि विशेषज्ञ के मार्गदर्शन अनुसार।',
    },
    safetyNote: {
      en: 'REGULATED FUNGICIDE: Read full label leaflet before opening. Use protective gear. Requires verified advisory confirmation.',
      hi: 'नियामक फफूंदनाशक: खोलने से पहले पूरा लेबल पढ़ें। सुरक्षा उपकरण पहनें। प्रमाणित सलाह पुष्टि आवश्यक।',
    },
    packagingType: 'pouch',
    accentColor: '#2A5C6A',
    labelColor: '#FAF7F0',
    regulatoryRestricted: true,
  },
  {
    id: 'ks-weed-clear',
    sku: 'KS-HRB-801',
    name: { en: 'KrishiSaathi PendiGuard 30 EC', hi: 'कृषिसाथी पेंडीगार्ड 30 EC' },
    subtitle: { en: 'Pendimethalin 30% EC Pre-Emergence', hi: 'पेंडीमेथालिन 30% EC अंकुरण-पूर्व' },
    category: 'herbicides',
    composition: {
      en: 'Pendimethalin 30% EC Selective Pre-Emergence Formulation',
      hi: 'पेंडीमेथालिन 30% EC चयनात्मक अंकुरण-पूर्व फॉर्मूलेशन',
    },
    packVariants: [
      { size: '500 ml', mrp: 490, price: 395 },
      { size: '1 L', mrp: 920, price: 745 },
    ],
    crops: ['wheat', 'cotton', 'pulses', 'oilseeds'],
    usage: {
      en: 'Apply strictly as per CIB&RC label instructions within 0–3 days of sowing with adequate soil moisture.',
      hi: 'केवल CIB&RC लेबल निर्देशों के अनुसार बुवाई के 0–3 दिन के भीतर पर्याप्त नमी में उपयोग करें।',
    },
    safetyNote: {
      en: 'REGULATED HERBICIDE: Use dedicated herbicide nozzle. Keep away from non-target crops. Requires verified advisory confirmation.',
      hi: 'नियामक खरपतवारनाशक: अलग नोजल का उपयोग करें। प्रमाणित सलाह पुष्टि आवश्यक।',
    },
    packagingType: 'bottle',
    accentColor: '#6E5A28',
    labelColor: '#FAF7F0',
    regulatoryRestricted: true,
  },
];

export function calcDiscountPercent(mrp: number, price: number): number {
  if (mrp <= 0 || price >= mrp) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
