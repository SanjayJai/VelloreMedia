import { siteConfig } from '@/config/site';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return SERVICE_CATALOG.map((service) => ({
    url: `${siteConfig.domain}/services/${service.slug}`,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));
}
