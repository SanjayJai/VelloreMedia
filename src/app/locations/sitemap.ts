import { siteConfig } from '@/config/site';
import { DISTINCT_TN_CITIES } from '@/data/locations/india-districts';
import { TAMIL_NADU_DISTRICTS } from '@/data/locations/tamil-nadu-districts';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.domain}/locations/india/tamil-nadu`,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
  ];

  for (const dist of TAMIL_NADU_DISTRICTS) {
    if (!dist.indexable) {
      continue;
    }
    entries.push({
      url: `${siteConfig.domain}/locations/india/tamil-nadu/${dist.slug}`,
      changeFrequency: 'monthly',
      priority: dist.slug === 'vellore' ? 0.95 : dist.tier === '1A' || dist.tier === '1B' ? 0.85 : 0.8,
    });
  }

  for (const city of DISTINCT_TN_CITIES) {
    if (!city.indexable) {
      continue;
    }
    entries.push({
      url: `${siteConfig.domain}/locations/india/tamil-nadu/${city.districtSlug}/${city.slug}`,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}
