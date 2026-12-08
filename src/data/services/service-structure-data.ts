import type { ServiceSlug } from '@/data/seo/keyword-registry';

export interface SubServiceItem {
  title: string;
  description: string;
  cardBgClass: string;
  iconBgClass: string;
  iconKey: 'browser' | 'cart' | 'layers' | 'smartphone' | 'code' | 'refresh';
}

export interface CityVisualProfile {
  heroImage: string;
  whyChooseImage: string;
  heroAlt: string;
  landmarkLabel: string;
}

export interface LocalityZoneGroup {
  id: string;
  zoneTitle: string;
  description: string;
  localities: string[];
}

export interface WebsitePreviewBlueprint {
  id: string;
  title: string;
  subtitle: string;
  domainLabel: string;
  heroHeading: string;
  heroSubline: string;
  accentHex: string;
  badgeText: string;
  ctaLabel: string;
  stats: string[];
  serviceHref: string;
}

const SOFT_WORKSPACE_PHOTOS: { src: string; altSuffix: string }[] = [
  {
    src: '/images/ns-img-398.png',
    altSuffix: 'digital strategy and responsive web collaboration desk',
  },
  {
    src: '/images/ns-img-383.jpg',
    altSuffix: 'engineering team planning software and SEO dashboards',
  },
  {
    src: '/images/ns-img-397.png',
    altSuffix: 'digital product consultation and mobile UI review',
  },
  {
    src: '/images/ns-img-dark-217.jpg',
    altSuffix: 'modern web development and analytics workstation',
  },
  {
    src: '/images/ns-img-464.png',
    altSuffix: 'software developer building high-speed business web systems',
  },
  {
    src: '/images/ns-img-382.jpg',
    altSuffix: 'scalable cloud and SEO performance architecture',
  },
];

const CITY_HIGHLIGHTS: Record<string, { landmarkLabel: string; heroIdx: number; secondaryIdx: number }> = {
  vellore: { landmarkLabel: 'Vellore · Fort, Katpadi & Gandhi Nagar Hub', heroIdx: 0, secondaryIdx: 1 },
  chennai: { landmarkLabel: 'Chennai · OMR, Anna Salai & Guindy Hub', heroIdx: 1, secondaryIdx: 0 },
  coimbatore: { landmarkLabel: 'Coimbatore · Peelamedu & RS Puram Hub', heroIdx: 2, secondaryIdx: 3 },
  madurai: { landmarkLabel: 'Madurai · Anna Nagar & KK Nagar Hub', heroIdx: 3, secondaryIdx: 0 },
  tiruchirappalli: { landmarkLabel: 'Trichy · Thillai Nagar & Cantonment Hub', heroIdx: 0, secondaryIdx: 2 },
  salem: { landmarkLabel: 'Salem · Fairlands & Hasthampatti Hub', heroIdx: 4, secondaryIdx: 1 },
  hosur: { landmarkLabel: 'Hosur · SIPCOT & Industrial Belt Hub', heroIdx: 1, secondaryIdx: 4 },
  tiruppur: { landmarkLabel: 'Tiruppur · Avinashi Road & Knitwear Hub', heroIdx: 2, secondaryIdx: 0 },
  erode: { landmarkLabel: 'Erode · Perundurai & Brough Road Hub', heroIdx: 3, secondaryIdx: 2 },
  ranipet: { landmarkLabel: 'Ranipet · SIPCOT & Arcot Corridor Hub', heroIdx: 0, secondaryIdx: 3 },
  tirupathur: { landmarkLabel: 'Tirupathur · Ambur & Vaniyambadi Hub', heroIdx: 2, secondaryIdx: 1 },
  tirunelveli: { landmarkLabel: 'Tirunelveli · Palayamkottai Business Hub', heroIdx: 4, secondaryIdx: 0 },
  thanjavur: { landmarkLabel: 'Thanjavur · Medical College Road & Hub', heroIdx: 1, secondaryIdx: 2 },
  kancheepuram: { landmarkLabel: 'Kancheepuram · Sriperumbudur & Retail Hub', heroIdx: 3, secondaryIdx: 4 },
  chengalpattu: { landmarkLabel: 'Chengalpattu · GST Road & Maraimalai Hub', heroIdx: 0, secondaryIdx: 4 },
};

