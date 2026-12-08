import { expandClusterKeywords, type ServiceSlug } from '@/data/seo/keyword-registry';
import { getServiceBySlug, SERVICE_CATALOG, type ServiceFaqItem } from '@/data/services/service-catalog';
import { TOP_10_TAMIL_NADU_DISTRICTS } from './tamil-nadu-districts';

export interface ServiceLocationPageData {
  slug: string;
  serviceSlug: ServiceSlug;
  city: string;
  district: string | null;
  state: string;
  stateSlug: string;
  locationHref: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  badgeText: string;
  intro: string;
  localContextHeading: string;
  localContextBody: string;
  localAreasServed: string[];
  industriesServed: string[];
  faqs: ServiceFaqItem[];
  indexable: boolean;
}

const SERVICE_URL_PREFIX_MAP: Record<ServiceSlug, string> = {
  'website-development': 'web-development-company-in',
  'custom-software-development': 'software-development-company-in',
  'mobile-app-development': 'mobile-app-development-company-in',
  'digital-marketing': 'digital-marketing-agency-in',
  'seo-services': 'seo-company-in',
  'social-media-marketing': 'social-media-marketing-agency-in',
  'instagram-video-editing': 'instagram-reels-editing-in',
  'google-ads-management': 'google-ads-management-in',
  'meta-ads-management': 'meta-ads-management-in',
  'social-media-content-creation': 'social-media-content-creation-in',
  'digital-consulting': 'digital-consulting-in',
};

function buildAlignedEntry(
  serviceSlug: ServiceSlug,
  cityName: string,
  citySlug: string,
  districtName: string | null,
  locationHref: string,
  areas: string[],
  industries: string[],
  localContext: string,
  extraFaqs: ServiceFaqItem[] = [],
): ServiceLocationPageData {
  const service = getServiceBySlug(serviceSlug)!;
  const { primaryKeyword } = expandClusterKeywords(serviceSlug, cityName);
  const prefix = SERVICE_URL_PREFIX_MAP[serviceSlug];
  const slug = `${prefix}-${citySlug}`;

  const alignedChallenges: Record<ServiceSlug, string> = {
    'website-development': `Businesses across ${areas.slice(0, 4).join(', ')} in ${cityName} need websites that load quickly on mobile data, highlight services clearly, and rank for local searches. VelloreMedia builds responsive Next.js, React, WordPress, and Laravel websites tailored to ${cityName} buyers.`,
    'custom-software-development': `Growing teams across ${industries.slice(0, 3).join(', ')} in ${cityName} often outgrow manual spreadsheets. We engineer custom CRM portals, billing systems, inventory trackers, and workflow dashboards tailored to ${cityName} business operations.`,
    'mobile-app-development': `From customer booking and local ordering to field-staff coordination in ${cityName}, VelloreMedia builds clean Android & iOS apps synced with your web admin dashboard.`,
    'digital-marketing': `Stand out across ${cityName} with connected SEO, Google Search Ads, Meta Ads, and Instagram Reels strategies designed around real enquiries rather than vanity metrics.`,
    'seo-services': `Rank sustainably across ${cityName} and ${districtName ?? 'Tamil Nadu'} with clean technical SEO, Google Business Profile optimization, schema markup, and intent-focused service pages.`,
    'social-media-marketing': `Build daily trust with ${cityName} customers on Instagram, Facebook, and YouTube through bilingual Tamil/English content calendars and brand storytelling.`,
    'instagram-video-editing': `Capture attention in ${cityName} feeds with hook-driven Instagram Reels and YouTube Shorts featuring crisp Tamil/English captions, pacing, and ad-ready variations.`,
    'google-ads-management': `Appear when ${cityName} buyers actively search on Google—using disciplined keyword filtering, local geo-fencing, and accurate call/WhatsApp tracking.`,
    'meta-ads-management': `Reach local audiences across ${areas.slice(0, 4).join(', ')} in ${cityName} using targeted Facebook & Instagram ads, Reels creatives, and click-to-WhatsApp funnels.`,
    'social-media-content-creation': `Keep your ${cityName} brand consistent every week with custom carousels, offer creatives, festival visuals, and short-form video scripts.`,
    'digital-consulting': `Get practical technology, funnel, and marketing prioritization for your ${cityName} business before committing to software or monthly ad spend.`,
  };

  const defaultFaqs: ServiceFaqItem[] = [
    {
      question: `Why choose VelloreMedia as your ${primaryKeyword}?`,
      answer: `Headquartered in Vellore, Tamil Nadu, VelloreMedia combines practical engineering, transparent weekly-offer starter packages, and direct Tamil & English support for businesses across ${cityName}.`,
    },
    {
      question: `How much does ${service.title.toLowerCase()} cost in ${cityName}?`,
      answer:
        'We offer affordable low-cost starter packages and weekly promotional offers for small businesses alongside custom milestone quotes for advanced projects. Visit our Weekly Offers page or submit an enquiry to lock in your quote.',
    },
    {
      question: `Which localities and industries in ${cityName} do you support?`,
      answer: `We work with businesses across ${areas.join(', ')}, including ${industries.join(', ')}.`,
    },
  ];

  return {
    slug,
    serviceSlug,
    city: cityName,
    district: districtName,
    state: 'Tamil Nadu',
    stateSlug: 'tamil-nadu',
    locationHref,
    seoTitle: `${primaryKeyword} | Affordable Packages — VelloreMedia`,
    seoDescription: `Looking for a trusted ${primaryKeyword}? VelloreMedia delivers affordable, SEO-focused ${service.title.toLowerCase()} for businesses in ${cityName} (${areas.slice(0, 3).join(', ')}), Tamil Nadu.`,
    h1: primaryKeyword,
    badgeText: `${cityName} · ${service.title}`,
    intro: `${localContext} ${alignedChallenges[serviceSlug]}`,
    localContextHeading: `${service.title} Tailored for ${cityName} Businesses`,
    localContextBody: alignedChallenges[serviceSlug],
    localAreasServed: areas,
    industriesServed: industries,
    faqs: [...extraFaqs, ...defaultFaqs],
    indexable: true,
  };
}

