export type PlanTierId = 'starter' | 'growth' | 'custom';

export interface ConfigurablePackage {
  id: PlanTierId;
  badge: string;
  title: string;
  priceLabel: string;
  priceStatus: 'pending_approval' | 'confirmed';
  weeklyBenefit: string;
  description: string;
  idealFor: string;
  variant: 'standard' | 'highlight';
  delay: number;
  ctaText: string;
  ctaHref: string;
}

export interface PackageCategory {
  id: string;
  title: string;
  subtitle: string;
  packages: {
    id: string;
    name: string;
    startingPrice: string;
    priceStatus: 'pending_approval' | 'confirmed';
    weeklyOfferNote: string;
    summary: string;
    highlights: string[];
    serviceSlug: string;
  }[];
}

export interface FeatureComparisonRow {
  id: string;
  label: string;
  availability: Record<PlanTierId, boolean>;
}

/**
 * Configurable Weekly Offers & Affordable Starting Packages.
 * Unconfirmed Rupee amounts remain marked `[TBD — Pending Approval]` until finalized by the owner.
 */
export const CORE_PRICING_PLANS: ConfigurablePackage[] = [
  {
    id: 'starter',
    badge: 'Weekly Starter Offer',
    title: 'Small Business Starter',
    priceLabel: 'Low Starting Price · ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    weeklyBenefit: 'Includes complimentary Google Business Profile readiness & basic technical SEO setup on registration.',
    description: 'Genuine low-cost entry package for first-time small businesses across Vellore & Tamil Nadu.',
    idealFor: 'Local shops, clinics, tutors & service businesses',
    variant: 'standard',
    delay: 0.4,
    ctaText: 'Select & Claim Weekly Offer',
    ctaHref: '/contact-us?offer=weekly-offer&package=Small+Business+Starter&service=website-development',
  },
  {
    id: 'growth',
    badge: 'Most Popular Weekly Deal',
    title: 'Growth Web + Marketing',
    priceLabel: 'Affordable Bundle · ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    weeklyBenefit: 'Includes multi-page SEO architecture + starter Reels/ad tracking alignment when claimed this week.',
    description: 'Complete website or e-commerce store paired with Local SEO, Reels editing & lead campaigns.',
    idealFor: 'Growing SMEs & multi-service Tamil Nadu brands',
    variant: 'highlight',
    delay: 0.5,
    ctaText: 'Select & Claim Weekly Offer',
    ctaHref: '/contact-us?offer=weekly-offer&package=Growth+Web+Marketing&service=digital-marketing',
  },
  {
    id: 'custom',
    badge: 'Custom Engineering Deal',
    title: 'Software, App & Scale',
    priceLabel: 'Custom Milestone Quote',
    priceStatus: 'pending_approval',
    weeklyBenefit: 'Includes complimentary discovery architecture & Milestone-1 scope blueprint upon registration.',
    description: 'Bespoke CRM/ERP software, Android & iOS apps, and multi-district Tamil Nadu campaigns.',
    idealFor: 'Established companies, institutions & startups',
    variant: 'standard',
    delay: 0.6,
    ctaText: 'Select & Request Quote',
    ctaHref: '/contact-us?offer=weekly-offer&package=Software+App+Custom&service=custom-software-development',
  },
];

export const PRICING_COMPARISON_ROWS: FeatureComparisonRow[] = [
  {
    id: 'mobile-first',
    label: 'Mobile-first responsive design',
    availability: { starter: true, growth: true, custom: true },
  },
  {
    id: 'seo-foundation',
    label: 'On-page & technical SEO metadata',
    availability: { starter: true, growth: true, custom: true },
  },
  {
    id: 'whatsapp-enquiry',
    label: 'WhatsApp & enquiry form integration',
    availability: { starter: true, growth: true, custom: true },
  },
  {
    id: 'gbp-local-seo',
    label: 'Local SEO & Google Business alignment',
    availability: { starter: true, growth: true, custom: true },
  },
  {
    id: 'cms-blog',
    label: 'Blog / CMS & service landing pages',
    availability: { starter: false, growth: true, custom: true },
  },
  {
    id: 'reels-social',
    label: 'Instagram Reels & social creatives bundle',
    availability: { starter: false, growth: true, custom: true },
  },
  {
    id: 'ads-tracking',
    label: 'Google Ads & Meta Ads conversion tracking',
    availability: { starter: false, growth: true, custom: true },
  },
  {
    id: 'custom-software',
    label: 'Custom CRM, ERP, or mobile app backend',
    availability: { starter: false, growth: false, custom: true },
  },
  {
    id: 'dedicated-support',
    label: 'Ongoing milestone maintenance & support',
    availability: { starter: false, growth: true, custom: true },
  },
];