export function getCityShowcaseProfile(citySlug: string, cityName: string): CityVisualProfile {
  const normalizedSlug = citySlug.toLowerCase();
  const explicit = CITY_HIGHLIGHTS[normalizedSlug];

  if (explicit) {
    const heroPhoto = SOFT_WORKSPACE_PHOTOS[explicit.heroIdx];
    const secondaryPhoto = SOFT_WORKSPACE_PHOTOS[explicit.secondaryIdx];
    return {
      heroImage: heroPhoto.src,
      whyChooseImage: secondaryPhoto.src,
      heroAlt: `${cityName} digital team — ${heroPhoto.altSuffix}`,
      landmarkLabel: explicit.landmarkLabel,
    };
  }

  let hash = 0;
  for (let i = 0; i < normalizedSlug.length; i += 1) {
    hash = (hash * 31 + normalizedSlug.charCodeAt(i)) % SOFT_WORKSPACE_PHOTOS.length;
  }
  const heroPhoto = SOFT_WORKSPACE_PHOTOS[hash];
  const secondaryPhoto = SOFT_WORKSPACE_PHOTOS[(hash + 2) % SOFT_WORKSPACE_PHOTOS.length];

  return {
    heroImage: heroPhoto.src,
    whyChooseImage: secondaryPhoto.src,
    heroAlt: `${cityName} businesses — ${heroPhoto.altSuffix}`,
    landmarkLabel: `${cityName} · Tamil Nadu Digital Growth Hub`,
  };
}

