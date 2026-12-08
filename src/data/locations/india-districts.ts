import type { ServiceFaqItem } from '@/data/services/service-catalog';

export interface NationalDistrictEntry {
  stateSlug: string;
  stateName: string;
  slug: string;
  name: string;
  keyIndustries: string[];
  localities: string[];
  localContext: string;
  faqs: ServiceFaqItem[];
  indexable: boolean;
}

export interface DistinctCityEntry {
  stateSlug: string;
  districtSlug: string;
  districtName: string;
  slug: string;
  name: string;
  keyIndustries: string[];
  localContext: string;
  faqs: ServiceFaqItem[];
  indexable: boolean;
}

export const NATIONAL_DISTRICTS: NationalDistrictEntry[] = [
  {
    stateSlug: 'karnataka',
    stateName: 'Karnataka',
    slug: 'bengaluru-urban',
    name: 'Bengaluru',
    keyIndustries: ['SaaS & Tech Startups', 'D2C Brands', 'Healthcare', 'Real Estate'],
    localities: ['Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout', 'Electronic City', 'Jayanagar'],
    localContext:
      'Located just a few hours from Vellore along NH48/NH44, Bengaluru startups and SMEs work with VelloreMedia for Next.js web builds, custom MVP software, technical SEO, and affordable paid campaign retainers.',
    faqs: [
      {
        question: 'Can Bengaluru startups hire VelloreMedia for Next.js and MVP builds?',
        answer:
          'Yes. We build TypeScript, Next.js, React, and Node.js products in clear sprint milestones with transparent pricing.',
      },
    ],
    indexable: true,
  },
  {
    stateSlug: 'karnataka',
    stateName: 'Karnataka',
    slug: 'mysuru',
    name: 'Mysuru',
    keyIndustries: ['IT & Education', 'Heritage Hospitality', 'Healthcare', 'Retail'],
    localities: ['Saraswathipuram', 'Vijayanagar', 'Hebbal Industrial Area', 'Gokulam'],
    localContext:
      'Mysuru institutions, clinics, and D2C brands work with VelloreMedia for fast websites, Local SEO, and Instagram Reels.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'telangana',
    stateName: 'Telangana',
    slug: 'hyderabad',
    name: 'Hyderabad',
    keyIndustries: ['IT & Pharma', 'Healthcare', 'EdTech', 'Real Estate'],
    localities: ['HITEC City', 'Gachibowli', 'Banjara Hills', 'Madhapur', 'Secunderabad'],
    localContext:
      'Hyderabad companies partner with VelloreMedia for fast conversion websites, custom CRM/billing portals, SEO, and Google/Meta Ads.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'andhra-pradesh',
    stateName: 'Andhra Pradesh',
    slug: 'tirupati',
    name: 'Tirupati & Chittoor Belt',
    keyIndustries: ['Hospitality & Pilgrim Tourism', 'Healthcare', 'Education', 'Retail'],
    localities: ['Tirupati', 'Chittoor', 'Renigunta', 'Sri City Corridor'],
    localContext:
      'Bordering Vellore directly, Tirupati and Chittoor businesses enjoy convenient regional collaboration with VelloreMedia for booking websites, Local SEO, and Reels marketing.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'andhra-pradesh',
    stateName: 'Andhra Pradesh',
    slug: 'visakhapatnam',
    name: 'Visakhapatnam',
    keyIndustries: ['Port Logistics', 'IT & Startups', 'Healthcare', 'Hospitality'],
    localities: ['MVP Colony', 'Madhurawada', 'Dwaraka Nagar', 'Gajuwaka'],
    localContext:
      'Visakhapatnam enterprises and retail businesses collaborate with VelloreMedia for corporate sites, custom software, and search marketing.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'kerala',
    stateName: 'Kerala',
    slug: 'ernakulam',
    name: 'Kochi (Ernakulam)',
    keyIndustries: ['Tourism & Hospitality', 'Retail & Jewellery', 'IT & Exports', 'Healthcare'],
    localities: ['Edappally', 'Kakkanad', 'MG Road', 'Fort Kochi', 'Aluva'],
    localContext:
      'Kochi brands leverage VelloreMedia for high-speed websites, e-commerce platforms, Instagram Reels editing, and paid acquisition.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'kerala',
    stateName: 'Kerala',
    slug: 'thiruvananthapuram',
    name: 'Thiruvananthapuram',
    keyIndustries: ['Technopark IT', 'Tourism', 'Education', 'Healthcare'],
    localities: ['Technopark', 'Kowdiar', 'Kazhakkoottam', 'Pattom'],
    localContext:
      'Supporting Thiruvananthapuram hospitality, clinics, and service firms with technical SEO and custom web apps.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'maharashtra',
    stateName: 'Maharashtra',
    slug: 'mumbai',
    name: 'Mumbai',
    keyIndustries: ['D2C & Consumer Brands', 'Finance & Advisory', 'Healthcare', 'Media'],
    localities: ['Andheri', 'Bandra', 'Lower Parel', 'Powai', 'Thane'],
    localContext:
      'Mumbai businesses partner remotely with VelloreMedia for agile web engineering, Reels creative production, and ROAS-focused Google & Meta Ads.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'maharashtra',
    stateName: 'Maharashtra',
    slug: 'pune',
    name: 'Pune',
    keyIndustries: ['SaaS & Engineering', 'Manufacturing', 'Education', 'Real Estate'],
    localities: ['Hinjewadi', 'Baner', 'Kothrud', 'Viman Nagar', 'Pimpri-Chinchwad'],
    localContext:
      'Pune startups and industrial businesses use VelloreMedia’s custom web platforms, technical SEO, and lead-generation ads.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'delhi',
    stateName: 'Delhi (NCT)',
    slug: 'new-delhi',
    name: 'New Delhi',
    keyIndustries: ['B2B Consulting', 'D2C E-Commerce', 'Education', 'Healthcare'],
    localities: ['Connaught Place', 'South Extension', 'Saket', 'Dwarka', 'Nehru Place'],
    localContext:
      'Serving Delhi NCR firms with conversion-focused websites, competitive Google Ads, SEO, and short-form Reels.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'gujarat',
    stateName: 'Gujarat',
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    keyIndustries: ['Textiles & Pharma', 'B2B Manufacturing', 'D2C Brands', 'IT Services'],
    localities: ['SG Highway', 'Navrangpura', 'Prahlad Nagar', 'Naroda'],
    localContext:
      'Helping Ahmedabad manufacturers and D2C brands scale online catalogs and search visibility.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'west-bengal',
    stateName: 'West Bengal',
    slug: 'kolkata',
    name: 'Kolkata',
    keyIndustries: ['Retail & Apparels', 'Healthcare', 'Education', 'Logistics'],
    localities: ['Salt Lake Sector V', 'Park Street', 'New Town', 'Ballygunge'],
    localContext:
      'Building fast e-commerce sites, SEO programs, and paid social funnels for Kolkata businesses.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'rajasthan',
    stateName: 'Rajasthan',
    slug: 'jaipur',
    name: 'Jaipur',
    keyIndustries: ['Hospitality', 'Jewelry & Handicrafts D2C', 'Education'],
    localities: ['C-Scheme', 'Malviya Nagar', 'Vaishali Nagar', 'Mansarovar'],
    localContext:
      'Empowering Jaipur D2C and hospitality brands with conversion websites and Reels marketing.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'puducherry',
    stateName: 'Puducherry',
    slug: 'puducherry',
    name: 'Puducherry',
    keyIndustries: ['Tourism & Boutique Hotels', 'Wellness', 'Education', 'Retail'],
    localities: ['White Town', 'Auroville Corridor', 'Lawspet', 'Anna Nagar Puducherry'],
    localContext:
      'Close to Vellore, Puducherry hospitality and retail businesses partner with VelloreMedia for booking sites, Local SEO, and Instagram Reels.',
    faqs: [],
    indexable: true,
  },
];