function generateAllTamilNaduServiceLocationPages(): ServiceLocationPageData[] {
  const pages: ServiceLocationPageData[] = [];
  const seen = new Set<string>();

  const pushPage = (entry: ServiceLocationPageData) => {
    if (!seen.has(entry.slug)) {
      seen.add(entry.slug);
      pages.push(entry);
    }
  };

  // 1. All 11 Core Services across ALL Top 10 Populous Tamil Nadu Districts (11 x 10 = 110 District Hubs)
  for (const dist of TOP_10_TAMIL_NADU_DISTRICTS) {
    for (const svc of SERVICE_CATALOG) {
      pushPage(
        buildAlignedEntry(
          svc.slug,
          dist.name,
          dist.slug,
          dist.name,
          `/locations/india/tamil-nadu/${dist.slug}`,
          dist.townsAndLocalities,
          dist.keyIndustries,
          dist.localContext,
          dist.slug === 'vellore' ? svc.faqs.slice(0, 2) : [],
        ),
      );
    }
  }

  // 2. Statewide Tamil Nadu Service Hub Pages
  const tnCoreServices: ServiceSlug[] = [
    'website-development',
    'custom-software-development',
    'mobile-app-development',
    'digital-marketing',
    'seo-services',
    'instagram-video-editing',
  ];
  for (const slug of tnCoreServices) {
    pushPage(
      buildAlignedEntry(
        slug,
        'Tamil Nadu',
        'tamil-nadu',
        null,
        '/locations/india/tamil-nadu',
        [
          'Chennai',
          'Kancheepuram',
          'Vellore',
          'Thiruvallur',
          'Salem',
          'Coimbatore',
          'Viluppuram',
          'Tirunelveli',
          'Madurai',
          'Tiruchirappalli',
        ],
        ['Small Businesses & Startups', 'Manufacturing & Textiles', 'Healthcare & Clinics', 'Education', 'Retail & E-Commerce'],
        'Serving Tamil Nadu’s Top 10 populous districts cleanly from our Vellore base with bilingual English & Tamil digital execution.',
      ),
    );
  }

  return pages;
}

export const SERVICE_LOCATION_PAGES: ServiceLocationPageData[] = generateAllTamilNaduServiceLocationPages();

export function getServiceLocationBySlug(slug: string): ServiceLocationPageData | undefined {
  return SERVICE_LOCATION_PAGES.find((item) => item.slug === slug);
}

export function getServiceLocationUrl(serviceSlug: ServiceSlug, citySlug: string): string {
  return `/${SERVICE_URL_PREFIX_MAP[serviceSlug]}-${citySlug}`;
}
