export type ServiceSlug =
  | 'website-development'
  | 'custom-software-development'
  | 'mobile-app-development'
  | 'digital-marketing'
  | 'social-media-marketing'
  | 'seo-services'
  | 'instagram-video-editing'
  | 'google-ads-management'
  | 'meta-ads-management'
  | 'social-media-content-creation'
  | 'digital-consulting';

export type SearchIntent = 'transactional' | 'commercial' | 'informational' | 'navigational';

export type ContentStatus = 'planned' | 'drafted' | 'published';

export interface KeywordEntry {
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: SearchIntent;
  service: ServiceSlug | 'multi-service';
  state: string;
  district: string | null;
  city: string | null;
  targetUrl: string;
  indexable: boolean;
  contentStatus: ContentStatus;
  /** Populate only with verified Google Keyword Planner / Search Console data. */
  searchVolume: number | null;
  /** Populate only with verified research data. */
  keywordDifficulty: number | null;
  /** Populate only from verified rank-tracking / Search Console data. */
  rankingPosition: number | null;
}

export interface ServiceClusterTemplate {
  service: ServiceSlug;
  serviceName: string;
  primaryPattern: string;
  companyVariations: string[];
  serviceVariations: string[];
  customerAndCostVariations: string[];
}

/**
 * Multi-intent keyword cluster templates mapped per service.
 * `{city}` is expanded dynamically for target cities, districts, states, and India.
 */
