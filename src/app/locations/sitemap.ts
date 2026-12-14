import { siteConfig } from '@/config/site';
import { DISTINCT_TN_CITIES } from '@/data/locations/india-districts';
import { TAMIL_NADU_DISTRICTS } from '@/data/locations/tamil-nadu-districts';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.domain}/locations/india/tamil-nadu`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
  ];

  for (const dist of TAMIL_NADU_DISTRICTS) {
    if (!dist.indexable) {
      continue;
    }
    entries.push({
      url: `${siteConfig.domain}/locations/india/tamil-nadu/${dist.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: dist.slug === 'vellore' ? 0.95 : dist.tier === '1A' || dist.tier === '1B' ? 0.9 : 0.85,
    });
  }

  for (const city of DISTINCT_TN_CITIES) {
    if (!city.indexable) {
      continue;
    }
    entries.push({
      url: `${siteConfig.domain}/locations/india/tamil-nadu/${city.districtSlug}/${city.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    });
  }

  return entries;
}
