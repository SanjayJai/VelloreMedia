import type { ServiceSlug } from '@/data/seo/keyword-registry';
import type { ServiceFaqItem } from '@/data/services/service-catalog';

export type TamilNaduTier = '1A' | '1B' | '2' | '3';

export const TOP_10_DISTRICT_SLUGS = [
  'chennai',
  'kancheepuram',
  'vellore',
  'tiruvallur',
  'salem',
  'coimbatore',
  'viluppuram',
  'tirunelveli',
  'madurai',
  'tiruchirappalli',
] as const;

export type Top10DistrictSlug = (typeof TOP_10_DISTRICT_SLUGS)[number];

export function isTop10DistrictSlug(slug: string): slug is Top10DistrictSlug {
  return (TOP_10_DISTRICT_SLUGS as readonly string[]).includes(slug.toLowerCase());
}

export interface TamilNaduDistrictEntry {
  slug: string;
  name: string;
  tier: TamilNaduTier;
  headquarters: string;
  townsAndLocalities: string[];
  keyIndustries: string[];
  localContext: string;
  recommendedServices: ServiceSlug[];
  faqs: ServiceFaqItem[];
  indexable: boolean;
}

type DistrictSeed = {
  slug: string;
  name: string;
  tier: TamilNaduTier;
  headquarters: string;
  townsAndLocalities: string[];
  keyIndustries: string[];
  localContext: string;
  recommendedServices?: ServiceSlug[];
  customFaq?: ServiceFaqItem;
};

const DEFAULT_SERVICES: ServiceSlug[] = [
  'website-development',
  'seo-services',
  'digital-marketing',
  'instagram-video-editing',
  'meta-ads-management',
];

function createDistrict(seed: DistrictSeed): TamilNaduDistrictEntry {
  const recommendedServices = seed.recommendedServices ?? DEFAULT_SERVICES;
  const isTop10 = isTop10DistrictSlug(seed.slug);
  return {
    slug: seed.slug,
    name: seed.name,
    tier: seed.tier,
    headquarters: seed.headquarters,
    townsAndLocalities: seed.townsAndLocalities,
    keyIndustries: seed.keyIndustries,
    localContext: seed.localContext,
    recommendedServices,
    faqs: [
      ...(seed.customFaq ? [seed.customFaq] : []),
      {
        question: `Does VelloreMedia build websites and run digital marketing for businesses in ${seed.name} district?`,
        answer: `Yes. Based in Vellore, Tamil Nadu, VelloreMedia works with businesses across ${seed.townsAndLocalities.slice(0, 4).join(', ')} and the wider ${seed.name} district for website development, custom software, SEO, Instagram Reels editing, and Google/Meta Ads.`,
      },
      {
        question: `How do small businesses in ${seed.name} get started with VelloreMedia?`,
        answer:
          'Book a free discovery consultation via our Contact page. We review your current website or social profile, share a clear milestone scope, and recommend an affordable starting package.',
      },
    ],
    indexable: isTop10,
  };
}