export const SERVICE_KEYWORD_CLUSTERS: Record<ServiceSlug, ServiceClusterTemplate> = {
  'website-development': {
    service: 'website-development',
    serviceName: 'Website Development',
    primaryPattern: 'Web Development Company in {city}',
    companyVariations: [
      'Web Development Company in {city}',
      'Website Development Company in {city}',
      'Web Design Company in {city}',
      'Website Designing Company in {city}',
      'Web Development Agency in {city}',
    ],
    serviceVariations: [
      'Web Development Services in {city}',
      'Website Development Services in {city}',
      'Web Design Services in {city}',
      'Custom Website Development in {city}',
      'Business Website Development in {city}',
      'Ecommerce Website Development in {city}',
      'WordPress Website Development in {city}',
      'Laravel Website Development in {city}',
      'Next.js Website Development in {city}',
    ],
    customerAndCostVariations: [
      'Website Developers in {city}',
      'Web Developers in {city}',
      'Website Designers in {city}',
      'Affordable Website Development in {city}',
      'Best Website Development Company in {city}',
      'Professional Website Developers in {city}',
      'Website Creation Services in {city}',
      'Website Development Cost in {city}',
      'Website Development Price in {city}',
    ],
  },
  'custom-software-development': {
    service: 'custom-software-development',
    serviceName: 'Custom Software Development',
    primaryPattern: 'Software Development Company in {city}',
    companyVariations: [
      'Software Development Company in {city}',
      'Custom Software Company in {city}',
      'Software Agency in {city}',
      'IT Solutions Company in {city}',
    ],
    serviceVariations: [
      'Software Development Services in {city}',
      'Custom Software Development Services in {city}',
      'Web Application Development in {city}',
      'CRM Software Development in {city}',
      'ERP Software Development in {city}',
      'Business Automation Software in {city}',
    ],
    customerAndCostVariations: [
      'Software Developers in {city}',
      'Custom Software Developers in {city}',
      'Affordable Software Development in {city}',
      'Best Software Development Company in {city}',
      'Software Development Cost in {city}',
    ],
  },
  'mobile-app-development': {
    service: 'mobile-app-development',
    serviceName: 'Mobile App Development',
    primaryPattern: 'Mobile App Development Company in {city}',
    companyVariations: [
      'Mobile App Development Company in {city}',
      'App Development Company in {city}',
      'Mobile App Agency in {city}',
      'Android App Development Company in {city}',
    ],
    serviceVariations: [
      'Mobile App Development Services in {city}',
      'Android App Development in {city}',
      'iOS App Development in {city}',
      'Cross-Platform App Development in {city}',
      'Custom Business App Development in {city}',
    ],
    customerAndCostVariations: [
      'Mobile App Developers in {city}',
      'App Developers in {city}',
      'Affordable App Development in {city}',
      'Best Mobile App Development Company in {city}',
      'Mobile App Development Cost in {city}',
    ],
  },
  'digital-marketing': {
    service: 'digital-marketing',
    serviceName: 'Digital Marketing',
    primaryPattern: 'Digital Marketing Agency in {city}',
    companyVariations: [
      'Digital Marketing Agency in {city}',
      'Digital Marketing Company in {city}',
      'Online Marketing Agency in {city}',
      'Performance Marketing Agency in {city}',
    ],
    serviceVariations: [
      'Digital Marketing Services in {city}',
      'Lead Generation Services in {city}',
      'Online Brand Promotion Services in {city}',
      'Full-Service Digital Marketing in {city}',
    ],
    customerAndCostVariations: [
      'Digital Marketing Experts in {city}',
      'Best Digital Marketing Agency in {city}',
      'Affordable Digital Marketing in {city}',
      'Digital Marketing Packages in {city}',
      'Digital Marketing Price in {city}',
    ],
  },
  'seo-services': {
    service: 'seo-services',
    serviceName: 'SEO & Local SEO',
    primaryPattern: 'SEO Company in {city}',
    companyVariations: [
      'SEO Company in {city}',
      'SEO Agency in {city}',
      'Search Engine Optimization Company in {city}',
    ],
    serviceVariations: [
      'SEO Services in {city}',
      'Local SEO Services in {city}',
      'Google Business Profile Optimization in {city}',
      'Technical SEO Services in {city}',
      'Ecommerce SEO Services in {city}',
    ],
    customerAndCostVariations: [
      'SEO Experts in {city}',
      'SEO Consultants in {city}',
      'Best SEO Company in {city}',
      'Affordable SEO Services in {city}',
      'SEO Packages Cost in {city}',
    ],
  },
  'social-media-marketing': {
    service: 'social-media-marketing',
    serviceName: 'Social Media Marketing',
    primaryPattern: 'Social Media Marketing Agency in {city}',
    companyVariations: [
      'Social Media Marketing Agency in {city}',
      'Social Media Agency in {city}',
      'SMM Company in {city}',
      'Instagram Marketing Agency in {city}',
    ],
    serviceVariations: [
      'Social Media Marketing Services in {city}',
      'Social Media Management in {city}',
      'Facebook & Instagram Marketing in {city}',
      'Brand Awareness Campaigns in {city}',
    ],
    customerAndCostVariations: [
      'Social Media Managers in {city}',
      'Best Social Media Agency in {city}',
      'Affordable Social Media Marketing in {city}',
      'Social Media Marketing Packages in {city}',
    ],
  },
  'instagram-video-editing': {
    service: 'instagram-video-editing',
    serviceName: 'Instagram Reels & Video Editing',
    primaryPattern: 'Instagram Reels Editing in {city}',
    companyVariations: [
      'Instagram Reels Editing Agency in {city}',
      'Video Editing Agency in {city}',
      'Short-Form Video Studio in {city}',
    ],
    serviceVariations: [
      'Instagram Reels Editing Services in {city}',
      'Short-Form Video Editing in {city}',
      'Business Promotional Video Editing in {city}',
      'Motion Graphics Reels Editing in {city}',
    ],
    customerAndCostVariations: [
      'Instagram Video Editors in {city}',
      'Reels Video Editors in {city}',
      'Affordable Reels Editing in {city}',
      'Instagram Video Editing Price in {city}',
    ],
  },
  'google-ads-management': {
    service: 'google-ads-management',
    serviceName: 'Google Ads Management',
    primaryPattern: 'Google Ads Management in {city}',
    companyVariations: [
      'Google Ads Agency in {city}',
      'PPC Agency in {city}',
      'Search Engine Marketing Company in {city}',
    ],
    serviceVariations: [
      'Google Ads Management Services in {city}',
      'Google Search Ads Campaign Management in {city}',
      'YouTube Ads Management in {city}',
      'Lead Generation PPC Services in {city}',
    ],
    customerAndCostVariations: [
      'Google Ads Specialist in {city}',
      'PPC Experts in {city}',
      'Affordable Google Ads Management in {city}',
      'Google Ads Management Cost in {city}',
    ],
  },
  'meta-ads-management': {
    service: 'meta-ads-management',
    serviceName: 'Meta Ads Management',
    primaryPattern: 'Meta Ads Management in {city}',
    companyVariations: [
      'Meta Ads Agency in {city}',
      'Facebook Ads Agency in {city}',
      'Instagram Ads Agency in {city}',
    ],
    serviceVariations: [
      'Meta Ads Management Services in {city}',
      'Facebook & Instagram Paid Ads in {city}',
      'Retargeting & Lead Ads Management in {city}',
    ],
    customerAndCostVariations: [
      'Meta Ads Specialist in {city}',
      'Facebook Ads Manager in {city}',
      'Affordable Meta Ads Management in {city}',
      'Meta Ads Management Price in {city}',
    ],
  },
  'social-media-content-creation': {
    service: 'social-media-content-creation',
    serviceName: 'Social Media Content Creation',
    primaryPattern: 'Social Media Content Creation in {city}',
    companyVariations: [
      'Content Creation Agency in {city}',
      'Social Media Creative Studio in {city}',
    ],
    serviceVariations: [
      'Social Media Content Creation Services in {city}',
      'Brand Post & Carousel Design in {city}',
      'Reels Scripting & Content Planning in {city}',
    ],
    customerAndCostVariations: [
      'Social Media Content Creators in {city}',
      'Affordable Content Creation Packages in {city}',
      'Social Media Content Cost in {city}',
    ],
  },
  'digital-consulting': {
    service: 'digital-consulting',
    serviceName: 'Business Growth & Digital Consulting',
    primaryPattern: 'Digital Growth Consulting in {city}',
    companyVariations: [
      'Digital Consulting Agency in {city}',
      'Business Growth Consultants in {city}',
    ],
    serviceVariations: [
      'Digital Transformation Consulting in {city}',
      'Conversion & Funnel Strategy in {city}',
      'Small Business Digital Advisory in {city}',
    ],
    customerAndCostVariations: [
      'Digital Strategy Consultant in {city}',
      'Affordable Business Digital Consulting in {city}',
    ],
  },
};

