import { siteConfig } from '@/config/site';
import getMarkDownData from '@/utils/getMarkDownData';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const blogs = getMarkDownData('src/data/blogs');
  return blogs.map((post) => ({
    url: `${siteConfig.domain}/blog/${post.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));
}
