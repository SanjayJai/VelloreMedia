import { siteConfig } from '@/config/site';
import { CONNECTED_LOCALITY_PAGES } from '@/data/locations/connected-localities';
import { SERVICE_LOCATION_PAGES } from '@/data/locations/service-locations';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import type { MetadataRoute } from 'next';

const toAbsoluteUrl = (pathOrUrl: string) =>
  pathOrUrl.startsWith('http') ? pathOrUrl : `${siteConfig.domain}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;

const SHARE_OG_IMAGE = `${siteConfig.domain}/velloremedia/shared/velloremedia-share-og.jpg`;

const WORK_SHOWCASE_IMAGES = [
  '/velloremedia/work/velloremedia-showcase-project-01.png',
  '/velloremedia/work/velloremedia-showcase-project-02.png',
  '/velloremedia/work/velloremedia-showcase-project-03.png',
  '/velloremedia/work/velloremedia-showcase-project-04.png',
  '/velloremedia/work/velloremedia-showcase-project-05.png',
  '/velloremedia/work/velloremedia-showcase-project-06.png',
  '/velloremedia/work/velloremedia-showcase-project-07.png',
  '/velloremedia/work/velloremedia-showcase-project-08.png',
  '/velloremedia/work/velloremedia-showcase-project-09.png',
  '/velloremedia/work/velloremedia-showcase-project-10.png',
  '/velloremedia/work/velloremedia-showcase-cms-portal.png',
  '/velloremedia/work/velloremedia-showcase-school-management-erp.png',
].map(toAbsoluteUrl);

const CORE_ROUTES: Array<{ path: string; priority: number; images?: string[] }> = [
  {
    path: '/',
    priority: 1.0,
    images: [
      SHARE_OG_IMAGE,
      toAbsoluteUrl('/images/hero-agency.jpg'),
      ...SERVICE_CATALOG.map((service) => toAbsoluteUrl(service.image)),
    ],
  },
  {
    path: '/services',
    priority: 0.95,
    images: SERVICE_CATALOG.map((service) => toAbsoluteUrl(service.image)),
  },
  {
    path: '/about',
    priority: 0.9,
    images: [
      toAbsoluteUrl('/velloremedia/about/velloremedia-digital-agency-vellore-team.jpg'),
      toAbsoluteUrl('/velloremedia/about/velloremedia-tamil-nadu-web-development-studio.jpg'),
    ],
  },
  { path: '/work', priority: 0.9, images: WORK_SHOWCASE_IMAGES },
  { path: '/pricing', priority: 0.9, images: [SHARE_OG_IMAGE] },
  { path: '/partners', priority: 0.85, images: [SHARE_OG_IMAGE] },
  { path: '/blog', priority: 0.85, images: [SHARE_OG_IMAGE] },
  { path: '/contact-us', priority: 0.85, images: [SHARE_OG_IMAGE] },
  { path: '/why-choose-us', priority: 0.8 },
  { path: '/process', priority: 0.8 },
  { path: '/faq', priority: 0.8 },
  { path: '/privacy-policy', priority: 0.6 },
  { path: '/terms-conditions', priority: 0.6 },
  { path: '/refund-policy', priority: 0.6 },
  { path: '/legal', priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const serviceImageBySlug = new Map(SERVICE_CATALOG.map((s) => [s.slug, toAbsoluteUrl(s.image)]));

  const staticEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${siteConfig.domain}${route.path === '/' ? '/' : route.path}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: route.priority,
    ...(route.images?.length ? { images: route.images } : {}),
  }));

  const serviceDetailEntries: MetadataRoute.Sitemap = SERVICE_CATALOG.map((service) => ({
    url: `${siteConfig.domain}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.95,
    images: [toAbsoluteUrl(service.image), SHARE_OG_IMAGE],
  }));

  const serviceLocationEntries: MetadataRoute.Sitemap = SERVICE_LOCATION_PAGES.filter(
    (item) => item.indexable && item.stateSlug === 'tamil-nadu',
  ).map((item) => {
    const matchedImage = serviceImageBySlug.get(item.serviceSlug) ?? SHARE_OG_IMAGE;
    return {
      url: `${siteConfig.domain}/${item.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: item.city === 'Vellore' ? 0.95 : 0.9,
      images: [matchedImage],
    };
  });

  const connectedLocalityEntries: MetadataRoute.Sitemap = CONNECTED_LOCALITY_PAGES.filter(
    (item) => item.indexable,
  ).map((item) => {
    const matchedImage = serviceImageBySlug.get(item.serviceSlug) ?? SHARE_OG_IMAGE;
    return {
      url: `${siteConfig.domain}${item.fullPath}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: item.districtSlug === 'vellore' ? 0.85 : 0.8,
      images: [matchedImage],
    };
  });

  return [...staticEntries, ...serviceDetailEntries, ...serviceLocationEntries, ...connectedLocalityEntries];
}
