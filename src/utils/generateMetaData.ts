import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const DEFAULT_URL = `${siteConfig.domain}/`;
export const DEFAULT_TITLE = `${siteConfig.brandName} — ${siteConfig.tagline}`;
export const DEFAULT_DESCRIPTION = siteConfig.description;
export const DEFAULT_IMAGE_URL = siteConfig.defaultOgImage;
export const DEFAULT_KEYWORDS = [
  'VelloreMedia',
  'Vellore Media Digital Solutions',
  'Website Development Company in Tamil Nadu',
  'Custom Software Development',
  'Mobile App Development',
  'Digital Marketing Agency',
  'SEO Services Tamil Nadu',
  'Instagram Reels Video Editing',
  'Google Ads & Meta Ads Management',
];

export function buildCanonicalUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) {
    return DEFAULT_URL;
  }
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteConfig.domain}${normalized === '/' ? '/' : normalized}`;
}

const DEFAULT_ROBOTS: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

const defaultMetadata: Metadata = {
  metadataBase: new URL(DEFAULT_URL),
  applicationName: siteConfig.brandName,
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: siteConfig.brandName, url: siteConfig.domain }],
  creator: siteConfig.brandName,
  publisher: siteConfig.legalName,
  robots: DEFAULT_ROBOTS,
  icons: {
    icon: [
      { url: '/vm-icon-48.png?v=20261215', type: 'image/png', sizes: '48x48' },
      { url: '/vm-icon-96.png?v=20261215', type: 'image/png', sizes: '96x96' },
      { url: '/vm-icon-144.png?v=20261215', type: 'image/png', sizes: '144x144' },
      { url: '/vm-icon-192.png?v=20261215', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: [{ url: '/vm-icon-96.png?v=20261215', type: 'image/png' }],
    apple: [{ url: '/apple-icon.png?v=20261215', sizes: '180x180', type: 'image/png' }],
  },
  verification: {
    google: 'bS0h5aHsaJPfaI2EzCqXazkZjue5A5zzy91zouIe-4U',
  },
  alternates: {
    canonical: DEFAULT_URL,
  },
  openGraph: {
    type: 'website',
    siteName: siteConfig.brandName,
    locale: 'en_IN',
    url: DEFAULT_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: DEFAULT_IMAGE_URL, width: 1200, height: 630, alt: `${siteConfig.brandName} — ${siteConfig.tagline}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_IMAGE_URL],
  },
};

const generateMetadata = (
  title?: string,
  description?: string,
  canonicalPath?: string,
  imageUrl?: string,
  keywords?: string[] | string,
): Metadata => {
  const resolvedTitle = title ?? DEFAULT_TITLE;
  const resolvedDescription = description ?? DEFAULT_DESCRIPTION;
  const resolvedUrl = buildCanonicalUrl(canonicalPath);
  const resolvedImage = imageUrl ?? DEFAULT_IMAGE_URL;
  const resolvedKeywords = keywords ?? DEFAULT_KEYWORDS;

  return {
    ...defaultMetadata,
    title: resolvedTitle,
    description: resolvedDescription,
    keywords: resolvedKeywords,
    authors: [{ name: siteConfig.brandName, url: siteConfig.domain }],
    creator: siteConfig.brandName,
    publisher: siteConfig.legalName,
    robots: DEFAULT_ROBOTS,
    alternates: {
      canonical: resolvedUrl,
    },
    openGraph: {
      ...defaultMetadata.openGraph,
      title: resolvedTitle,
      description: resolvedDescription,
      url: resolvedUrl,
      images: [{ url: resolvedImage, width: 1200, height: 630, alt: resolvedTitle }],
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: resolvedTitle,
      description: resolvedDescription,
      images: [resolvedImage],
    },
  };
};

export { defaultMetadata, generateMetadata };
