import type { NextConfig } from 'next';

const INDEXABLE_HEADERS = [
  {
    key: 'X-Robots-Tag',
    value: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
];

const NOINDEX_HEADERS = [
  {
    key: 'X-Robots-Tag',
    value: 'noindex, follow',
  },
];

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      '@': './src',
      '@public': './public',
    },
  },
  images: {
    qualities: [25, 50, 75, 100],
  },
  async redirects() {
    return [
      {
        source: '/velloremedia/services/discovery-local-strategy-tamil-nadu.jpg-0',
        destination: '/velloremedia/services/discovery-local-strategy-tamil-nadu.jpg',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: INDEXABLE_HEADERS },
      { source: '/login', headers: NOINDEX_HEADERS },
      { source: '/signup', headers: NOINDEX_HEADERS },
      { source: '/case-study/:path*', headers: NOINDEX_HEADERS },
      { source: '/faq', headers: NOINDEX_HEADERS },
      { source: '/process', headers: NOINDEX_HEADERS },
      { source: '/why-choose-us', headers: NOINDEX_HEADERS },
    ];
  },
};

export default nextConfig;
