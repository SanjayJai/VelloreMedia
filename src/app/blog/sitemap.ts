import { siteConfig } from '@/config/site';
import getMarkDownData from '@/utils/getMarkDownData';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const blogs = getMarkDownData('src/data/blogs');
  return blogs.map((post) => ({
    url: `${siteConfig.domain}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  }));
}
