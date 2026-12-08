import { expandClusterKeywords, type ServiceSlug } from '@/data/seo/keyword-registry';
import { getServiceBySlug, type ServiceFaqItem } from '@/data/services/service-catalog';
import { getServiceLocationUrl } from './service-locations';
import type { Top10DistrictSlug } from './tamil-nadu-districts';

export interface ConnectedLocalitySeed {
  districtSlug: Top10DistrictSlug;
  districtName: string;
  localitySlug: string;
  localityName: string;
  zoneName: string;
  localFocus: string;
  keyIndustries: string[];
  nearbyAreas: string[];
}

export interface ConnectedLocalityPageData extends ConnectedLocalitySeed {
  serviceCitySlug: string;
  serviceSlug: ServiceSlug;
  fullPath: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  localContextHeading: string;
  localContextBody: string;
  faqs: ServiceFaqItem[];
  indexable: boolean;
}

export const CONNECTED_LOCALITY_SEEDS: ConnectedLocalitySeed[] = [
  // 1. VELLORE (Home Hub — 8 Popular Towns & City Areas)
  {
    districtSlug: 'vellore',
    districtName: 'Vellore',
    localitySlug: 'katpadi',
    localityName: 'Katpadi',
    zoneName: 'Katpadi & Northern Vellore',
    localFocus:
      'Katpadi is a prominent town and rail junction in Vellore with coaching academies, colleges, clinics, restaurants, and expanding retail businesses.',
    keyIndustries: ['Coaching Academies & Education', 'Clinics & Diagnostics', 'Hospitality & Dining', 'Retail Showrooms'],
    nearbyAreas: ['Katpadi', 'Dharapadavedu', 'Kangeyanallur', 'Tiruvalam', 'Serkadu'],
  },
  {
    districtSlug: 'vellore',
    districtName: 'Vellore',
    localitySlug: 'gandhi-nagar',
    localityName: 'Gandhi Nagar',
    zoneName: 'Gandhi Nagar & Silk Mill Hub',
    localFocus:
      'Gandhi Nagar is one of Vellore’s premier residential and commercial neighborhoods with specialty clinics, showrooms, salons, and corporate offices.',
    keyIndustries: ['Specialty Clinics & Dental', 'Showrooms & Boutiques', 'Salons & Fitness', 'Consultancies'],
    nearbyAreas: ['Gandhi Nagar', 'Silk Mill', 'Katpadi', 'Viruthampet', 'Dharapadavedu'],
  },
  {
    districtSlug: 'vellore',
    districtName: 'Vellore',
    localitySlug: 'sathuvachari',
    localityName: 'Sathuvachari',
    zoneName: 'Sathuvachari Residential & Admin Hub',
    localFocus:
      'Sathuvachari is a fast-growing residential and commercial center in Vellore featuring hospitals, automobile dealerships, schools, and local services.',
    keyIndustries: ['Hospitals & Pharmacies', 'Automobile Showrooms', 'Schools & Institutes', 'Home Services'],
    nearbyAreas: ['Sathuvachari', 'Rangapuram', 'Alamelumangapuram', 'Velapadi', 'Bagayam'],
  },
  {
    districtSlug: 'vellore',
    districtName: 'Vellore',
    localitySlug: 'bagayam',
    localityName: 'Bagayam',
    zoneName: 'Bagayam & Southern Vellore',
    localFocus:
      'Bagayam serves healthcare clinics, diagnostic centers, residential neighborhoods, and hospitality businesses across southern Vellore.',
    keyIndustries: ['Healthcare & Clinics', 'Diagnostic Labs', 'Hospitality & Stays', 'Retail & Pharmacy'],
    nearbyAreas: ['Bagayam', 'Thorapadi', 'Kaniyambadi', 'Otteri', 'Sathuvachari'],
  },
  {
    districtSlug: 'vellore',
    districtName: 'Vellore',
    localitySlug: 'thorapadi',
    localityName: 'Thorapadi',
    zoneName: 'Thorapadi, Thottapalayam & Central Vellore',
    localFocus:
      'Thorapadi connects residential neighborhoods, educational campuses, jewelers, textile shops, and service enterprises across central Vellore.',
    keyIndustries: ['Jewellery & Textiles', 'Schools & Colleges', 'Hospitals & Clinics', 'Wholesale Trading'],
    nearbyAreas: ['Thorapadi', 'Thottapalayam', 'Saidapet', 'Kosapet', 'Bagayam'],
  },
  {
    districtSlug: 'vellore',
    districtName: 'Vellore',
    localitySlug: 'gudiyatham',
    localityName: 'Gudiyatham',
    zoneName: 'Gudiyatham Municipality & Industrial Hub',
    localFocus:
      'Gudiyatham is a major commercial municipality in Vellore district known for weaving, textiles, safety matches, retail trade, and MSMEs.',
    keyIndustries: ['Textiles & Weaving', 'MSME Manufacturing', 'Retail Trading', 'Educational Centers'],
    nearbyAreas: ['Gudiyatham', 'Pernambut', 'Pallikonda', 'Melpatti', 'Anaicut'],
  },
  {
    districtSlug: 'vellore',
    districtName: 'Vellore',
    localitySlug: 'pernambut',
    localityName: 'Pernambut',
    zoneName: 'Pernambut Leather & Trade Town',
    localFocus:
      'Pernambut is an important leather goods, footwear, and commercial trading town in western Vellore district scaling B2B exports and regional sales.',
    keyIndustries: ['Leather & Footwear Manufacturing', 'Export Trading', 'Retail & Hardware', 'Local Services'],
    nearbyAreas: ['Pernambut', 'Gudiyatham', 'Melpatti', 'Odugathur'],
  },
  {
    districtSlug: 'vellore',
    districtName: 'Vellore',
    localitySlug: 'pallikonda',
    localityName: 'Pallikonda',
    zoneName: 'Pallikonda & Anaicut Highway Belt',
    localFocus:
      'Located along the busy Chennai–Bengaluru NH48 corridor in Vellore district, Pallikonda serves agro-traders, highway hospitality, showrooms, and local enterprises.',
    keyIndustries: ['Highway Hospitality', 'Agro & Produce Trading', 'Automobile Services', 'Retail Traders'],
    nearbyAreas: ['Pallikonda', 'Anaicut', 'Odugathur', 'Virinchipuram', 'Gudiyatham'],
  },

  // 2. CHENNAI (6 Major Commercial Corridors)
  {
    districtSlug: 'chennai',
    districtName: 'Chennai',
    localitySlug: 't-nagar',
    localityName: 'T Nagar',
    zoneName: 'Central Chennai Retail Core',
    localFocus:
      'T Nagar is Tamil Nadu’s flagship retail, jewellery, silk, and hospitality shopping hub where fast e-commerce and Local Maps visibility convert active shoppers.',
    keyIndustries: ['Silk Sarees & Jewellery', 'Multi-Brand Retail', 'Showrooms', 'Clinics & Hospitality'],
    nearbyAreas: ['T Nagar', 'Usman Road', 'Pondy Bazaar', 'West Mambalam', 'Nandanam'],
  },
  {
    districtSlug: 'chennai',
    districtName: 'Chennai',
    localitySlug: 'anna-nagar',
    localityName: 'Anna Nagar',
    zoneName: 'West Chennai Business & Education Hub',
    localFocus:
      'Anna Nagar brings strong demand for coaching institutes, dental & skin clinics, cafes, architectural firms, and boutique showrooms.',
    keyIndustries: ['Coaching & Academies', 'Dental & Aesthetics Clinics', 'Cafes & Restaurants', 'Architects & Builders'],
    nearbyAreas: ['Anna Nagar', 'Anna Nagar East', 'Anna Nagar West', 'Shenoy Nagar', 'Mogappair'],
  },
  {
    districtSlug: 'chennai',
    districtName: 'Chennai',
    localitySlug: 'omr-thoraipakkam',
    localityName: 'OMR & Thoraipakkam',
    zoneName: 'OMR & IT Corridor',
    localFocus:
      'Chennai’s IT corridor across Thoraipakkam, Perungudi, and Sholinganallur relies on modern SaaS, corporate Next.js sites, custom CRMs, and B2B lead funnels.',
    keyIndustries: ['SaaS & Tech Startups', 'IT Consulting', 'B2B Services', 'Co-living & Healthcare'],
    nearbyAreas: ['Thoraipakkam', 'Perungudi', 'Sholinganallur', 'Taramani', 'Navalur'],
  },
  {
    districtSlug: 'chennai',
    districtName: 'Chennai',
    localitySlug: 'adyar',
    localityName: 'Adyar',
    zoneName: 'South Chennai Educational & Lifestyle Hub',
    localFocus:
      'Adyar combines premier clinics, boutique wellness centers, cultural institutions, and D2C brands targeting South Chennai families.',
    keyIndustries: ['Healthcare & Wellness', 'Education & Arts', 'D2C Brands', 'Professional Services'],
    nearbyAreas: ['Adyar', 'Besant Nagar', 'Thiruvanmiyur', 'Kotturpuram', 'Guindy'],
  },
  {
    districtSlug: 'chennai',
    districtName: 'Chennai',
    localitySlug: 'velachery',
    localityName: 'Velachery',
    zoneName: 'South Chennai Retail & Residential Hub',
    localFocus:
      'A high-density IT-residential neighborhood where local service providers, clinics, fitness studios, and retail showrooms compete for local search and Reels reach.',
    keyIndustries: ['Clinics & Diagnostics', 'Fitness & Wellness', 'IT Training & Placement', 'Retail & Dining'],
    nearbyAreas: ['Velachery', 'Madipakkam', 'Guindy', 'Pallikaranai', 'Nanganallur'],
  },
  {
    districtSlug: 'chennai',
    districtName: 'Chennai',
    localitySlug: 'tambaram',
    localityName: 'Tambaram',
    zoneName: 'Tambaram & GST Road Corridor',
    localFocus:
      'Gateway between Chennai suburbs and southern Tamil Nadu with universities, hospitals, showrooms, and local SMEs along GST Road.',
    keyIndustries: ['Colleges & Coaching', 'Clinics & Hospitals', 'Retail Showrooms', 'Real Estate & Builders'],
    nearbyAreas: ['Tambaram', 'Chromepet', 'Pallavaram', 'Perungalathur', 'Guduvanchery'],
  },

  // 3. KANCHEEPURAM (5 Key Hubs)
  {
    districtSlug: 'kancheepuram',
    districtName: 'Kancheepuram',
    localitySlug: 'kancheepuram-town',
    localityName: 'Kancheepuram Town',
    zoneName: 'Heritage Silk & Retail Core',
    localFocus:
      'Known globally for handloom silk sarees, Kancheepuram showrooms, wedding boutiques, and hospitality brands rely on e-commerce websites and Reels video.',
    keyIndustries: ['Silk Saree Showrooms', 'D2C E-Commerce', 'Hospitality & Stays', 'Clinics & Education'],
    nearbyAreas: ['Kancheepuram', 'Gandhi Road', 'Ennaikaran', 'Pillaiyarpalayam', 'Sevilimedu'],
  },
  {
    districtSlug: 'kancheepuram',
    districtName: 'Kancheepuram',
    localitySlug: 'sriperumbudur',
    localityName: 'Sriperumbudur',
    zoneName: 'Sriperumbudur SIPCOT Industrial Belt',
    localFocus:
      'One of India’s premier automotive, electronics, and logistics industrial corridors requiring B2B websites, supplier portals, and industrial software.',
    keyIndustries: ['Automotive Suppliers', 'Manufacturing & SIPCOT', 'Logistics & Warehousing', 'B2B Contractors'],
    nearbyAreas: ['Sriperumbudur', 'Irungattukottai', 'Sunguvarchatram', 'Poonamallee Corridor'],
  },
  {
    districtSlug: 'kancheepuram',
    districtName: 'Kancheepuram',
    localitySlug: 'oragadam',
    localityName: 'Oragadam',
    zoneName: 'Oragadam Auto & Manufacturing Corridor',
    localFocus:
      'Industrial vendors, engineering contractors, HR firms, and real estate developers around Oragadam depend on credible B2B websites and Search Ads.',
    keyIndustries: ['Engineering Manufacturing', 'Industrial Services', 'Staffing & HR', 'Industrial Real Estate'],
    nearbyAreas: ['Oragadam', 'Padappai', 'Wallajahbad', 'Singaperumal Koil'],
  },
  {
    districtSlug: 'kancheepuram',
    districtName: 'Kancheepuram',
    localitySlug: 'walajabad',
    localityName: 'Walajabad',
    zoneName: 'Central Kancheepuram Commercial Zone',
    localFocus:
      'Connecting residential growth, schools, building materials traders, and MSME workshops between Kancheepuram and Tambaram.',
    keyIndustries: ['Hardware & Construction', 'MSMEs', 'Schools & Clinics', 'Local Services'],
    nearbyAreas: ['Walajabad', 'Oragadam', 'Ayyampettai', 'Uthiramerur'],
  },
  {
    districtSlug: 'kancheepuram',
    districtName: 'Kancheepuram',
    localitySlug: 'kundrathur',
    localityName: 'Kundrathur',
    zoneName: 'Eastern Kancheepuram Suburban Belt',
    localFocus:
      'Rapidly expanding suburban residential and retail belt linking Chennai West, Porur, and industrial units.',
    keyIndustries: ['Real Estate & Builders', 'Clinics & Schools', 'Retail & Showrooms', 'Local Services'],
    nearbyAreas: ['Kundrathur', 'Mangadu', 'Thirumudivakkam', 'Gerugambakkam'],
  },

  // 4. THIRUVALLUR (5 Key Hubs)
  {
    districtSlug: 'tiruvallur',
    districtName: 'Thiruvallur',
    localitySlug: 'tiruvallur-town',
    localityName: 'Thiruvallur Town',
    zoneName: 'Thiruvallur District Headquarters',
    localFocus:
      'Commercial, educational, and agro-trading hub serving surrounding Thiruvallur taluks along Chennai–Arakkonam belt.',
    keyIndustries: ['Retail & Hardware', 'Education & Coaching', 'Clinics & Diagnostics', 'Agro Trading'],
    nearbyAreas: ['Thiruvallur Town', 'Kakkalur', 'Manavalanagar', 'Periakuppam'],
  },
  {
    districtSlug: 'tiruvallur',
    districtName: 'Thiruvallur',
    localitySlug: 'ambattur',
    localityName: 'Ambattur Industrial Estate',
    zoneName: 'Ambattur Manufacturing & IT Belt',
    localFocus:
      'South Asia’s major small-and-medium industrial estate alongside major IT parks needing B2B websites, inventory/ERP software, and Google Search visibility.',
    keyIndustries: ['Precision Engineering', 'IT Parks & SaaS', 'B2B Manufacturing', 'Exporters'],
    nearbyAreas: ['Ambattur', 'Ambattur Industrial Estate', 'Padi', 'Korattur', 'Mogappair'],
  },
  {
    districtSlug: 'tiruvallur',
    districtName: 'Thiruvallur',
    localitySlug: 'avadi',
    localityName: 'Avadi',
    zoneName: 'North-West Suburban & Defense Belt',
    localFocus:
      'High-growth residential and commercial center with schools, coaching institutes, clinics, and retail businesses.',
    keyIndustries: ['Education & Training', 'Retail Showrooms', 'Clinics & Hospitals', 'Real Estate'],
    nearbyAreas: ['Avadi', 'Pattabiram', 'Thirumullaivoyal', 'Thiruninravur'],
  },
  {
    districtSlug: 'tiruvallur',
    districtName: 'Thiruvallur',
    localitySlug: 'poonamallee',
    localityName: 'Poonamallee',
    zoneName: 'Western Highway & Logistics Corridor',
    localFocus:
      'Key logistics, transport, college, and commercial showroom junction on the Chennai–Bengaluru (NH48) highway toward Vellore.',
    keyIndustries: ['Logistics & Fleet', 'Colleges & Institutions', 'Auto Showrooms', 'Commercial Builders'],
    nearbyAreas: ['Poonamallee', 'Kumananchavadi', 'Nazarethpet', 'Thirumazhisai'],
  },
  {
    districtSlug: 'tiruvallur',
    districtName: 'Thiruvallur',
    localitySlug: 'tiruttani',
    localityName: 'Tiruttani',
    zoneName: 'Western Thiruvallur Pilgrim & Trade Hub',
    localFocus:
      'Hospitality, retail trading, and local service businesses bridging Thiruvallur and nearby Vellore–Ranipet districts.',
    keyIndustries: ['Hospitality & Stays', 'Retail Traders', 'Clinics', 'Local Services'],
    nearbyAreas: ['Tiruttani', 'Arakkonam Corridor', 'Pallipat', 'R.K. Pet'],
  },

  // 5. COIMBATORE (5 Key Hubs)
  {
    districtSlug: 'coimbatore',
    districtName: 'Coimbatore',
    localitySlug: 'rs-puram',
    localityName: 'RS Puram',
    zoneName: 'Central Coimbatore Premium Commercial Belt',
    localFocus:
      'RS Puram hosts premium jewellery houses, boutiques, healthcare clinics, cafes, and architectural brands prioritizing polished UX and Reels storytelling.',
    keyIndustries: ['Jewellery & Luxury Retail', 'Healthcare & Aesthetics', 'Architecture & Interiors', 'Boutiques'],
    nearbyAreas: ['RS Puram', 'Race Course', 'Saibaba Colony', 'Town Hall'],
  },
  {
    districtSlug: 'coimbatore',
    districtName: 'Coimbatore',
    localitySlug: 'peelamedu',
    localityName: 'Peelamedu',
    zoneName: 'Avinashi Road, Tech & Education Belt',
    localFocus:
      'Home to engineering institutions, hospitals, TIDEL Park offices, and B2B technology companies along Avinashi Road.',
    keyIndustries: ['Colleges & EdTech', 'IT & SaaS', 'Multi-Specialty Hospitals', 'B2B Engineering'],
    nearbyAreas: ['Peelamedu', 'Avinashi Road', 'Hopes College', 'ELCOT / TIDEL Corridor'],
  },
  {
    districtSlug: 'coimbatore',
    districtName: 'Coimbatore',
    localitySlug: 'gandhipuram',
    localityName: 'Gandhipuram',
    zoneName: 'Commercial & Retail City Core',
    localFocus:
      'Coimbatore’s busy commercial nerve center for electronics, showrooms, coaching centers, and service enterprises.',
    keyIndustries: ['Retail & Electronics', 'Coaching Institutes', 'Commercial Services', 'Travel & Hospitality'],
    nearbyAreas: ['Gandhipuram', 'Cross Cut Road', '100 Feet Road', 'Ram Nagar'],
  },
  {
    districtSlug: 'coimbatore',
    districtName: 'Coimbatore',
    localitySlug: 'saravanampatti',
    localityName: 'Saravanampatti',
    zoneName: 'North Coimbatore IT & Real Estate Corridor',
    localFocus:
      'Fast-expanding IT park hub and gated-community zone with startups, builders, clinics, and fitness studios.',
    keyIndustries: ['IT Startups & Software', 'Real Estate Developers', 'Schools & Colleges', 'Clinics'],
    nearbyAreas: ['Saravanampatti', 'Kalapatti', 'Keeranatham', 'Thudiyalur'],
  },
  {
    districtSlug: 'coimbatore',
    districtName: 'Coimbatore',
    localitySlug: 'pollachi',
    localityName: 'Pollachi',
    zoneName: 'Pollachi Agro, Coir & Tourism Belt',
    localFocus:
      'Supporting Pollachi’s coir exporters, agro-machinery suppliers, and farmstays with multilingual web catalogs and Search Ads.',
    keyIndustries: ['Coir & Coconut Exports', 'Farmstays & Tourism', 'Agro-Machinery'],
    nearbyAreas: ['Pollachi', 'Kinathukadavu', 'Udumalpet Corridor', 'Anaimalai'],
  },

  // 6. SALEM (5 Key Hubs)
  {
    districtSlug: 'salem',
    districtName: 'Salem',
    localitySlug: 'fairlands',
    localityName: 'Fairlands',
    zoneName: 'Fairlands Healthcare & Commercial Core',
    localFocus:
      'Fairlands is a primary hub for Salem clinics, diagnostic centers, offices, boutiques, and restaurants needing clean websites and Local SEO.',
    keyIndustries: ['Clinics & Diagnostics', 'Restaurants & Cafes', 'Consultancies', 'Boutique Retail'],
    nearbyAreas: ['Fairlands', 'Four Roads', 'Five Roads', 'Alagapuram'],
  },
  {
    districtSlug: 'salem',
    districtName: 'Salem',
    localitySlug: 'hasthampatti',
    localityName: 'Hasthampatti',
    zoneName: 'Hasthampatti & Yercaud Corridor',
    localFocus:
      'Connecting Salem’s established educational hubs, showrooms, and Yercaud hospitality businesses with modern websites and Reels.',
    keyIndustries: ['Hospitality & Resorts', 'Education & Academies', 'Retail Showrooms', 'Healthcare'],
    nearbyAreas: ['Hasthampatti', 'Yercaud Foothills', 'Cherry Road', 'Meyyanur'],
  },
  {
    districtSlug: 'salem',
    districtName: 'Salem',
    localitySlug: 'ammapet',
    localityName: 'Ammapet',
    zoneName: 'East Salem Commercial & Weaving Hub',
    localFocus:
      'Strong textile, silver jewellery trading, and small-business hub reaching pan-Tamil Nadu buyers online.',
    keyIndustries: ['Textiles & Powerloom', 'Silver Jewellery & Crafts', 'Wholesale Traders', 'Clinics'],
    nearbyAreas: ['Ammapet', 'Gugai', 'Shevapet', 'Kondalampatti'],
  },
  {
    districtSlug: 'salem',
    districtName: 'Salem',
    localitySlug: 'attur',
    localityName: 'Attur',
    zoneName: 'East Salem Agro & Trade Town',
    localFocus:
      'Serving agro-processing mills, sago industries, educational campuses, and local showrooms around Attur.',
    keyIndustries: ['Sago & Starch Mills', 'Agro Processing', 'Education', 'Retail'],
    nearbyAreas: ['Attur', 'Thalaivasal', 'Vazhapadi'],
  },
  {
    districtSlug: 'salem',
    districtName: 'Salem',
    localitySlug: 'mettur',
    localityName: 'Mettur',
    zoneName: 'Industrial & Power Corridor',
    localFocus:
      'Supporting chemical, industrial fabrication vendors, and regional service enterprises in Mettur.',
    keyIndustries: ['Industrial Suppliers', 'Fabrication & Engineering', 'Local Services'],
    nearbyAreas: ['Mettur', 'Mecheri', 'Omalur', 'Sankari'],
  },

  // 7. MADURAI (5 Key Hubs)
  {
    districtSlug: 'madurai',
    districtName: 'Madurai',
    localitySlug: 'anna-nagar-madurai',
    localityName: 'Anna Nagar',
    zoneName: 'Anna Nagar Commercial & Healthcare Core',
    localFocus:
      'Madurai’s vibrant commercial belt for specialty clinics, retail showrooms, coaching centers, and upscale hospitality.',
    keyIndustries: ['Clinics & Dental', 'Showrooms & Retail', 'Cafes & Hospitality', 'Coaching Centers'],
    nearbyAreas: ['Anna Nagar', 'KK Nagar', 'Shenoy Nagar', 'Gomathipuram'],
  },
  {
    districtSlug: 'madurai',
    districtName: 'Madurai',
    localitySlug: 'kk-nagar-madurai',
    localityName: 'KK Nagar',
    zoneName: 'KK Nagar Medical & Educational Hub',
    localFocus:
      'Anchored by Apollo & multi-specialty hospitals, schools, and growing service enterprises seeking steady Google enquiries.',
    keyIndustries: ['Hospitals & Labs', 'Schools & Academies', 'Home Services', 'Real Estate'],
    nearbyAreas: ['KK Nagar', 'Anna Nagar', 'Mattuthavani', 'Tallakulam'],
  },
  {
    districtSlug: 'madurai',
    districtName: 'Madurai',
    localitySlug: 'tallakulam',
    localityName: 'Tallakulam',
    zoneName: 'Central Madurai Heritage & Office Belt',
    localFocus:
      'Hotels, colleges, legal/CA firms, and wholesale merchants in central Madurai reaching regional travelers and B2B buyers.',
    keyIndustries: ['Hotels & Tourism', 'Colleges & Offices', 'Textiles & Trading'],
    nearbyAreas: ['Tallakulam', 'Goripalayam', 'Simmakkal', 'Town Hall Road'],
  },
  {
    districtSlug: 'madurai',
    districtName: 'Madurai',
    localitySlug: 'mattuthavani',
    localityName: 'Mattuthavani',
    zoneName: 'Mattuthavani Transport, Flower & Trade Corridor',
    localFocus:
      'Busy wholesale trading, bus-terminus retail, and expanding commercial showroom corridor on the northern ring.',
    keyIndustries: ['Wholesale Produce & FMCG', 'Auto & Machinery Showrooms', 'Hospitality'],
    nearbyAreas: ['Mattuthavani', 'Utthangudi', 'Melur Road', 'Othakadai'],
  },
  {
    districtSlug: 'madurai',
    districtName: 'Madurai',
    localitySlug: 'thirupparankundram',
    localityName: 'Thirupparankundram',
    zoneName: 'South Madurai Educational & Retail Belt',
    localFocus:
      'Home to engineering campuses, residential corridors, and growing local service brands along Bypass & Airport Road.',
    keyIndustries: ['Engineering Colleges', 'Builders & Real Estate', 'Retail & Services'],
    nearbyAreas: ['Thirupparankundram', 'Thirunagar', 'Bypass Road', 'Avaniyapuram'],
  },

  // 8. TIRUCHIRAPPALLI (5 Key Hubs)
  {
    districtSlug: 'tiruchirappalli',
    districtName: 'Tiruchirappalli',
    localitySlug: 'thillai-nagar',
    localityName: 'Thillai Nagar',
    zoneName: 'Thillai Nagar Healthcare & Retail Core',
    localFocus:
      'Trichy’s top commercial street for multi-specialty hospitals, jewellery showrooms, boutiques, and coaching academies.',
    keyIndustries: ['Hospitals & Fertility Clinics', 'Jewellery & Silk', 'Coaching Academies', 'Retail'],
    nearbyAreas: ['Thillai Nagar', 'Woraiyur', 'Tennur', 'Cantonment'],
  },
  {
    districtSlug: 'tiruchirappalli',
    districtName: 'Tiruchirappalli',
    localitySlug: 'cantonment-trichy',
    localityName: 'Cantonment',
    zoneName: 'Central Trichy Hospitality & Corporate Hub',
    localFocus:
      'Hotels, corporate offices, colleges, and healthcare centers near Trichy Railway Junction seeking conversion websites and Local SEO.',
    keyIndustries: ['Hotels & Hospitality', 'Corporate Services', 'Colleges', 'Clinics'],
    nearbyAreas: ['Cantonment', 'Chathiram', 'KK Nagar', 'Crawford'],
  },
  {
    districtSlug: 'tiruchirappalli',
    districtName: 'Tiruchirappalli',
    localitySlug: 'srirangam',
    localityName: 'Srirangam',
    zoneName: 'Srirangam Heritage Tourism & Retail Belt',
    localFocus:
      'Heritage hospitality, lodges, travel operators, and traditional retail brands serving domestic & global visitors.',
    keyIndustries: ['Heritage Hospitality & Stays', 'Travel Agencies', 'Traditional Retail & Crafts'],
    nearbyAreas: ['Srirangam', 'Thiruvanaikoil', 'Chathiram Bus Stand'],
  },
  {
    districtSlug: 'tiruchirappalli',
    districtName: 'Tiruchirappalli',
    localitySlug: 'bhel-thuvakudi',
    localityName: 'Thuvakudi & BHEL Industrial Belt',
    zoneName: 'Heavy Engineering & NIT/Campus Belt',
    localFocus:
      'Engineering fabricators, BHEL ancillary vendors, and technical education campuses along Thanjavur Highway.',
    keyIndustries: ['Heavy Engineering & Fabrication', 'B2B Ancillary Units', 'Technical Education'],
    nearbyAreas: ['Thuvakudi', 'BHEL Township', 'Kattur', 'Tiruverumbur'],
  },
  {
    districtSlug: 'tiruchirappalli',
    districtName: 'Tiruchirappalli',
    localitySlug: 'woraiyur',
    localityName: 'Woraiyur',
    zoneName: 'Woraiyur Textiles & Commercial Hub',
    localFocus:
      'Known for textiles, clinics, and neighborhood retail businesses expanding into e-commerce and Instagram Reels.',
    keyIndustries: ['Handloom & Textiles', 'Clinics', 'Local Retail & Food Brands'],
    nearbyAreas: ['Woraiyur', 'Puthur', 'Thillai Nagar', 'Uraiyur'],
  },

  // 9. TIRUNELVELI (5 Key Hubs)
  {
    districtSlug: 'tirunelveli',
    districtName: 'Tirunelveli',
    localitySlug: 'palayamkottai',
    localityName: 'Palayamkottai',
    zoneName: 'Palayamkottai Educational & Medical Core',
    localFocus:
      'Called the Oxford of South India—colleges, hospitals, bookstores, and coaching institutes need fast mobile websites and search visibility.',
    keyIndustries: ['Colleges & Schools', 'Hospitals & Clinics', 'Publishers & EdTech', 'Retail'],
    nearbyAreas: ['Palayamkottai', 'Maharaja Nagar', 'High Ground', 'Melapalayam'],
  },
  {
    districtSlug: 'tirunelveli',
    districtName: 'Tirunelveli',
    localitySlug: 'vannarpettai',
    localityName: 'Vannarpettai',
    zoneName: 'Vannarpettai Retail, Auto & Hospitality Belt',
    localFocus:
      'Tirunelveli’s main commercial hub for hotels, car/two-wheeler dealerships, electronics showrooms, and cafes.',
    keyIndustries: ['Hotels & Dining', 'Auto Showrooms', 'Electronics & Retail', 'Consultancies'],
    nearbyAreas: ['Vannarpettai', 'Kokkirakulam', 'Tirunelveli Junction'],
  },
  {
    districtSlug: 'tirunelveli',
    districtName: 'Tirunelveli',
    localitySlug: 'tirunelveli-town',
    localityName: 'Tirunelveli Town',
    zoneName: 'Heritage Sweets, Jewellery & Wholesale Core',
    localFocus:
      'Famous sweets & D2C food brands, wholesale merchants, and jewellery showrooms selling pan-India via e-commerce and Reels.',
    keyIndustries: ['D2C Sweets & Food Brands', 'Jewellery & Silks', 'Wholesale Trade'],
    nearbyAreas: ['Tirunelveli Town', 'Junction', 'Pettai', 'Gangaikondan'],
  },
  {
    districtSlug: 'tirunelveli',
    districtName: 'Tirunelveli',
    localitySlug: 'ambasamudram',
    localityName: 'Ambasamudram',
    zoneName: 'Western Tirunelveli Agro & Textile Town',
    localFocus:
      'Supporting hospitality resorts near Papanasam, agro-traders, and local businesses with clean digital presence.',
    keyIndustries: ['Eco-Resorts & Hospitality', 'Agro Trading', 'Local Services'],
    nearbyAreas: ['Ambasamudram', 'Vikramasingapuram', 'Cheranmahadevi', 'Kallidaikurichi'],
  },
  {
    districtSlug: 'tirunelveli',
    districtName: 'Tirunelveli',
    localitySlug: 'gangaikondan',
    localityName: 'Gangaikondan IT & SIPCOT Corridor',
    zoneName: 'North Tirunelveli IT & Industrial Belt',
    localFocus:
      'ELCOT IT Park & SIPCOT industrial suppliers along NH44 building B2B credibility and software automation.',
    keyIndustries: ['IT & Software Teams', 'SIPCOT Manufacturing', 'Renewable Energy Contractors'],
    nearbyAreas: ['Gangaikondan', 'SIPCOT Gangaikondan', 'Kayathar Corridor'],
  },

  // 10. VILUPPURAM (5 Key Hubs)
  {
    districtSlug: 'viluppuram',
    districtName: 'Viluppuram',
    localitySlug: 'viluppuram-town',
    localityName: 'Viluppuram Town',
    zoneName: 'Viluppuram Junction Commercial Core',
    localFocus:
      'Major rail and NH45 commercial hub serving showrooms, clinics, coaching academies, and agricultural traders.',
    keyIndustries: ['Retail & Hardware', 'Clinics & Labs', 'Coaching & Colleges', 'Agro Trading'],
    nearbyAreas: ['Viluppuram Town', 'East Pondy Road', 'Trichy Trunk Road', 'Koliyanur'],
  },
  {
    districtSlug: 'viluppuram',
    districtName: 'Viluppuram',
    localitySlug: 'tindivanam',
    localityName: 'Tindivanam',
    zoneName: 'Tindivanam Highway & Trade Hub',
    localFocus:
      'Commercial junction connecting Chennai, Puducherry, and Tiruvannamalai with educational institutions, clinics, and retailers.',
    keyIndustries: ['Education & Colleges', 'Retail Traders', 'Automobile & Services', 'Clinics'],
    nearbyAreas: ['Tindivanam', 'Mailam', 'Marakkanam', 'Gingee Road'],
  },
  {
    districtSlug: 'viluppuram',
    districtName: 'Viluppuram',
    localitySlug: 'gingee',
    localityName: 'Gingee',
    zoneName: 'Gingee Heritage & Wholesale Belt',
    localFocus:
      'Serving heritage tourism stays, wholesale merchants, schools, and local entrepreneurs around Gingee.',
    keyIndustries: ['Tourism & Hospitality', 'Wholesale Grain & Oil', 'Schools & Clinics'],
    nearbyAreas: ['Gingee', 'Vallam', 'Melmalayanur', 'Chetpet Corridor'],
  },
  {
    districtSlug: 'viluppuram',
    districtName: 'Viluppuram',
    localitySlug: 'vikravandi',
    localityName: 'Vikravandi',
    zoneName: 'Vikravandi Highway & Logistics Belt',
    localFocus:
      'Highway hospitality, transport operators, and regional distributors operating along NH32 & NH38.',
    keyIndustries: ['Highway Restaurants & Stays', 'Logistics & Fleet', 'Agro Distributors'],
    nearbyAreas: ['Vikravandi', 'Mundiyampakkam', 'Panruti Road'],
  },
  {
    districtSlug: 'viluppuram',
    districtName: 'Viluppuram',
    localitySlug: 'vanur',
    localityName: 'Vanur & Auroville Corridor',
    zoneName: 'Auroville / Puducherry Border Craft & Hospitality Belt',
    localFocus:
      'Boutique stays, organic D2C brands, wellness studios, and artisanal makers bridging Viluppuram and Puducherry.',
    keyIndustries: ['Boutique Stays & Wellness', 'Organic & Craft D2C', 'Studios & Cafes'],
    nearbyAreas: ['Vanur', 'Auroville Road', 'Kottakuppam', 'Bommayapalayam'],
  },
];