export function getSubServicesForService(serviceSlug: ServiceSlug, city: string): SubServiceItem[] {
  const styles = [
    { cardBgClass: 'bg-[#f4f8ff] dark:bg-background-8 border-[#dbeafe]', iconBgClass: 'bg-[#e0ecff] text-[#1d4ed8]' },
    { cardBgClass: 'bg-[#fdf4f7] dark:bg-background-8 border-[#fce7f3]', iconBgClass: 'bg-[#fce7f3] text-[#be185d]' },
    { cardBgClass: 'bg-[#fffbeb] dark:bg-background-8 border-[#fef3c7]', iconBgClass: 'bg-[#fef3c7] text-[#b45309]' },
    { cardBgClass: 'bg-[#f0fdf7] dark:bg-background-8 border-[#dcfce7]', iconBgClass: 'bg-[#dcfce7] text-[#15803d]' },
    { cardBgClass: 'bg-[#f6f3ff] dark:bg-background-8 border-[#ede9fe]', iconBgClass: 'bg-[#ede9fe] text-[#864ffe]' },
    { cardBgClass: 'bg-[#fff5f2] dark:bg-background-8 border-[#ffedd5]', iconBgClass: 'bg-[#ffedd5] text-[#c2410c]' },
  ];

  const byService: Record<ServiceSlug, { title: string; description: string; iconKey: SubServiceItem['iconKey'] }[]> = {
    'website-development': [
      { title: 'Business Website', description: `Clean, trustworthy showcase sites built to turn ${city} searches into enquiries.`, iconKey: 'browser' },
      { title: 'E-Commerce Store', description: 'Fast product catalogs, cart flows, UPI/payment readiness & mobile checkout.', iconKey: 'cart' },
      { title: 'Custom Web Applications', description: 'Tailored portals, booking tools, and client dashboards built on Next.js.', iconKey: 'layers' },
      { title: 'High-Converting Landing Pages', description: 'Campaign-specific pages engineered for Google Search & Meta Ads leads.', iconKey: 'smartphone' },
      { title: 'WordPress & Laravel Builds', description: 'Flexible CMS and custom PHP/Laravel sites your team can update effortlessly.', iconKey: 'code' },
      { title: 'Website Redesign & Speed Fix', description: 'Modernize outdated sites for Core Web Vitals, mobile UX, and Local SEO.', iconKey: 'refresh' },
    ],
    'custom-software-development': [
      { title: 'Custom CRM Portals', description: `Track leads, follow-ups, and branch sales pipelines cleanly across ${city}.`, iconKey: 'layers' },
      { title: 'Billing & GST Systems', description: 'Automated quotations, tax invoices, payment reminders, and ledger exports.', iconKey: 'browser' },
      { title: 'Inventory & Stock Control', description: 'Multi-godown and showroom stock tracking with low-stock alerts.', iconKey: 'cart' },
      { title: 'Clinic & Institute Portals', description: 'Appointment queues, patient records, batch scheduling & fee portals.', iconKey: 'smartphone' },
      { title: 'API & Workflow Automation', description: 'Connect WhatsApp alerts, spreadsheets, and third-party tools automatically.', iconKey: 'code' },
      { title: 'Legacy System Upgrades', description: 'Migrate slow desktop databases into fast, cloud-accessible web apps.', iconKey: 'refresh' },
    ],
    'mobile-app-development': [
      { title: 'Android App Engineering', description: `Smooth Kotlin & React Native apps built for high usage across ${city}.`, iconKey: 'smartphone' },
      { title: 'iOS App Development', description: 'Clean Apple App Store-ready builds matching modern iOS interface standards.', iconKey: 'browser' },
      { title: 'Booking & Service Apps', description: 'Slot scheduling, service requests, live notifications, and customer reviews.', iconKey: 'layers' },
      { title: 'E-Commerce & Delivery Apps', description: 'Catalog browsing, live order status, and integrated store admin sync.', iconKey: 'cart' },
      { title: 'Field Team Companion Apps', description: 'Mobile check-ins, technician job updates, and instant photo uploads.', iconKey: 'code' },
      { title: 'App Redesign & API Sync', description: 'Upgrade existing mobile UX and link live data with your web dashboard.', iconKey: 'refresh' },
    ],
    'digital-marketing': [
      { title: 'Local Search & Maps SEO', description: `Rank cleanly for high-intent local searches across ${city} & nearby towns.`, iconKey: 'browser' },
      { title: 'Google Search & Call Ads', description: 'Capture buyers searching right now with tight keyword & geo controls.', iconKey: 'layers' },
      { title: 'Meta & WhatsApp Lead Ads', description: 'Creative Facebook & Instagram campaigns routing leads straight to WhatsApp.', iconKey: 'smartphone' },
      { title: 'Instagram Reels & Video Growth', description: 'Hook-focused short-form videos edited in English & Tamil for local recall.', iconKey: 'cart' },
      { title: 'Landing Page Conversion Setup', description: 'Turn clicks into enquiries with clear offers, speed, and analytics.', iconKey: 'code' },
      { title: 'Monthly Analytics & Retargeting', description: 'Transparent cost-per-lead tracking and remarketing improvements.', iconKey: 'refresh' },
    ],
    'seo-services': [
      { title: 'Technical SEO & Web Vitals', description: 'Fix crawl blocks, schema JSON-LD, mobile speed, and canonical hierarchy.', iconKey: 'code' },
      { title: 'Google Business Profile SEO', description: `Optimize local categories, posts, Q&A, and service zones for ${city}.`, iconKey: 'smartphone' },
      { title: 'Service & Location Pages', description: 'Non-duplicate, original service-city architecture aligned with search intent.', iconKey: 'layers' },
      { title: 'On-Page Content Optimization', description: 'Clear heading structure, internal links, meta tags, and helpful guides.', iconKey: 'browser' },
      { title: 'E-Commerce Category SEO', description: 'Structured product schema and clean filter URLs for online stores.', iconKey: 'cart' },
      { title: 'Search Console Monitoring', description: 'Track impressions, indexing health, and organic lead growth monthly.', iconKey: 'refresh' },
    ],
    'social-media-marketing': [
      { title: 'Monthly Content Calendars', description: `Structured feed & Reel schedules aligned with ${city} retail & seasonal peaks.`, iconKey: 'layers' },
      { title: 'Instagram & Reels Management', description: 'Consistent visual grids, stories, and high-retention short video growth.', iconKey: 'smartphone' },
      { title: 'Facebook Page & Community', description: 'Local awareness posts and inquiry routing for regional Tamil Nadu audiences.', iconKey: 'browser' },
      { title: 'LinkedIn B2B Positioning', description: 'Credible company updates and case highlights for B2B decision makers.', iconKey: 'code' },
      { title: 'Product Launch Campaigns', description: 'Coordinated teasers, offer highlights, and story CTAs for new launches.', iconKey: 'cart' },
      { title: 'Engagement & Insights Review', description: 'Monthly reach, saves, clicks, and follower quality reporting.', iconKey: 'refresh' },
    ],
    'instagram-video-editing': [
      { title: '3-Second Hook Reels', description: 'Retention-first opening cuts engineered to stop the scroll immediately.', iconKey: 'smartphone' },
      { title: 'Bilingual Tamil & English Captions', description: 'Crisp, readable subtitles styled cleanly for sound-off mobile viewers.', iconKey: 'browser' },
      { title: 'Product & Showroom Showcase Edits', description: `Dynamic pacing for ${city} retail stores, clinics, cafes & real estate.`, iconKey: 'cart' },
      { title: 'YouTube Shorts Optimization', description: 'Cross-format 9:16 exports tailored cleanly for Shorts discovery.', iconKey: 'layers' },
      { title: 'Color Grade & Audio Cleanup', description: 'Clear dialogue leveling, music pacing, and subtle motion callouts.', iconKey: 'code' },
      { title: 'Ad Creative Hook Variations', description: 'Multiple opening hooks for A/B testing on paid Meta Reels campaigns.', iconKey: 'refresh' },
    ],
    'google-ads-management': [
      { title: 'High-Intent Search Campaigns', description: `Appear when ${city} customers actively search your exact service keywords.`, iconKey: 'browser' },
      { title: 'Call-Only & Local Campaigns', description: 'Direct mobile call extensions and map ads for local service teams.', iconKey: 'smartphone' },
      { title: 'Negative Keyword Hygiene', description: 'Block irrelevant searches proactively so ad budgets convert efficiently.', iconKey: 'code' },
      { title: 'YouTube In-Stream & Discovery', description: 'Local video awareness paired with remarketing audiences.', iconKey: 'layers' },
      { title: 'Shopping & E-Commerce Ads', description: 'Clean product feed optimization for regional online retailers.', iconKey: 'cart' },
      { title: 'Google Tag & Conversion Audits', description: 'Verify calls, WhatsApp taps, and enquiry forms cleanly inside Google Ads.', iconKey: 'refresh' },
    ],
    'meta-ads-management': [
      { title: 'Click-to-WhatsApp Campaigns', description: `Start direct customer conversations in ${city} from Instagram & Facebook feeds.`, iconKey: 'smartphone' },
      { title: 'Instant Lead Form Funnels', description: 'Custom qualifying questions built cleanly for clinics, real estate & B2B.', iconKey: 'layers' },
      { title: 'Geo-Radius Local Targeting', description: 'Focus budget tightly on specific pin codes and commercial belts.', iconKey: 'browser' },
      { title: 'E-Commerce Catalog & ROAS Ads', description: 'Dynamic product carousels and checkout retargeting campaigns.', iconKey: 'cart' },
      { title: 'Reels & Video Ad Testing', description: 'Pair winning video hooks with structured audience ad sets.', iconKey: 'code' },
      { title: 'Meta Pixel & CAPI Tracking', description: 'Clean conversion event tracking and creative refresh cycles.', iconKey: 'refresh' },
    ],
    'social-media-content-creation': [
      { title: 'Brand Feed Design System', description: 'Cohesive colors, typography, and recognizable grid templates.', iconKey: 'layers' },
      { title: 'Educational Carousels', description: 'Swipe-worthy explainers building authority and shares for local brands.', iconKey: 'browser' },
      { title: 'Reels Scripting & Storyboards', description: 'Simple talking-point scripts your team can shoot quickly on phone.', iconKey: 'smartphone' },
      { title: 'Offer & Festival Creatives', description: `Weekly deals and Tamil Nadu seasonal promos crafted cleanly for ${city}.`, iconKey: 'cart' },
      { title: 'Bilingual Caption Copywriting', description: 'Clear English and Tamil messaging aligned with your brand tone.', iconKey: 'code' },
      { title: 'Ad Static & Story Variations', description: 'Multiple clean aspect ratios ready for organic feeds or boosted ads.', iconKey: 'refresh' },
    ],
    'digital-consulting': [
      { title: 'Digital Asset & Website Audit', description: `Review current speed, SEO health, and conversion leaks for your ${city} brand.`, iconKey: 'browser' },
      { title: '90-Day Growth Roadmap', description: 'Prioritized launch plan separating quick wins from long-term builds.', iconKey: 'layers' },
      { title: 'Tech Stack & Cost Guidance', description: 'Honest build-vs-buy advice before investing in software or tools.', iconKey: 'code' },
      { title: 'Funnel & Lead Routing Review', description: 'Streamline phone, WhatsApp, CRM, and enquiry follow-up handoffs.', iconKey: 'smartphone' },
      { title: 'Ad Budget Allocation Plan', description: 'Balance organic SEO, Reels, Google Ads, and Meta Ads realistically.', iconKey: 'cart' },
      { title: 'Vendor & Rebuild Advisory', description: 'Clear scope checklists so small businesses avoid bloated quotes.', iconKey: 'refresh' },
    ],
  };

  return byService[serviceSlug].map((item, idx) => ({
    ...item,
    cardBgClass: styles[idx].cardBgClass,
    iconBgClass: styles[idx].iconBgClass,
  }));
}

