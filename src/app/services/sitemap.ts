import { siteConfig } from '@/config/site';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return SERVICE_CATALOG.map((service) => ({
    url: `${siteConfig.domain}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.95,
  }));
}