export function expandClusterKeywords(service: ServiceSlug, city: string): {
  primaryKeyword: string;
  secondaryKeywords: string[];
} {
  const template = SERVICE_KEYWORD_CLUSTERS[service];
  const replaceCity = (phrase: string) => phrase.replaceAll('{city}', city);
  const primaryKeyword = replaceCity(template.primaryPattern);
  const all = [
    ...template.companyVariations,
    ...template.serviceVariations,
    ...template.customerAndCostVariations,
  ].map(replaceCity);

  const secondaryKeywords = Array.from(new Set(all)).filter((item) => item !== primaryKeyword);
  return { primaryKeyword, secondaryKeywords };
}

/**
 * Initial structured SEO keyword database for core services and priority locations.
 * All volume, difficulty, and ranking fields remain `null` until verified externally.
 */
export const keywordRegistry: KeywordEntry[] = [
  {
    ...expandClusterKeywords('website-development', 'Vellore'),
    searchIntent: 'transactional',
    service: 'website-development',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/web-development-company-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    ...expandClusterKeywords('custom-software-development', 'Vellore'),
    searchIntent: 'transactional',
    service: 'custom-software-development',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/software-development-company-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    ...expandClusterKeywords('mobile-app-development', 'Vellore'),
    searchIntent: 'transactional',
    service: 'mobile-app-development',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/mobile-app-development-company-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    ...expandClusterKeywords('digital-marketing', 'Vellore'),
    searchIntent: 'transactional',
    service: 'digital-marketing',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/digital-marketing-agency-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    ...expandClusterKeywords('seo-services', 'Vellore'),
    searchIntent: 'transactional',
    service: 'seo-services',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/seo-company-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    ...expandClusterKeywords('social-media-marketing', 'Vellore'),
    searchIntent: 'transactional',
    service: 'social-media-marketing',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/social-media-marketing-agency-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    ...expandClusterKeywords('instagram-video-editing', 'Vellore'),
    searchIntent: 'transactional',
    service: 'instagram-video-editing',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/instagram-reels-editing-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    ...expandClusterKeywords('google-ads-management', 'Vellore'),
    searchIntent: 'transactional',
    service: 'google-ads-management',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/google-ads-management-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    ...expandClusterKeywords('meta-ads-management', 'Vellore'),
    searchIntent: 'transactional',
    service: 'meta-ads-management',
    state: 'Tamil Nadu',
    district: 'Vellore',
    city: 'Vellore',
    targetUrl: '/meta-ads-management-in-vellore',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    primaryKeyword: 'Digital Solutions & Marketing Agency in Tamil Nadu',
    secondaryKeywords: [
      'Web Development Company in Tamil Nadu',
      'Software Development Company in Tamil Nadu',
      'Digital Marketing Agency in Tamil Nadu',
      'SEO Company in Tamil Nadu',
    ],
    searchIntent: 'commercial',
    service: 'multi-service',
    state: 'Tamil Nadu',
    district: null,
    city: null,
    targetUrl: '/locations/india/tamil-nadu',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
  {
    primaryKeyword: 'Web Development & Digital Marketing Agency in India',
    secondaryKeywords: [
      'Web Development Company in India',
      'Affordable Software Development Company in India',
      'Digital Marketing Services Across India',
    ],
    searchIntent: 'commercial',
    service: 'multi-service',
    state: 'All India',
    district: null,
    city: null,
    targetUrl: '/locations/india',
    indexable: true,
    contentStatus: 'planned',
    searchVolume: null,
    keywordDifficulty: null,
    rankingPosition: null,
  },
];