const VELLORE_LOCALITY_SERVICES: ServiceSlug[] = [
  'website-development',
  'custom-software-development',
  'mobile-app-development',
  'digital-marketing',
  'seo-services',
  'instagram-video-editing',
  'google-ads-management',
  'meta-ads-management',
];

const OTHER_TOP_DISTRICT_LOCALITY_SERVICES: ServiceSlug[] = [
  'website-development',
  'digital-marketing',
  'seo-services',
];

function buildConnectedLocalityPages(): ConnectedLocalityPageData[] {
  const result: ConnectedLocalityPageData[] = [];

  for (const seed of CONNECTED_LOCALITY_SEEDS) {
    const servicesForDistrict =
      seed.districtSlug === 'vellore'
        ? VELLORE_LOCALITY_SERVICES
        : OTHER_TOP_DISTRICT_LOCALITY_SERVICES;

    for (const serviceSlug of servicesForDistrict) {
      const svc = getServiceBySlug(serviceSlug);
      if (!svc) {
        continue;
      }

      const parentPath = getServiceLocationUrl(serviceSlug, seed.districtSlug);
      const serviceCitySlug = parentPath.replace(/^\//, '');
      const { primaryKeyword } = expandClusterKeywords(serviceSlug, `${seed.localityName}, ${seed.districtName}`);

      result.push({
        ...seed,
        serviceCitySlug,
        serviceSlug,
        fullPath: `/${serviceCitySlug}/${seed.localitySlug}`,
        seoTitle: `${svc.title} in ${seed.localityName}, ${seed.districtName} | VelloreMedia`,
        seoDescription: `Looking for ${primaryKeyword.toLowerCase()}? VelloreMedia builds fast, SEO-first websites and growth campaigns for businesses across ${seed.localityName} (${seed.nearbyAreas.slice(0, 3).join(', ')}) in ${seed.districtName}, Tamil Nadu.`,
        h1: `${svc.title} in ${seed.localityName}`,
        intro: `${seed.localFocus} VelloreMedia delivers SEO-ready ${svc.title.toLowerCase()} with clear milestone scope and affordable weekly starter deals for businesses serving ${seed.localityName}, ${seed.districtName}.`,
        localContextHeading: `${svc.title} Tailored for ${seed.localityName}, ${seed.districtName}`,
        localContextBody: `Operating across ${seed.nearbyAreas.join(', ')} in the ${seed.zoneName}, businesses in ${seed.localityName} compete directly for local Google Search, Maps, WhatsApp, and social enquiries. VelloreMedia structures your pages, conversion routes, and local SEO schema specifically around ${seed.localityName} buyers across ${seed.keyIndustries.join(', ')}.`,
        faqs: [
          {
            question: `Do you build ${svc.title.toLowerCase()} specifically for businesses serving ${seed.localityName}?`,
            answer: `Yes. VelloreMedia plans, designs, and optimizes ${svc.title.toLowerCase()} specifically for local businesses in ${seed.localityName} and nearby ${seed.nearbyAreas.slice(0, 3).join(', ')} across ${seed.districtName} District.`,
          },
          {
            question: `Can small businesses in ${seed.localityName} start with a low-cost Weekly Deal?`,
            answer: `Yes. You can select any Weekly Growth Deal starter package or submit a custom enquiry on our Contact page pre-filled for ${seed.localityName}, ${seed.districtName}.`,
          },
          ...(svc.faqs.slice(0, 1)),
        ],
        indexable: true,
      });
    }
  }

  return result;
}

export const CONNECTED_LOCALITY_PAGES: ConnectedLocalityPageData[] = buildConnectedLocalityPages();

export function getConnectedLocalityPage(
  serviceCitySlug: string,
  localitySlug: string,
): ConnectedLocalityPageData | undefined {
  return CONNECTED_LOCALITY_PAGES.find(
    (item) => item.serviceCitySlug === serviceCitySlug && item.localitySlug === localitySlug,
  );
}

export function getLocalitiesForDistrictService(
  districtSlug: string,
  serviceCitySlug: string,
): { seed: ConnectedLocalitySeed; href: string | null }[] {
  const districtSeeds = CONNECTED_LOCALITY_SEEDS.filter((s) => s.districtSlug === districtSlug);
  return districtSeeds.map((seed) => {
    const match = CONNECTED_LOCALITY_PAGES.find(
      (p) => p.serviceCitySlug === serviceCitySlug && p.localitySlug === seed.localitySlug,
    );
    return {
      seed,
      href: match ? match.fullPath : null,
    };
  });
}
