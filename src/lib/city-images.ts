import fs from 'node:fs';
import path from 'node:path';

export interface ResolvedCityImages {
  hero: string;
  landmark: string;
  office: string;
  gallery: string[];
  heroAlt: string;
  landmarkAlt: string;
  officeAlt: string;
  galleryAlts: string[];
  landmarkLabel: string;
  hasCustomPhotos: boolean;
}

const FALLBACK_POOL = [
  '/velloremedia/services/website-development-velloremedia-tamil-nadu.jpg',
  '/velloremedia/services/discovery-local-strategy-tamil-nadu.jpg',
  '/velloremedia/services/mobile-web-engineering-tamil-nadu.jpg',
  '/velloremedia/services/search-lead-conversion-tamil-nadu.jpg',
  '/velloremedia/services/custom-software-development-velloremedia.png',
  '/velloremedia/services/digital-marketing-velloremedia.webp',
];

const SERVICE_IMAGE_MAP: Record<string, string> = {
  'website-development': '/velloremedia/services/website-development-velloremedia-tamil-nadu.jpg',
  'custom-software-development': '/velloremedia/services/custom-software-development-velloremedia.png',
  'mobile-app-development': '/velloremedia/services/mobile-app-development-velloremedia.webp',
  'digital-marketing': '/velloremedia/services/digital-marketing-velloremedia.webp',
  'seo-local-seo': '/velloremedia/services/seo-local-seo-velloremedia.webp',
  'social-media-marketing': '/velloremedia/services/social-media-marketing-velloremedia.jpg',
  'instagram-reels-video-editing': '/velloremedia/services/instagram-reels-video-editing-velloremedia.jpg',
  'social-media-content-creation': '/velloremedia/services/social-media-content-creation-velloremedia.jpg',
  'google-ads-management': '/velloremedia/services/google-ads-management-velloremedia.jpg',
  'meta-ads-management': '/velloremedia/services/meta-ads-management-velloremedia.jpg',
  'business-growth-consulting': '/velloremedia/services/business-growth-consulting-velloremedia.webp',
};

export interface ShowcaseProjectAsset {
  src: string;
  label: string;
  category: string;
  description: string;
  serviceSlugs: string[];
}