export const SERVICE_PACKAGE_CATEGORIES: PackageCategory[] = [
  {
    id: 'web-software-apps',
    title: 'Individual Web, Software & Mobile App Packages',
    subtitle: 'Pick a package below and register on our contact form to claim this week’s starter benefits.',
    packages: [
      {
        id: 'starter-website',
        name: 'Starter Business Website',
        startingPrice: '₹[TBD — Pending Approval]',
        priceStatus: 'pending_approval',
        weeklyOfferNote: 'Weekly Offer: Includes Google Business Profile & enquiry setup',
        summary: 'Clean, fast 5-page mobile-first site for first-time small businesses in Vellore & Tamil Nadu.',
        highlights: ['Responsive UI', 'WhatsApp & contact form', 'On-page SEO & sitemap', 'SSL & launch handover'],
        serviceSlug: 'website-development',
      },
      {
        id: 'business-ecommerce-website',
        name: 'Business / E-Commerce Website',
        startingPrice: '₹[TBD — Pending Approval]',
        priceStatus: 'pending_approval',
        weeklyOfferNote: 'Weekly Offer: Includes schema markup & Core Web Vitals tuning',
        summary: 'Multi-page CMS, product catalog, or Next.js SEO platform built for regional growth.',
        highlights: ['Custom UI sections', 'Blog or product catalog', 'Schema & canonical setup', 'Mobile speed tuning'],
        serviceSlug: 'website-development',
      },
      {
        id: 'custom-software-app',
        name: 'Custom Software / Mobile App',
        startingPrice: 'Custom Quote — [Pending Approval]',
        priceStatus: 'pending_approval',
        weeklyOfferNote: 'Weekly Offer: Complimentary architecture blueprint session',
        summary: 'Tailored internal CRM/billing portals or Android & iOS applications.',
        highlights: ['Milestone-1 MVP scoping', 'Role-based dashboards', 'API & database design', 'Store / cloud launch'],
        serviceSlug: 'custom-software-development',
      },
    ],
  },
  {
    id: 'marketing-seo-reels',
    title: 'Individual SEO, Reels & Paid Ads Weekly Packages',
    subtitle: 'Genuine affordable starting retainers—no lock-ins or fake ranking promises.',
    packages: [
      {
        id: 'local-seo-starter',
        name: 'Local SEO & Maps Visibility',
        startingPrice: '₹[TBD — Pending Approval] / mo',
        priceStatus: 'pending_approval',
        weeklyOfferNote: 'Weekly Offer: Includes Search Console & local citation audit',
        summary: 'Google Business Profile optimization, local keywords, and on-page SEO for Tamil Nadu businesses.',
        highlights: ['GBP optimization', 'Service + city keyword map', 'Monthly Search Console report'],
        serviceSlug: 'seo-services',
      },
      {
        id: 'social-reels-bundle',
        name: 'Social Media & Instagram Reels Bundle',
        startingPrice: '₹[TBD — Pending Approval] / mo',
        priceStatus: 'pending_approval',
        weeklyOfferNote: 'Weekly Offer: Includes 1 bonus hook variation on onboarding',
        summary: 'Monthly social graphics + edited Instagram Reels with Tamil & English captions.',
        highlights: ['Monthly calendar', 'Hook-driven Reels edits', 'Branded feed carousels'],
        serviceSlug: 'instagram-video-editing',
      },
      {
        id: 'google-meta-ads',
        name: 'Google Ads & Meta Ads Management',
        startingPrice: '₹[TBD — Pending Approval] / mo + Ad Spend',
        priceStatus: 'pending_approval',
        weeklyOfferNote: 'Weekly Offer: Includes negative keyword & pixel audit',
        summary: 'Intent-targeted Search, YouTube, Instagram, and WhatsApp lead campaigns.',
        highlights: ['Direct ad account ownership', 'Geo-fenced TN targeting', 'Conversion tracking'],
        serviceSlug: 'google-ads-management',
      },
    ],
  },
];
