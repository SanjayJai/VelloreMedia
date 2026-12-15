import { siteConfig } from '@/config/site';
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.legalName,
    short_name: siteConfig.brandName,
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#864ffe',
    icons: [
      {
        src: '/vm-icon-48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/vm-icon-96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/vm-icon-144.png',
        sizes: '144x144',
        type: 'image/png',
      },
      {
        src: '/vm-icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