export const SHOWCASE_PROJECT_ASSETS: ShowcaseProjectAsset[] = [
  {
    src: '/velloremedia/work/velloremedia-showcase-project-01.png',
    label: 'Covai Film Studio — Creative Media & Video Production Website',
    category: 'Media & Video Web',
    description: 'Studio showcase website designed for video production, Reels, and creative agency enquiries.',
    serviceSlugs: ['instagram-reels-video-editing', 'social-media-content-creation', 'social-media-marketing', 'website-development'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-02.png',
    label: 'Botanical & Organic Brand Showcase Website',
    category: 'Brand & Product Web',
    description: 'Clean botanical brand website highlighting natural product lines and customer trust.',
    serviceSlugs: ['website-development', 'social-media-content-creation', 'digital-marketing'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-03.png',
    label: 'Resort & Hotel Direct Booking Website',
    category: 'Hospitality Booking',
    description: 'Direct room availability, resort gallery, and commission-free hospitality booking flow.',
    serviceSlugs: ['website-development', 'seo-local-seo', 'google-ads-management'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-04.png',
    label: 'Cardiac Care Hospital & Clinic Appointment Website',
    category: 'Healthcare Web',
    description: 'Patient-friendly hospital portal with specialist schedules and online appointment booking.',
    serviceSlugs: ['website-development', 'seo-local-seo', 'google-ads-management'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-05.png',
    label: 'Educational Campus & Institution Website',
    category: 'Education Web',
    description: 'Campus overview, academic programs, and admissions inquiry portal for institutions.',
    serviceSlugs: ['website-development', 'seo-local-seo', 'meta-ads-management'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-06.png',
    label: 'Child Education & Coaching Center Website',
    category: 'Coaching & Admissions',
    description: 'Admissions-focused education portal built for parent inquiries and local search.',
    serviceSlugs: ['website-development', 'digital-marketing', 'meta-ads-management', 'google-ads-management'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-07.png',
    label: 'Strategy & Business Consulting Web Platform',
    category: 'Consulting & Growth',
    description: 'Clean executive consulting website built around strategic clarity and lead generation.',
    serviceSlugs: ['business-growth-consulting', 'digital-marketing', 'website-development'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-08.png',
    label: 'Casual Styles — Jewelry & Fashion E-Commerce Store',
    category: 'E-Commerce',
    description: 'Modern jewelry and fashion storefront with clean product presentation and mobile checkout.',
    serviceSlugs: ['website-development', 'meta-ads-management', 'social-media-marketing'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-09.png',
    label: 'Timeless Elegance — Luxury Jewelry E-Commerce Website',
    category: 'Luxury E-Commerce',
    description: 'High-contrast luxury jewelry storefront engineered for social campaigns and direct sales.',
    serviceSlugs: ['website-development', 'instagram-reels-video-editing', 'meta-ads-management', 'social-media-content-creation'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-project-10.png',
    label: 'Univet — Veterinary & Institutional Web Portal',
    category: 'Institutional Web',
    description: 'Structured veterinary and institutional portal for services, resources, and enquiries.',
    serviceSlugs: ['website-development', 'seo-local-seo', 'digital-marketing'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-cms-portal.png',
    label: 'Custom CMS, CRM & Business Operations Portal',
    category: 'Custom Software',
    description: 'Role-based internal dashboard for lead pipelines, billing, and content updates.',
    serviceSlugs: ['custom-software-development', 'mobile-app-development', 'business-growth-consulting'],
  },
  {
    src: '/velloremedia/work/velloremedia-showcase-school-management-erp.png',
    label: 'White-Label School & Institution Management ERP',
    category: 'Education ERP',
    description: 'Student records, fee tracking, attendance, and parent portal management software.',
    serviceSlugs: ['custom-software-development', 'mobile-app-development', 'business-growth-consulting'],
  },
];

export function getShowcaseProjectImages(cityName: string, serviceTitle: string, serviceSlug?: string) {
  const filtered = serviceSlug
    ? SHOWCASE_PROJECT_ASSETS.filter((item) => item.serviceSlugs.includes(serviceSlug))
    : SHOWCASE_PROJECT_ASSETS;
  const list = serviceSlug ? (filtered.length > 0 ? filtered.slice(0, 3) : SHOWCASE_PROJECT_ASSETS.slice(0, 3)) : filtered;

  return list.map((item) => ({
    ...item,
    alt: `${item.label} — ${serviceTitle} in ${cityName} by VelloreMedia`,
  }));
}

const LANDMARK_LABELS: Record<string, string> = {
  common: 'VelloreMedia Service Delivery · Top 10 Tamil Nadu Districts',
  chennai: 'Chennai · OMR, Anna Salai, T Nagar & Guindy Hub',
  kancheepuram: 'Kancheepuram · Sriperumbudur, Oragadam & Silk Hub',
  vellore: 'Vellore · Katpadi, Gandhi Nagar & Sathuvachari Hub',
  tiruvallur: 'Thiruvallur · Ambattur, Avadi & Poonamallee Belt',
  salem: 'Salem · Fairlands, Hasthampatti & Industrial Hub',
  coimbatore: 'Coimbatore · RS Puram, Peelamedu & TIDEL Corridor',
  viluppuram: 'Viluppuram · Tindivanam, Gingee & Highway Belt',
  tirunelveli: 'Tirunelveli · Palayamkottai, Vannarpettai & IT Belt',
  madurai: 'Madurai · Anna Nagar, KK Nagar & Tallakulam Hub',
  tiruchirappalli: 'Tiruchirappalli · Thillai Nagar, Cantonment & Srirangam',
};

const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function findNamedCityAsset(citySlug: string, slotBaseName: string): string | null {
  const folder = path.join(process.cwd(), 'public', 'images', 'cities', citySlug);
  for (const ext of SUPPORTED_EXTENSIONS) {
    const filePath = path.join(folder, `${slotBaseName}${ext}`);
    if (fs.existsSync(filePath)) {
      return `/images/cities/${citySlug}/${slotBaseName}${ext}`;
    }
  }
  return null;
}

function listExtraCityAssets(citySlug: string, excludePaths: Set<string>): string[] {
  const folder = path.join(process.cwd(), 'public', 'images', 'cities', citySlug);
  if (!fs.existsSync(folder)) {
    return [];
  }
  return fs
    .readdirSync(folder)
    .filter((f) => SUPPORTED_EXTENSIONS.has(path.extname(f).toLowerCase()))
    .map((f) => `/images/cities/${citySlug}/${f}`)
    .filter((p) => !excludePaths.has(p))
    .sort((a, b) => a.localeCompare(b));
}

function getHashOffset(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) % FALLBACK_POOL.length;
  }
  return hash;
}

/**
 * Resolves multiple city-contextual image fields from `public/images/cities/{citySlug}/`
 * (matching named slots `hero`, `landmark`, `office`, `gallery-1..3` as well as any custom
 * SEO-named images placed in the city folder) and generates dynamic service+city SEO alt tags.
 */
export function resolveCityImages(
  citySlug: string,
  cityName: string,
  serviceTitle = 'Web Development & Digital Solutions',
  serviceSlug?: string,
): ResolvedCityImages {
  const normalizedSlug = citySlug.toLowerCase();
  const offset = getHashOffset(normalizedSlug);

  const namedHero = findNamedCityAsset(normalizedSlug, 'hero');
  const namedLandmark = findNamedCityAsset(normalizedSlug, 'landmark');
  const namedOffice = findNamedCityAsset(normalizedSlug, 'office');
  const namedGallery = ['gallery-1', 'gallery-2', 'gallery-3']
    .map((slot) => findNamedCityAsset(normalizedSlug, slot))
    .filter((item): item is string => Boolean(item));

  const used = new Set<string>(
    [namedHero, namedLandmark, namedOffice, ...namedGallery].filter((x): x is string => Boolean(x)),
  );
  const extraFiles = listExtraCityAssets(normalizedSlug, used);

  const serviceDefaultImg = serviceSlug ? SERVICE_IMAGE_MAP[serviceSlug] : undefined;
  const hero = namedHero ?? extraFiles.shift() ?? serviceDefaultImg ?? FALLBACK_POOL[offset];
  const landmark =
    namedLandmark ??
    extraFiles.shift() ??
    (serviceSlug === 'website-development'
      ? '/velloremedia/services/ecommerce-website-presentation-velloremedia.gif'
      : serviceDefaultImg ?? FALLBACK_POOL[(offset + 1) % FALLBACK_POOL.length]);
  const office =
    namedOffice ?? extraFiles.shift() ?? '/velloremedia/services/mobile-web-engineering-tamil-nadu.jpg';

  const fallbackGallery = [
    '/velloremedia/services/discovery-local-strategy-tamil-nadu.jpg',
    '/velloremedia/services/mobile-web-engineering-tamil-nadu.jpg',
    '/velloremedia/services/search-lead-conversion-tamil-nadu.jpg',
  ];
  const mergedGallery = [...namedGallery, ...extraFiles, ...fallbackGallery].slice(0, 3);

  return {
    hero,
    landmark,
    office,
    gallery: mergedGallery,
    heroAlt: `${serviceTitle} in ${cityName} — VelloreMedia digital showcase`,
    landmarkAlt: `${cityName}, Tamil Nadu business hub served by VelloreMedia (${serviceTitle})`,
    officeAlt: `VelloreMedia team collaboration delivering ${serviceTitle} in ${cityName}`,
    galleryAlts: [
      `${serviceTitle} discovery and local SEO planning in ${cityName}`,
      `Mobile-first web and custom software delivery for ${cityName} businesses`,
      `Search visibility and lead conversion architecture in ${cityName}, Tamil Nadu`,
    ],
    landmarkLabel: LANDMARK_LABELS[normalizedSlug] ?? `${cityName} · Tamil Nadu Growth Hub`,
    hasCustomPhotos: Boolean(namedHero || namedLandmark || namedOffice || namedGallery.length > 0 || extraFiles.length > 0),
  };
}