export const DISTINCT_TN_CITIES: DistinctCityEntry[] = [
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'krishnagiri',
    districtName: 'Krishnagiri',
    slug: 'hosur',
    name: 'Hosur',
    keyIndustries: ['EV & Automotive Supply Chain', 'Precision Manufacturing', 'Real Estate', 'Retail'],
    localContext:
      'As Tamil Nadu’s fastest-growing industrial and EV hub bordering Bengaluru, Hosur manufacturers, suppliers, and local businesses need corporate B2B sites, vendor software portals, and search marketing.',
    faqs: [
      {
        question: 'Do you build B2B supplier websites and portals for Hosur SIPCOT companies?',
        answer:
          'Yes. We build clean capability showcase websites, product catalogs, and custom vendor/inventory dashboards.',
      },
    ],
    indexable: true,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'vellore',
    districtName: 'Vellore',
    slug: 'gudiyatham',
    name: 'Gudiyatham',
    keyIndustries: ['Textiles & Lungis', 'Safety Matches & Agro Trade', 'Local Clinics & Retail'],
    localContext:
      'Just west of Vellore city, Gudiyatham manufacturers, wholesale merchants, and local service providers use VelloreMedia for affordable websites, billing software, and local Google Maps visibility.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'tirupathur',
    districtName: 'Tirupathur',
    slug: 'ambur',
    name: 'Ambur',
    keyIndustries: ['Leather & Footwear Manufacturing', 'Export Houses', 'Hospitality & Retail'],
    localContext:
      'India’s prominent leather and footwear manufacturing town near Vellore relies on export-ready B2B websites, catalog portals, and custom order tracking.',
    faqs: [],
    indexable: false,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'tirupathur',
    districtName: 'Tirupathur',
    slug: 'vaniyambadi',
    name: 'Vaniyambadi',
    keyIndustries: ['Leather Processing & Exports', 'Education', 'Retail & Trading'],
    localContext:
      'Supporting Vaniyambadi exporters, educational institutions, and local traders with crisp websites and Local SEO.',
    faqs: [],
    indexable: false,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'ranipet',
    districtName: 'Ranipet',
    slug: 'arcot',
    name: 'Arcot',
    keyIndustries: ['Retail Showrooms', 'Healthcare', 'Agro & Hardware Trading'],
    localContext:
      'Located minutes from Vellore, Arcot businesses work directly with VelloreMedia for business websites, Local SEO, and Meta lead ads.',
    faqs: [],
    indexable: false,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'ranipet',
    districtName: 'Ranipet',
    slug: 'walajapet',
    name: 'Walajapet',
    keyIndustries: ['Silk & Handloom Trading', 'SIPCOT Support Services', 'Retail'],
    localContext:
      'Helping Walajapet merchants and service providers establish strong mobile websites and Google Business visibility.',
    faqs: [],
    indexable: false,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'thanjavur',
    districtName: 'Thanjavur',
    slug: 'kumbakonam',
    name: 'Kumbakonam',
    keyIndustries: ['Heritage Hospitality', 'Jewellery & Silk', 'Brassware & Coffee D2C', 'Education'],
    localContext:
      'Kumbakonam’s specialty coffee/brassware D2C brands, lodges, and retail stores reach buyers across India via e-commerce websites and Reels.',
    faqs: [],
    indexable: false,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'virudhunagar',
    districtName: 'Virudhunagar',
    slug: 'sivakasi',
    name: 'Sivakasi',
    keyIndustries: ['Commercial Printing & Packaging', 'Boxes & Stationery Exports', 'B2B Manufacturing'],
    localContext:
      'India’s printing & packaging hub in Sivakasi uses B2B product websites, quotation portals, and pan-India Google Search Ads to win commercial print clients.',
    faqs: [],
    indexable: false,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'coimbatore',
    districtName: 'Coimbatore',
    slug: 'pollachi',
    name: 'Pollachi',
    keyIndustries: ['Coir & Coconut Exports', 'Farmstays & Tourism', 'Agro-Machinery'],
    localContext:
      'Serving Pollachi coir exporters, homestays, and agro-businesses with clean websites and regional digital marketing.',
    faqs: [],
    indexable: true,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'kanniyakumari',
    districtName: 'Kanniyakumari',
    slug: 'nagercoil',
    name: 'Nagercoil',
    keyIndustries: ['Healthcare & Clinics', 'Colleges', 'Retail & Jewellery', 'IT Services'],
    localContext:
      'Supporting Nagercoil clinics, retailers, and educational brands with fast websites, Local SEO, and Instagram Reels.',
    faqs: [],
    indexable: false,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'nilgiris',
    districtName: 'The Nilgiris',
    slug: 'ooty',
    name: 'Ooty (Udhagamandalam)',
    keyIndustries: ['Resorts & Homestays', 'Tea & Chocolate D2C', 'Eco-Tourism'],
    localContext:
      'Helping Ooty resorts and specialty tea/chocolate sellers drive direct online bookings and D2C sales.',
    faqs: [],
    indexable: false,
  },
  {
    stateSlug: 'tamil-nadu',
    districtSlug: 'cuddalore',
    districtName: 'Cuddalore',
    slug: 'neyveli',
    name: 'Neyveli',
    keyIndustries: ['Industrial Contractors', 'Education', 'Local Retail & Clinics'],
    localContext:
      'Equipping Neyveli contractors, institutes, and local businesses with modern websites and Local SEO.',
    faqs: [],
    indexable: false,
  },
];

export function getNationalDistrict(stateSlug: string, districtSlug: string): NationalDistrictEntry | undefined {
  return NATIONAL_DISTRICTS.find((d) => d.stateSlug === stateSlug && d.slug === districtSlug);
}

export function getDistinctTnCity(
  stateSlug: string,
  districtSlug: string,
  citySlug: string,
): DistinctCityEntry | undefined {
  return DISTINCT_TN_CITIES.find(
    (c) => c.stateSlug === stateSlug && c.districtSlug === districtSlug && c.slug === citySlug,
  );
}