export const TAMIL_NADU_DISTRICTS: TamilNaduDistrictEntry[] = [
  // Tier 1A — Home Market & Neighbouring Belt (4 Districts)
  createDistrict({
    slug: 'vellore',
    name: 'Vellore',
    tier: '1A',
    headquarters: 'Vellore',
    townsAndLocalities: ['Katpadi', 'Gandhi Nagar', 'Sathuvachari', 'Bagayam', 'Thorapadi', 'Gudiyatham', 'Pernambut', 'Pallikonda'],
    keyIndustries: ['Healthcare & Clinics', 'Higher Education & Coaching', 'Retail & Showrooms', 'Leather & MSME Manufacturing', 'Hospitality & Services'],
    localContext:
      'Vellore is VelloreMedia’s home base. Businesses across Katpadi, Gandhi Nagar, Sathuvachari, Bagayam, Thorapadi, Gudiyatham, Pernambut, and Pallikonda rely on fast mobile websites, Google Business Profile visibility, Instagram Reels, and targeted Google & Meta Ads to reach local families and regional buyers.',
    recommendedServices: ['website-development', 'custom-software-development', 'mobile-app-development', 'digital-marketing', 'seo-services', 'instagram-video-editing', 'google-ads-management', 'meta-ads-management'],
    customFaq: {
      question: 'Can we meet VelloreMedia in person in Vellore?',
      answer:
        'Yes. Being based in Vellore allows direct consultations for businesses across Katpadi, Sathuvachari, Gandhi Nagar, Gudiyatham, and nearby Ranipet and Tirupathur.',
    },
  }),
  createDistrict({
    slug: 'ranipet',
    name: 'Ranipet',
    tier: '1A',
    headquarters: 'Ranipet',
    townsAndLocalities: ['Ranipet', 'Arcot', 'Walajapet', 'Arakkonam', 'Sholinghur', 'SIPCOT Ranipet'],
    keyIndustries: ['Leather & Footwear Manufacturing', 'Engineering & SIPCOT Industrial Units', 'Healthcare', 'Retail & Traders'],
    localContext:
      'Adjacent to Vellore, Ranipet’s SIPCOT industrial units, leather exporters, and commercial hubs in Arcot, Walajapet, and Arakkonam need B2B websites, custom inventory/order portals, and Google Search visibility.',
    recommendedServices: ['website-development', 'custom-software-development', 'seo-services', 'google-ads-management'],
  }),
  createDistrict({
    slug: 'tirupathur',
    name: 'Tirupathur',
    tier: '1A',
    headquarters: 'Tirupathur',
    townsAndLocalities: ['Tirupathur', 'Ambur', 'Vaniyambadi', 'Natrampalli', 'Yelagiri'],
    keyIndustries: ['Leather & Footwear Exports (Ambur/Vaniyambadi)', 'Hospitality & Tourism (Yelagiri)', 'Retail & Education'],
    localContext:
      'With thriving footwear manufacturing in Ambur and Vaniyambadi alongside Yelagiri’s resorts and Tirupathur’s local commerce, businesses here benefit from export-ready B2B sites, resort booking portals, and Meta/Google Ads.',
  }),
  createDistrict({
    slug: 'tiruvannamalai',
    name: 'Tiruvannamalai',
    tier: '1A',
    headquarters: 'Tiruvannamalai',
    townsAndLocalities: ['Tiruvannamalai', 'Arni', 'Polur', 'Chengam', 'Vandavasi', 'Cheyyar'],
    keyIndustries: ['Silk Sarees & Handloom (Arni)', 'Hospitality & Pilgrim Stays', 'Agriculture & Rice Mills', 'Local Retail'],
    localContext:
      'From hospitality stays near Arunachaleswarar temple and Arni’s famed silk saree merchants to Cheyyar industrial growth, VelloreMedia delivers fast e-commerce sites, direct-booking web platforms, and Tamil/English Reels.',
  }),

  // Tier 1B — Major TN Commercial Metros (8 Districts)
  createDistrict({
    slug: 'chennai',
    name: 'Chennai',
    tier: '1B',
    headquarters: 'Chennai',
    townsAndLocalities: ['T. Nagar', 'Anna Nagar', 'OMR', 'Guindy', 'Velachery', 'Adyar', 'Ambattur', 'Porur'],
    keyIndustries: ['IT & SaaS', 'Healthcare & Hospitals', 'Retail & Jewellery', 'Automotive & Manufacturing', 'Education'],
    localContext:
      'Just two hours from Vellore along NH48, Chennai’s competitive metro market rewards fast Core Web Vitals, crisp UX, technical SEO, and disciplined ad spend—delivered by VelloreMedia without inflated metro agency pricing.',
    recommendedServices: ['website-development', 'custom-software-development', 'mobile-app-development', 'seo-services', 'google-ads-management', 'meta-ads-management'],
  }),
  createDistrict({
    slug: 'coimbatore',
    name: 'Coimbatore',
    tier: '1B',
    headquarters: 'Coimbatore',
    townsAndLocalities: ['RS Puram', 'Gandhipuram', 'Peelamedu', 'Saravanampatti', 'Pollachi', 'Mettupalayam'],
    keyIndustries: ['Engineering & Pumps', 'Textiles & Foundry', 'IT Parks', 'Healthcare', 'Higher Education'],
    localContext:
      'Coimbatore’s industrial manufacturers, SaaS startups, and retail brands partner with VelloreMedia for B2B product websites, custom ERP/CRM portals, technical SEO, and pan-India Google Ads.',
    recommendedServices: ['website-development', 'custom-software-development', 'digital-marketing', 'seo-services', 'google-ads-management'],
  }),
  createDistrict({
    slug: 'madurai',
    name: 'Madurai',
    tier: '1B',
    headquarters: 'Madurai',
    townsAndLocalities: ['Anna Nagar Madurai', 'KK Nagar', 'Mattuthavani', 'Thirumangalam', 'Melur'],
    keyIndustries: ['Textiles & Garments', 'Healthcare & Multi-Specialty Clinics', 'Food & Hospitality', 'Education'],
    localContext:
      'Southern Tamil Nadu’s commercial capital blends heritage retail with growing healthcare and education hubs. VelloreMedia supports Madurai brands with e-commerce websites, Local SEO, and Tamil Reels marketing.',
  }),
  createDistrict({
    slug: 'tiruchirappalli',
    name: 'Tiruchirappalli',
    tier: '1B',
    headquarters: 'Tiruchirappalli (Trichy)',
    townsAndLocalities: ['Thillai Nagar', 'Cantonment', 'Srirangam', 'KK Nagar Trichy', 'Thuvakudi', 'Manapparai'],
    keyIndustries: ['Heavy Engineering & Fabrication', 'Education & Coaching', 'Healthcare', 'Jewellery & Retail'],
    localContext:
      'Central Tamil Nadu’s engineering, educational, and retail hub in Trichy uses fast business websites, Local SEO, and targeted Meta/Google Search campaigns to expand statewide.',
  }),
  createDistrict({
    slug: 'salem',
    name: 'Salem',
    tier: '1B',
    headquarters: 'Salem',
    townsAndLocalities: ['Fairlands', 'Hasthampatti', 'Five Roads', 'Attur', 'Mettur', 'Omalur', 'Yercaud'],
    keyIndustries: ['Steel & Industrial', 'Textiles & Sago', 'Healthcare', 'Hospitality (Yercaud)', 'Retail'],
    localContext:
      'Salem’s industrial traders, clinics, and Yercaud resorts leverage VelloreMedia’s custom portals, responsive websites, and localized ad funnels.',
  }),
  createDistrict({
    slug: 'tiruppur',
    name: 'Tiruppur',
    tier: '1B',
    headquarters: 'Tiruppur',
    townsAndLocalities: ['Avinashi Road', 'Kumaran Road', 'Palladam', 'Dharapuram', 'Udumalaipettai'],
    keyIndustries: ['Knitwear & Apparel Exports', 'D2C Clothing Brands', 'Textile Machinery'],
    localContext:
      'India’s knitwear capital needs clean B2B exporter websites, D2C e-commerce storefronts, and high-converting Instagram Reels + Meta Ads for domestic and international buyers.',
    recommendedServices: ['website-development', 'instagram-video-editing', 'meta-ads-management', 'seo-services'],
  }),
  createDistrict({
    slug: 'erode',
    name: 'Erode',
    tier: '1B',
    headquarters: 'Erode',
    townsAndLocalities: ['Perundurai', 'Gobichettipalayam', 'Bhavani', 'Sathyamangalam', 'SIPCOT Perundurai'],
    keyIndustries: ['Textiles & Handloom', 'Turmeric & Agro-Trade', 'SIPCOT Manufacturing', 'Education'],
    localContext:
      'Erode’s textile merchants, agro-processors, and SIPCOT factories partner with VelloreMedia for B2B websites, inventory software, and search marketing.',
  }),
  createDistrict({
    slug: 'krishnagiri',
    name: 'Krishnagiri',
    tier: '1B',
    headquarters: 'Krishnagiri',
    townsAndLocalities: ['Hosur', 'Krishnagiri', 'SIPCOT Hosur', 'Denkanikottai', 'Pochampalli'],
    keyIndustries: ['EV & Automotive Manufacturing (Hosur)', 'Precision Engineering', 'Granite & Mango Processing', 'Real Estate'],
    localContext:
      'Anchoring the Hosur industrial belt between Vellore and Bengaluru, Krishnagiri businesses rely on modern corporate websites, custom ERP/vendor portals, and B2B lead generation.',
  }),

  // Tier 2 — Regional Industrial & Educational Hubs (12 Districts)
  createDistrict({
    slug: 'chengalpattu',
    name: 'Chengalpattu',
    tier: '2',
    headquarters: 'Chengalpattu',
    townsAndLocalities: ['Tambaram', 'Chromepet', 'Mahindra World City', 'Maraimalai Nagar', 'Mahabalipuram', 'Guduvanchery'],
    keyIndustries: ['IT & Industrial Corridors', 'Automotive', 'Real Estate', 'Hospitality', 'Education'],
    localContext:
      'Covering fast-growing southern Chennai suburbs and Mahindra World City, Chengalpattu businesses need responsive websites, Local SEO, and lead-capture ads.',
  }),
  createDistrict({
    slug: 'kancheepuram',
    name: 'Kancheepuram',
    tier: '2',
    headquarters: 'Kancheepuram',
    townsAndLocalities: ['Kancheepuram', 'Sriperumbudur', 'Oragadam', 'Walajabad'],
    keyIndustries: ['Silk Saree Weaving & Retail', 'Automotive & Electronics (Sriperumbudur/Oragadam)', 'Tourism'],
    localContext:
      'Connecting traditional Kancheepuram silk heritage brands with D2C e-commerce alongside industrial suppliers in Oragadam and Sriperumbudur.',
  }),
  createDistrict({
    slug: 'tiruvallur',
    name: 'Tiruvallur',
    tier: '2',
    headquarters: 'Tiruvallur',
    townsAndLocalities: ['Avadi', 'Ambattur Industrial Belt', 'Poonamallee', 'Gummidipoondi', 'Tiruttani'],
    keyIndustries: ['Industrial Manufacturing', 'Logistics & Warehousing', 'Education', 'Residential Real Estate'],
    localContext:
      'Tiruvallur’s industrial estates and suburban residential corridors use VelloreMedia for B2B websites, custom tracking tools, and localized search visibility.',
  }),
  createDistrict({
    slug: 'thanjavur',
    name: 'Thanjavur',
    tier: '2',
    headquarters: 'Thanjavur',
    townsAndLocalities: ['Thanjavur', 'Kumbakonam', 'Pattukkottai', 'Thiruvaiyaru'],
    keyIndustries: ['Education & Universities', 'Cultural Tourism & Hospitality', 'Agro-Trade', 'Handicrafts & Brassware'],
    localContext:
      'Thanjavur and Kumbakonam’s institutions, hospitality brands, and artisan D2C stores grow online through fast websites, Local SEO, and Reels storytelling.',
  }),
  createDistrict({
    slug: 'thoothukudi',
    name: 'Thoothukudi',
    tier: '2',
    headquarters: 'Thoothukudi (Tuticorin)',
    townsAndLocalities: ['Thoothukudi', 'Kovilpatti', 'Tiruchendur', 'Kayalpattinam'],
    keyIndustries: ['Port & Maritime Logistics', 'Salt & Chemical Exports', 'Seafood & Food Brands', 'Retail'],
    localContext:
      'Tamil Nadu’s major port city needs export-ready corporate websites, logistics portals, and pan-India B2B SEO.',
  }),
  createDistrict({
    slug: 'tirunelveli',
    name: 'Tirunelveli',
    tier: '2',
    headquarters: 'Tirunelveli',
    townsAndLocalities: ['Palayamkottai', 'Vannarpettai', 'Ambasamudram', 'Valliyoor'],
    keyIndustries: ['IT Park & Services', 'Education', 'Healthcare', 'Food & Retail Brands'],
    localContext:
      'Tirunelveli’s educational, healthcare, and growing IT ecosystem uses modern web platforms, social media, and Local SEO.',
  }),
  createDistrict({
    slug: 'dindigul',
    name: 'Dindigul',
    tier: '2',
    headquarters: 'Dindigul',
    townsAndLocalities: ['Dindigul', 'Palani', 'Kodaikanal', 'Oddanchatram'],
    keyIndustries: ['Hospitality & Tourism (Kodaikanal)', 'Leather & Textiles', 'Food & Hospitality', 'Agri-Trade'],
    localContext:
      'From Kodaikanal resorts and Palani hospitality to Dindigul’s food and textile brands, VelloreMedia builds direct-booking sites and high-reach Reels campaigns.',
  }),
  createDistrict({
    slug: 'karur',
    name: 'Karur',
    tier: '2',
    headquarters: 'Karur',
    townsAndLocalities: ['Karur', 'Kulithalai', 'Aravakurichi'],
    keyIndustries: ['Home Textiles & Exports', 'Bus Body Building', 'Paper & Packaging'],
    localContext:
      'Karur’s globally recognized home-textile exporters and industrial manufacturers benefit from crisp international B2B showcase websites and custom order portals.',
  }),
  createDistrict({
    slug: 'namakkal',
    name: 'Namakkal',
    tier: '2',
    headquarters: 'Namakkal',
    townsAndLocalities: ['Namakkal', 'Tiruchengode', 'Rasipuram', 'Paramathi Velur'],
    keyIndustries: ['Transport & Logistics', 'Poultry & Agro-Feed', 'Rig & Body Building', 'Education'],
    localContext:
      'Namakkal and Tiruchengode’s logistics operators, educational campuses, and agro businesses benefit from custom fleet/operations dashboards and web presence.',
  }),
  createDistrict({
    slug: 'cuddalore',
    name: 'Cuddalore',
    tier: '2',
    headquarters: 'Cuddalore',
    townsAndLocalities: ['Cuddalore', 'Chidambaram', 'Neyveli', 'Panruti', 'Vriddhachalam'],
    keyIndustries: ['Chemicals & SIPCOT', 'Power & Engineering (Neyveli)', 'Education (Chidambaram)', 'Cashew & Agro Processing (Panruti)'],
    localContext:
      'Supporting Cuddalore, Neyveli, Chidambaram, and Panruti businesses with D2C websites, B2B catalogs, and regional Google/Meta marketing.',
  }),
  createDistrict({
    slug: 'viluppuram',
    name: 'Viluppuram',
    tier: '2',
    headquarters: 'Viluppuram',
    townsAndLocalities: ['Viluppuram', 'Tindivanam', 'Gingee', 'Vikravandi'],
    keyIndustries: ['Agri-Commerce', 'Education', 'Highway Hospitality & Retail'],
    localContext:
      'Located along the central Chennai–Trichy highway, Viluppuram and Tindivanam businesses leverage affordable websites and Local SEO to stand out.',
  }),
  createDistrict({
    slug: 'kanniyakumari',
    name: 'Kanniyakumari',
    tier: '2',
    headquarters: 'Nagercoil',
    townsAndLocalities: ['Nagercoil', 'Marthandam', 'Kanyakumari', 'Colachel'],
    keyIndustries: ['Healthcare & Colleges', 'Tourism & Resorts', 'Rubber & Cashew Trade', 'IT Services'],
    localContext:
      'Nagercoil and Kanniyakumari businesses use responsive websites, hospitality booking funnels, and Local SEO to reach visitors and regional buyers.',
  }),

  // Tier 3 — Remaining Statewide Districts (14 Districts)
  createDistrict({
    slug: 'ariyalur',
    name: 'Ariyalur',
    tier: '3',
    headquarters: 'Ariyalur',
    townsAndLocalities: ['Ariyalur', 'Jayankondam', 'Sendurai'],
    keyIndustries: ['Cement & Mineral Suppliers', 'Agri-Trade', 'Local Retail & Services'],
    localContext:
      'Helping contractors, suppliers, and local businesses in Ariyalur establish credible digital profiles, fast websites, and local search visibility.',
  }),
  createDistrict({
    slug: 'dharmapuri',
    name: 'Dharmapuri',
    tier: '3',
    headquarters: 'Dharmapuri',
    townsAndLocalities: ['Dharmapuri', 'Harur', 'Palacode', 'Hogenakkal'],
    keyIndustries: ['Horticulture & Agro-Trade', 'Hospitality (Hogenakkal)', 'Granite & Local Retail'],
    localContext:
      'Connecting Dharmapuri agro-producers, resorts, and retail businesses with buyers across Tamil Nadu through mobile-first websites and social media.',
  }),
  createDistrict({
    slug: 'kallakurichi',
    name: 'Kallakurichi',
    tier: '3',
    headquarters: 'Kallakurichi',
    townsAndLocalities: ['Kallakurichi', 'Ulundurpet', 'Sankarapuram', 'Chinnasalem'],
    keyIndustries: ['Agro & Sugar Processing', 'Retail & Jewellery', 'Local Services'],
    localContext:
      'Supporting emerging small businesses and traders across Kallakurichi with affordable starter websites, WhatsApp lead flows, and local SEO.',
  }),
  createDistrict({
    slug: 'mayiladuthurai',
    name: 'Mayiladuthurai',
    tier: '3',
    headquarters: 'Mayiladuthurai',
    townsAndLocalities: ['Mayiladuthurai', 'Sirkazhi', 'Kuthalam', 'Tarangambadi'],
    keyIndustries: ['Tourism & Heritage', 'Agriculture', 'Education & Local Commerce'],
    localContext:
      'Helping heritage hospitality, educational institutions, and retail stores in Mayiladuthurai build trustworthy search and Instagram presence.',
  }),
  createDistrict({
    slug: 'nagapattinam',
    name: 'Nagapattinam',
    tier: '3',
    headquarters: 'Nagapattinam',
    townsAndLocalities: ['Nagapattinam', 'Velankanni', 'Vedaranyam', 'Kilvelur'],
    keyIndustries: ['Coastal Tourism & Hospitality (Velankanni)', 'Marine & Fisheries Trade', 'Retail'],
    localContext:
      'Enabling hotels, coastal traders, and service providers in Nagapattinam and Velankanni to capture direct online bookings and local searches.',
  }),
  createDistrict({
    slug: 'nilgiris',
    name: 'The Nilgiris',
    tier: '3',
    headquarters: 'Udhagamandalam (Ooty)',
    townsAndLocalities: ['Ooty', 'Coonoor', 'Kotagiri', 'Gudalur'],
    keyIndustries: ['Tea Estates & Specialty D2C', 'Resorts & Homestays', 'Eco-Tourism'],
    localContext:
      'Powering direct-booking resort websites, specialty tea & chocolate e-commerce stores, and high-engagement Reels for Nilgiris brands.',
  }),
  createDistrict({
    slug: 'perambalur',
    name: 'Perambalur',
    tier: '3',
    headquarters: 'Perambalur',
    townsAndLocalities: ['Perambalur', 'Veppanthattai', 'Kunnam'],
    keyIndustries: ['Agri-Commerce (Maize/Onion)', 'Education', 'Retail & Services'],
    localContext:
      'Providing Perambalur educational institutions, traders, and SMEs with clean websites, Local SEO, and affordable digital marketing.',
  }),
  createDistrict({
    slug: 'pudukkottai',
    name: 'Pudukkottai',
    tier: '3',
    headquarters: 'Pudukkottai',
    townsAndLocalities: ['Pudukkottai', 'Aranthangi', 'Iluppur', 'Ponnamaravathi'],
    keyIndustries: ['Agriculture & Dairy', 'Heritage Tourism', 'Retail & Clinics'],
    localContext:
      'Supporting Pudukkottai small businesses, clinics, and traders with clear websites, Google Business Profile optimization, and Reels marketing.',
  }),
  createDistrict({
    slug: 'ramanathapuram',
    name: 'Ramanathapuram',
    tier: '3',
    headquarters: 'Ramanathapuram',
    townsAndLocalities: ['Ramanathapuram', 'Rameswaram', 'Paramakudi', 'Kilakarai'],
    keyIndustries: ['Tourism & Pilgrim Hospitality (Rameswaram)', 'Seafood & Coastal Exports', 'Retail'],
    localContext:
      'Helping Rameswaram hotels, travel operators, and Ramanathapuram traders drive direct bookings and regional online orders.',
  }),
  createDistrict({
    slug: 'sivaganga',
    name: 'Sivaganga',
    tier: '3',
    headquarters: 'Sivaganga',
    townsAndLocalities: ['Karaikudi', 'Sivaganga', 'Devakottai', 'Manamadurai'],
    keyIndustries: ['Chettinad Heritage Hospitality & Cuisine', 'Tiles & Crafts', 'Education'],
    localContext:
      'Enabling Karaikudi’s heritage stays, food brands, and local businesses to expand across India with fast websites and Reels storytelling.',
  }),
  createDistrict({
    slug: 'tenkasi',
    name: 'Tenkasi',
    tier: '3',
    headquarters: 'Tenkasi',
    townsAndLocalities: ['Tenkasi', 'Courtallam', 'Sankarankovil', 'Kadayanallur'],
    keyIndustries: ['Tourism & Resorts (Courtallam)', 'Textiles', 'Agro & Spices'],
    localContext:
      'Helping Courtallam resorts, spice sellers, and Tenkasi businesses reach Tamil Nadu audiences through websites, Local SEO, and Meta Ads.',
  }),
  createDistrict({
    slug: 'theni',
    name: 'Theni',
    tier: '3',
    headquarters: 'Theni',
    townsAndLocalities: ['Theni', 'Bodinayakanur', 'Cumbum', 'Periyakulam'],
    keyIndustries: ['Cardamom, Coffee & Spice Exports', 'Tourism (Meghamalai)', 'Retail'],
    localContext:
      'Supporting Theni’s spice merchants, agro-exporters, and hospitality brands with e-commerce websites and search visibility.',
  }),
  createDistrict({
    slug: 'tiruvarur',
    name: 'Tiruvarur',
    tier: '3',
    headquarters: 'Tiruvarur',
    townsAndLocalities: ['Tiruvarur', 'Mannargudi', 'Thiruthuraipoondi', 'Nannilam'],
    keyIndustries: ['Agriculture & Rice Milling', 'Education', 'Local Retail & Clinics'],
    localContext:
      'Equipping Tiruvarur and Mannargudi businesses with affordable mobile websites, billing software, and local search visibility.',
  }),
  createDistrict({
    slug: 'virudhunagar',
    name: 'Virudhunagar',
    tier: '3',
    headquarters: 'Virudhunagar',
    townsAndLocalities: ['Sivakasi', 'Virudhunagar', 'Rajapalayam', 'Aruppukkottai', 'Sattur'],
    keyIndustries: ['Printing & Packaging (Sivakasi)', 'Textiles & Surgical Cotton (Rajapalayam)', 'Agro-Oils & Spices'],
    localContext:
      'Serving Sivakasi’s printing & packaging firms, Rajapalayam textile businesses, and Virudhunagar’s B2B traders with custom catalogs, software, and pan-India SEO.',
  }),
];

export const TOP_10_TAMIL_NADU_DISTRICTS: TamilNaduDistrictEntry[] = TAMIL_NADU_DISTRICTS.filter((item) =>
  isTop10DistrictSlug(item.slug),
);

export function getTamilNaduDistrictBySlug(slug: string): TamilNaduDistrictEntry | undefined {
  return TAMIL_NADU_DISTRICTS.find((item) => item.slug === slug);
}
