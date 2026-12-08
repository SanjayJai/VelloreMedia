import { siteConfig } from '@/config/site';
import { CONNECTED_LOCALITY_PAGES } from '@/data/locations/connected-localities';
import { SERVICE_LOCATION_PAGES } from '@/data/locations/service-locations';
import type { MetadataRoute } from 'next';

const CORE_ROUTES = [
  '/',
  '/about',
  '/services',
  '/work',
  '/partners',
  '/pricing',
  '/blog',
  '/contact-us',
  '/privacy-policy',
  '/terms-conditions',
  '/refund-policy',
  '/legal',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${siteConfig.domain}${route === '/' ? '/' : route}`,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : route === '/services' || route === '/about' || route === '/pricing' ? 0.9 : 0.75,
  }));

  const serviceLocationEntries: MetadataRoute.Sitemap = SERVICE_LOCATION_PAGES.filter(
    (item) => item.indexable && item.stateSlug === 'tamil-nadu',
  ).map((item) => ({
    url: `${siteConfig.domain}/${item.slug}`,
    changeFrequency: 'monthly',
    priority: item.city === 'Vellore' ? 0.95 : 0.85,
  }));

  const connectedLocalityEntries: MetadataRoute.Sitemap = CONNECTED_LOCALITY_PAGES.filter(
    (item) => item.indexable,
  ).map((item) => ({
    url: `${siteConfig.domain}${item.fullPath}`,
    changeFrequency: 'monthly',
    priority: item.districtSlug === 'vellore' ? 0.9 : 0.8,
  }));

  return [...staticEntries, ...serviceLocationEntries, ...connectedLocalityEntries];
}
