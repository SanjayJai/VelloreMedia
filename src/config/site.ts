export interface SocialProfiles {
  instagram: string | null;
  linkedin: string | null;
  youtube: string | null;
  facebook: string | null;
  x: string | null;
}

export interface SiteContactConfig {
  addressLine1: string | null;
  addressPlaceholder: string;
  city: string;
  state: string;
  postalCode: string | null;
  postalCodePlaceholder: string;
  country: string;
  phone: string | null;
  phonePlaceholder: string;
  whatsapp: string | null;
  whatsappPlaceholder: string;
  email: string | null;
  emailPlaceholder: string;
  supportEmail: string | null;
  supportEmailPlaceholder: string;
  openingHours: string | null;
  openingHoursPlaceholder: string;
  priceRange: string | null;
}

/**
 * Single source of truth for VelloreMedia business identity, contact placeholders,
 * and schema-ready metadata. Replace `null` values with verified business details
 * when ready; `null` fields are safely omitted from JSON-LD structured data.
 */
export const siteConfig = {
  brandName: 'VelloreMedia',
  legalName: 'Vellore Media Digital Solutions',
  tagline: 'Design. Develop. Digitally Grow.',
  domain: 'https://velloremedia.in',
  projectsDomain: 'https://projects.velloremedia.in',
  toolsDomain: 'https://tools.velloremedia.in',
  defaultOgImage: '/velloremedia/shared/velloremedia-share-og.jpg',
  description:
    'VelloreMedia is a digital solutions, custom software, mobile app development, and performance marketing agency based in Vellore, serving businesses across Tamil Nadu and India.',
  primaryMarket: {
    city: 'Vellore',
    state: 'Tamil Nadu',
    country: 'India',
    serviceAreas: ['Vellore', 'Tamil Nadu', 'India'],
  },
  contact: {
    addressLine1: null,
    addressPlaceholder: '[Office Street Address — Vellore, Tamil Nadu (Configurable)]',
    city: 'Vellore',
    state: 'Tamil Nadu',
    postalCode: null,
    postalCodePlaceholder: '[PIN Code — Configurable]',
    country: 'IN',
    phone: null,
    phonePlaceholder: 'Phone callback within 30 mins after enquiry',
    whatsapp: null,
    whatsappPlaceholder: 'Use Email or Contact Form for quick callback',
    email: 'velloremedia.official@gmail.com',
    emailPlaceholder: 'velloremedia.official@gmail.com',
    supportEmail: 'velloremedia.official@gmail.com',
    supportEmailPlaceholder: 'velloremedia.official@gmail.com',
    openingHours: null,
    openingHoursPlaceholder: 'Mon–Sat · 9:30 AM – 7:00 PM IST',
    priceRange: '₹1,499 – ₹60,000+',
  } satisfies SiteContactConfig,
  social: {
    instagram: 'https://www.instagram.com/velloremedia.in/',
    linkedin: null,
    youtube: null,
    facebook: null,
    x: null,
  } satisfies SocialProfiles,
  legal: {
    registrationNumber: null as string | null,
    registrationPlaceholder: '[Business Registration / GSTIN — Configurable]',
    directorName: null as string | null,
    directorPlaceholder: '[Authorized Representative — Configurable]',
  },
  googleProfile: {
    reviewUrl: null as string | null,
    ratingValue: null as number | null,
    reviewCount: null as number | null,
    statusLabel: 'Google Search & Business Profile Aligned',
  },
} as const;

export function buildAggregateRatingSchema(): Record<string, unknown> | null {
  if (siteConfig.googleProfile.ratingValue === null || siteConfig.googleProfile.reviewCount === null) {
    return null;
  }

  return {
    '@type': 'AggregateRating',
    ratingValue: siteConfig.googleProfile.ratingValue,
    reviewCount: siteConfig.googleProfile.reviewCount,
    bestRating: 5,
    worstRating: 1,
  };
}

export function getWhatsappUrl(): string | null {
  const contact: SiteContactConfig = siteConfig.contact;
  if (!contact.whatsapp) {
    return null;
  }
  const digits = contact.whatsapp.replace(/[^0-9]/g, '');
  return digits ? `https://wa.me/${digits}` : null;
}

export function getConfiguredSocialUrls(): { label: string; href: string; key: keyof SocialProfiles }[] {
  const social: SocialProfiles = siteConfig.social;
  const entries: { label: string; key: keyof SocialProfiles }[] = [
    { label: 'Instagram', key: 'instagram' },
    { label: 'LinkedIn', key: 'linkedin' },
    { label: 'YouTube', key: 'youtube' },
    { label: 'Facebook', key: 'facebook' },
    { label: 'X', key: 'x' },
  ];

  return entries.reduce<{ label: string; href: string; key: keyof SocialProfiles }[]>((acc, item) => {
    const href = social[item.key];
    if (href) {
      acc.push({ label: item.label, href, key: item.key });
    }
    return acc;
  }, []);
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const sameAs = [
    ...getConfiguredSocialUrls().map((item) => item.href),
    siteConfig.projectsDomain,
    siteConfig.toolsDomain,
  ];

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brandName,
    legalName: siteConfig.legalName,
    url: siteConfig.domain,
    logo: `${siteConfig.domain}/images/shared/velloremedia-logo.png`,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    subOrganization: {
      '@type': 'EducationalOrganization',
      name: 'VelloreMedia Projects & Internships',
      url: siteConfig.projectsDomain,
    },
    areaServed: [
      { '@type': 'City', name: 'Vellore' },
      { '@type': 'State', name: 'Tamil Nadu' },
      { '@type': 'Country', name: 'India' },
    ],
  };

  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  if (siteConfig.contact.email || siteConfig.contact.phone) {
    const contactPoint: Record<string, unknown> = {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil'],
    };
    if (siteConfig.contact.email) {
      contactPoint.email = siteConfig.contact.email;
    }
    if (siteConfig.contact.phone) {
      contactPoint.telephone = siteConfig.contact.phone;
    }
    schema.contactPoint = contactPoint;
  }

  return schema;
}

export function buildLocalBusinessSchema(areaServedOverride?: string[]): Record<string, unknown> {
  const sameAs = getConfiguredSocialUrls().map((item) => item.href);

  const address: Record<string, unknown> = {
    '@type': 'PostalAddress',
    addressLocality: siteConfig.contact.city,
    addressRegion: siteConfig.contact.state,
    addressCountry: siteConfig.contact.country,
  };
  if (siteConfig.contact.addressLine1) {
    address.streetAddress = siteConfig.contact.addressLine1;
  }
  if (siteConfig.contact.postalCode) {
    address.postalCode = siteConfig.contact.postalCode;
  }

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.brandName,
    url: siteConfig.domain,
    image: `${siteConfig.domain}${siteConfig.defaultOgImage}`,
    description: siteConfig.description,
    address,
    areaServed: (areaServedOverride ?? ['Vellore', 'Tamil Nadu', 'India']).map((place) => ({
      '@type': 'Place',
      name: place,
    })),
  };

  if (siteConfig.contact.phone) {
    schema.telephone = siteConfig.contact.phone;
  }
  if (siteConfig.contact.email) {
    schema.email = siteConfig.contact.email;
  }
  if (siteConfig.contact.openingHours) {
    schema.openingHours = siteConfig.contact.openingHours;
  }
  if (siteConfig.contact.priceRange) {
    schema.priceRange = siteConfig.contact.priceRange;
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}