export function getZonesForCity(citySlug: string, cityName: string, localAreasServed: string[]): LocalityZoneGroup[] {
  const slug = citySlug.toLowerCase();

  if (slug === 'vellore') {
    return [
      {
        id: 'katpadi-northern-vellore',
        zoneTitle: 'Katpadi, Dharapadavedu & Northern Vellore',
        description: 'Serving coaching academies, student services, clinics, cafes & commercial ventures in northern Vellore.',
        localities: ['Katpadi', 'Dharapadavedu', 'Kangeyanallur', 'Tiruvalam', 'Serkadu'],
      },
      {
        id: 'central-vellore',
        zoneTitle: 'Gandhi Nagar, Thottapalayam & Central Vellore',
        description: 'Supporting showrooms, jewelers, clinics, coaching centers & corporate offices across central Vellore.',
        localities: ['Gandhi Nagar', 'Silk Mill', 'Thottapalayam', 'Saidapet', 'Kosapet', 'Velapadi'],
      },
      {
        id: 'sathuvachari-bagayam',
        zoneTitle: 'Sathuvachari, Bagayam & Thorapadi',
        description: 'Dedicated digital support for hospitals, diagnostic labs, residential hubs & service enterprises.',
        localities: ['Sathuvachari', 'Bagayam', 'Thorapadi', 'Viruthampet', 'Kaniyambadi'],
      },
      {
        id: 'outer-vellore-belt',
        zoneTitle: 'Gudiyatham, Pernambut & Western Vellore Towns',
        description: 'Expanding search & social visibility across municipalities and trading towns of Vellore district.',
        localities: ['Gudiyatham', 'Pernambut', 'Pallikonda', 'Anaicut', 'Odugathur', 'K.V. Kuppam'],
      },
    ];
  }

  if (slug === 'chennai') {
    return [
      {
        id: 'central-chennai',
        zoneTitle: 'Central Chennai',
        description: 'Supporting retail showrooms, clinics, offices & corporate brands in central Chennai.',
        localities: ['T Nagar', 'Nungambakkam', 'Egmore', 'Anna Salai', 'Mylapore', 'Alwarpet', 'Teynampet', 'Kodambakkam', 'Kilpauk', 'Vadapalani'],
      },
      {
        id: 'south-chennai',
        zoneTitle: 'South Chennai & GST Corridor',
        description: 'Built for healthcare clinics, retail brands, academies & B2B teams across South Chennai.',
        localities: ['Adyar', 'Velachery', 'Guindy', 'Besant Nagar', 'Thiruvanmiyur', 'Medavakkam', 'Tambaram', 'Chromepet', 'Pallavaram'],
      },
      {
        id: 'omr-it-corridor',
        zoneTitle: 'OMR, IT Corridor & ECR',
        description: 'Fast SaaS, startup & digital service execution along the OMR tech and coastal corridor.',
        localities: ['OMR (Old Mahabalipuram Road)', 'Taramani', 'Perungudi', 'Thoraipakkam', 'Sholinganallur', 'Navalur', 'Siruseri', 'Kelambakkam', 'Neelankarai'],
      },
      {
        id: 'west-north-chennai',
        zoneTitle: 'West, North & Industrial Belt',
        description: 'Serving manufacturing estates, logistics firms & wholesale traders across West & North Chennai.',
        localities: ['Anna Nagar', 'Ambattur Industrial Estate', 'Porur', 'Mogappair', 'Koyambedu', 'Perambur', 'Kolathur', 'Avadi', 'Sriperumbudur', 'Oragadam'],
      },
    ];
  }

  if (slug === 'coimbatore') {
    return [
      {
        id: 'central-coimbatore',
        zoneTitle: 'RS Puram, Race Course & Commercial Core',
        description: 'Serving healthcare brands, retail showrooms, educational groups & corporate offices.',
        localities: ['RS Puram', 'Race Course', 'Gandhipuram', 'Town Hall', 'Saibaba Colony', 'Cross Cut Road'],
      },
      {
        id: 'it-peelamedu-belt',
        zoneTitle: 'Peelamedu, Avinashi Road & IT Corridor',
        description: 'Engineered for SaaS startups, engineering colleges, hospitals & tech teams.',
        localities: ['Peelamedu', 'Avinashi Road', 'Hopes College', 'Tidel Park / ELCOT', 'Saravanampatti', 'Kalapatti', 'Singanallur'],
      },
      {
        id: 'industrial-coimbatore',
        zoneTitle: 'Industrial & Manufacturing Clusters',
        description: 'B2B catalogs, ERP/CRM portals, and search generation for industrial suppliers.',
        localities: ['SIDCO Kurichi', 'Neelambur', 'Kinathukadavu', 'Pollachi Road', 'Mettupalayam Road', 'Thudiyalur'],
      },
    ];
  }

  if (slug === 'madurai') {
    return [
      {
        id: 'central-madurai',
        zoneTitle: 'Anna Nagar, KK Nagar & Business Core',
        description: 'Supporting hospitals, coaching centers, showrooms & retail stores across Madurai.',
        localities: ['Anna Nagar', 'KK Nagar', 'Tallakulam', 'Goripalayam', 'Simmakkal', 'Town Hall Road'],
      },
      {
        id: 'growth-corridors-madurai',
        zoneTitle: 'Bypass Road, Mattuthavani & Outer Belts',
        description: 'Helping expanding showrooms, builders, and textile & food brands capture search leads.',
        localities: ['Bypass Road', 'Mattuthavani', 'Thirunagar', 'Kalavasal', 'Thirupparankundram', 'Othakadai'],
      },
    ];
  }

  // Dynamic structured zones for all remaining Tamil Nadu districts & cities
  const midpoint = Math.ceil(localAreasServed.length / 2);
  const zoneOneAreas = localAreasServed.slice(0, Math.max(midpoint, 1));
  const zoneTwoAreas = localAreasServed.slice(Math.max(midpoint, 1));

  const zones: LocalityZoneGroup[] = [
    {
      id: `${slug}-central-zone`,
      zoneTitle: `Central ${cityName} & Commercial Hubs`,
      description: `Targeted websites, custom software, and local search growth for businesses across core ${cityName}.`,
      localities: zoneOneAreas.length > 0 ? zoneOneAreas : [cityName],
    },
  ];

  if (zoneTwoAreas.length > 0) {
    zones.push({
      id: `${slug}-corridor-zone`,
      zoneTitle: `${cityName} Growth Corridors & Surrounding Towns`,
      description: `Serving retail, industrial, healthcare & service businesses operating in wider ${cityName} zones.`,
      localities: zoneTwoAreas,
    });
  }

  return zones;
}

