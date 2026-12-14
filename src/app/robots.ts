import { siteConfig } from '@/config/site';
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/login',
          '/signup',
          '/download',
          '/affiliates',
          '/affiliate-policy',
          '/referral-program',
          '/whitepaper',
          '/changelog',
          '/brandkit',
          '/analytics',
          '/integration',
          '/security',
          '/documentation',
          '/glossary',
          '/press',
          '/tutorial',
          '/gdpr',
          '/features',
          '/use-case',
          '/customer',
          '/success-stories',
          '/testimonial',
          '/support',
          '/team',
          '/career',
          '/our-manifesto',
          '/vm-admin',
          '/contact-us?*',
          '/blog?*',
        ],
      },
    ],
    sitemap: [
      `${siteConfig.domain}/sitemap.xml`,
      `${siteConfig.domain}/services/sitemap.xml`,
      `${siteConfig.domain}/locations/sitemap.xml`,
      `${siteConfig.domain}/blog/sitemap.xml`,
    ],
    host: siteConfig.domain,
  };
}