export const REALISTIC_WEBSITE_BLUEPRINTS: (WebsitePreviewBlueprint & { previewImage: string })[] = [
  {
    id: 'clinic-booking-site',
    title: 'Multi-Specialty Clinic & Appointment Web Portal',
    subtitle: 'Healthcare Website · Patient Booking Blueprint',
    domainLabel: 'clinic-portal-demo.velloremedia.in',
    previewImage: '/velloremedia/work/velloremedia-showcase-project-04.png',
    heroHeading: 'Compassionate Care & Easy Slot Booking',
    heroSubline: 'Doctor profiles, department schedules & instant WhatsApp/appointment forms.',
    accentHex: '#0ea5e9',
    badgeText: 'Mobile-First · Local SEO Ready',
    ctaLabel: 'Book Appointment →',
    stats: ['Core Web Vitals Ready', 'Doctor Directory', 'Maps Integrated'],
    serviceHref: '/services/website-development',
  },
  {
    id: 'retail-ecommerce-site',
    title: 'Regional Retail Showroom & E-Commerce Storefront',
    subtitle: 'E-Commerce Website · Retail Blueprint',
    domainLabel: 'retail-store-demo.velloremedia.in',
    previewImage: '/velloremedia/work/velloremedia-showcase-project-08.png',
    heroHeading: 'Curated Collections Delivered Across Tamil Nadu',
    heroSubline: 'Category filters, clean product cards, GST checkout & WhatsApp order support.',
    accentHex: '#864ffe',
    badgeText: 'Fast Storefront · Schema Ready',
    ctaLabel: 'Browse Catalog →',
    stats: ['Category Filters', 'UPI & Card Flow', 'Order Alerts'],
    serviceHref: '/services/website-development',
  },
  {
    id: 'crm-billing-portal',
    title: 'Multi-Branch CRM, Billing & Stock Web Application',
    subtitle: 'Custom Software · Operations Blueprint',
    domainLabel: 'ops-crm-demo.velloremedia.in',
    previewImage: '/velloremedia/work/velloremedia-showcase-cms-portal.png',
    heroHeading: 'One Unified Portal for Leads, Invoices & Stock',
    heroSubline: 'Role-based staff dashboards, GST invoice PDFs & branch-wise status filters.',
    accentHex: '#10b981',
    badgeText: 'Role-Based CRM · PostgreSQL',
    ctaLabel: 'View Pipeline →',
    stats: ['Lead Pipeline', 'GST Invoices', 'Branch Sync'],
    serviceHref: '/services/custom-software-development',
  },
  {
    id: 'academy-lead-site',
    title: 'Coaching Institute & Admissions Lead Platform',
    subtitle: 'Web + Google Ads & Reels Funnel Blueprint',
    domainLabel: 'academy-hub-demo.velloremedia.in',
    previewImage: '/velloremedia/work/velloremedia-showcase-project-06.png',
    heroHeading: 'Structured Batches & Enquiry Conversion Funnel',
    heroSubline: 'Course pages paired with Google Search Ads & Tamil/English Instagram Reels.',
    accentHex: '#f59e0b',
    badgeText: 'High-Intent Search + Reels',
    ctaLabel: 'Download Brochure →',
    stats: ['Course Matrix', 'Enquiry Forms', 'Ad Tracking'],
    serviceHref: '/services/digital-marketing',
  },
  {
    id: 'hotel-booking-site',
    title: 'Hospitality & Hotel Direct Booking Platform',
    subtitle: 'Hotel Website · Room & Banquet Booking Blueprint',
    domainLabel: 'hotel-stays-demo.velloremedia.in',
    previewImage: '/velloremedia/work/velloremedia-showcase-project-03.png',
    heroHeading: 'Direct Room Bookings Without High OTA Commissions',
    heroSubline: 'Room gallery, tariff overview, banquet enquiries & WhatsApp concierge routing.',
    accentHex: '#e11d48',
    badgeText: 'Hospitality · Direct Bookings',
    ctaLabel: 'Check Availability →',
    stats: ['Room Gallery', 'Direct Enquiry', 'Local Maps SEO'],
    serviceHref: '/services/website-development',
  },
];
