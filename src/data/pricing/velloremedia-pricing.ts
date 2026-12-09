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
  includedItems: string[];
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
    priceNote?: string;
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

export interface RateCardCategory {
  id: string;
  title: string;
  note?: string;
  items: {
    service: string;
    price: string;
  }[];
}

/**
 * Three Weekly Growth Deals — main homepage & pricing promotional cards.
 */
export const CORE_PRICING_PLANS: ConfigurablePackage[] = [
  {
    id: 'starter',
    badge: 'Weekly Starter Offer',
    title: 'Small Business Starter',
    priceLabel: '₹5,999 · One-time',
    priceStatus: 'confirmed',
    weeklyBenefit: 'Limited starter scope · Introductory launch price (domain & hosting separate).',
    description: 'Clean 5-page responsive business website to get your Vellore or Tamil Nadu business online fast.',
    idealFor: 'Local shops, clinics, tutors & service businesses',
    includedItems: [
      '5-page responsive website',
      'WhatsApp & enquiry form',
      'Basic on-page SEO',
      'Sitemap & SSL configuration',
      'Google Business Profile readiness guidance',
      'Basic launch support',
    ],
    variant: 'standard',
    delay: 0.4,
    ctaText: 'Claim ₹5,999 Starter Deal',
    ctaHref:
      '/contact-us?offer=weekly-offer&package=Small+Business+Starter&service=website-development&coupon=VELLORE15',
  },
  {
    id: 'growth',
    badge: 'Most Popular Weekly Deal',
    title: 'Growth Web + Marketing',
    priceLabel: '₹9,999 · Website + 1-Mo Bundle',
    priceStatus: 'confirmed',
    weeklyBenefit: 'Introductory offer with limited pages & 1-month starter marketing deliverables (not unlimited).',
    description: 'Up to 5-page business website paired with 1 month of starter SEO, Reels edits & creative support.',
    idealFor: 'Growing SMEs & multi-service Tamil Nadu brands',
    includedItems: [
      'Up to 5-page business website',
      'Basic technical SEO',
      'Google Business Profile readiness',
      '4 Instagram Reels edits',
      '4 social media creatives',
      'Basic conversion tracking setup',
    ],
    variant: 'highlight',
    delay: 0.5,
    ctaText: 'Claim ₹9,999 Growth Deal',
    ctaHref:
      '/contact-us?offer=weekly-offer&package=Growth+Web+Marketing&service=digital-marketing&coupon=VELLORE15',
  },
  {
    id: 'custom',
    badge: 'Custom Engineering Deal',
    title: 'Software, App & Scale',
    priceLabel: 'From ₹25,000',
    priceStatus: 'confirmed',
    weeklyBenefit: 'Custom milestone-based quotation after requirement discovery.',
    description: 'Tailored CRM, billing/inventory portals, Android & iOS mobile apps, and custom web applications.',
    idealFor: 'Established companies, institutions & startups',
    includedItems: [
      'Requirement discovery',
      'Architecture planning',
      'Database & API design',
      'MVP development scope',
      'Milestone-1 blueprint',
    ],
    variant: 'standard',
    delay: 0.6,
    ctaText: 'Request Custom Quote',
    ctaHref:
      '/contact-us?offer=weekly-offer&package=Software+App+Custom&service=custom-software-development&coupon=VELLORE15',
  },
];

/**
 * Package-specific scope matrix — ensures Starter ₹5,999 buyers have clear expectations
 * without mixing CRM, ERP, apps, or ongoing retainers into entry website tiers.
 */
export const PRICING_COMPARISON_ROWS: FeatureComparisonRow[] = [
  {
    id: 'responsive-5-page',
    label: '5-page mobile-responsive website',
    availability: { starter: true, growth: true, custom: true },
  },
  {
    id: 'whatsapp-enquiry',
    label: 'WhatsApp & enquiry form integration',
    availability: { starter: true, growth: true, custom: true },
  },
  {
    id: 'basic-seo-sitemap',
    label: 'Basic on-page SEO, sitemap & SSL setup',
    availability: { starter: true, growth: true, custom: true },
  },
  {
    id: 'gbp-readiness',
    label: 'Google Business Profile readiness guidance',
    availability: { starter: true, growth: true, custom: true },
  },
  {
    id: 'reels-creatives-4',
    label: '4 Instagram Reels edits + 4 social creatives (1 month)',
    availability: { starter: false, growth: true, custom: false },
  },
  {
    id: 'conversion-tracking',
    label: 'Basic GTM / conversion tracking setup',
    availability: { starter: false, growth: true, custom: true },
  },
  {
    id: 'custom-software-api',
    label: 'Custom CRM, ERP, database & API architecture',
    availability: { starter: false, growth: false, custom: true },
  },
  {
    id: 'mobile-app-mvp',
    label: 'Android / iOS MVP & milestone engineering',
    availability: { starter: false, growth: false, custom: true },
  },
];

export const SERVICE_PACKAGE_CATEGORIES: PackageCategory[] = [
  {
    id: 'web-software-apps',
    title: 'Web, E-Commerce & Custom Engineering Display Tiers',
    subtitle:
      'Transparent launch pricing below typical Indian agency rates—claim a weekly offer or coupon code to lock in your quote.',
    packages: [
      {
        id: 'starter-website',
        name: 'Starter Business Website',
        startingPrice: '₹6,999',
        priceNote: 'Standard 5-page launch price (Weekly Deal: ₹5,999)',
        priceStatus: 'confirmed',
        weeklyOfferNote: 'Use coupon / Weekly Offer for ₹5,999 starter rate',
        summary: 'Clean, fast 5-page mobile-first site for first-time small businesses in Vellore & Tamil Nadu.',
        highlights: ['Responsive 5-page UI', 'WhatsApp & contact form', 'On-page SEO & sitemap', 'SSL & launch support'],
        serviceSlug: 'website-development',
      },
      {
        id: 'business-ecommerce-website',
        name: 'Business / E-Commerce Website',
        startingPrice: 'From ₹12,999',
        priceNote: 'Professional website from ₹12,999 · E-Commerce starts at ₹24,999',
        priceStatus: 'confirmed',
        weeklyOfferNote: 'Includes schema markup, CMS options & Core Web Vitals tuning',
        summary: 'Up to 10-page professional site (₹12,999), CMS site (₹17,999), or E-Commerce storefront (₹24,999+).',
        highlights: ['Up to 10 pages or CMS', 'Product catalog & checkout (E-Commerce)', 'Schema & canonical setup', 'Mobile speed tuning'],
        serviceSlug: 'website-development',
      },
      {
        id: 'custom-software-app',
        name: 'Custom Software / Mobile App',
        startingPrice: 'From ₹25,000',
        priceNote: 'CRM from ₹25,000 · Billing ₹30,000 · Android MVP ₹35,000',
        priceStatus: 'confirmed',
        weeklyOfferNote: 'Milestone-based quotation after requirement discovery',
        summary: 'Role-based CRMs, billing/inventory portals, custom ERPs, and Android/iOS mobile applications.',
        highlights: ['Milestone-1 MVP scoping', 'Role-based dashboards', 'API & database design', '50% / 40% / 10% milestone billing'],
        serviceSlug: 'custom-software-development',
      },
    ],
  },
  {
    id: 'marketing-seo-reels',
    title: 'SEO, Instagram Reels & Paid Ads Monthly Retainers',
    subtitle: 'Clear monthly deliverables—ad spend and on-site filming/voiceover travel are separate.',
    packages: [
      {
        id: 'local-seo-starter',
        name: 'Local SEO & Maps Visibility',
        startingPrice: '₹2,999 / month',
        priceNote: 'Basic SEO Setup ₹1,999 · GBP Setup ₹1,499 · Growth ₹4,999/mo',
        priceStatus: 'confirmed',
        weeklyOfferNote: 'Includes Search Console & Google Business Profile alignment',
        summary: 'Google Business Profile optimization, local keywords, and on-page SEO for Tamil Nadu businesses.',
        highlights: ['GBP optimization', 'Service + city keyword map', 'Monthly Search Console tracking'],
        serviceSlug: 'seo-services',
      },
      {
        id: 'social-reels-bundle',
        name: 'Social Media & Instagram Reels',
        startingPrice: '₹4,499 / month',
        priceNote: '4 Reels ₹2,499/mo · 8 Reels ₹4,499/mo · Starter Bundle ₹4,999/mo',
        priceStatus: 'confirmed',
        weeklyOfferNote: 'Editing packages exclude on-site filming, voiceovers & travel unless quoted',
        summary: 'Monthly social graphics + edited Instagram Reels with crisp pacing and Tamil/English captions.',
        highlights: ['8 Reels editing or Starter Bundle', 'Hook-driven pacing & captions', 'Branded feed creatives'],
        serviceSlug: 'instagram-video-editing',
      },
      {
        id: 'google-meta-ads',
        name: 'Google Ads & Meta Ads Management',
        startingPrice: '₹2,999 / month',
        priceNote: 'Setup from ₹1,499 · Single platform ₹2,999/mo · Both ₹4,999/mo',
        priceStatus: 'confirmed',
        weeklyOfferNote: 'Ad spend budget is paid directly to Google or Meta by client',
        summary: 'Intent-targeted Search, YouTube, Instagram, and WhatsApp lead campaigns with conversion tracking.',
        highlights: ['Direct ad account ownership', 'Geo-fenced TN targeting', 'GTM & lead conversion tracking'],
        serviceSlug: 'google-ads-management',
      },
    ],
  },
];

export const LAUNCH_RATE_CARD: RateCardCategory[] = [
  {
    id: 'rate-web',
    title: 'Website Development',
    items: [
      { service: 'Landing Page (Single Page)', price: '₹3,999' },
      { service: 'Starter Business Website (5 Pages)', price: '₹6,999 (Weekly Deal: ₹5,999)' },
      { service: 'Professional Website (Up to 10 Pages)', price: '₹12,999' },
      { service: 'Business Website with CMS', price: '₹17,999' },
      { service: 'E-Commerce Website', price: '₹24,999' },
      { service: 'Advanced E-Commerce', price: '₹34,999' },
      { service: 'Custom Web Application', price: 'Starting ₹35,000' },
    ],
  },
  {
    id: 'rate-software',
    title: 'Software & Mobile Applications',
    note: 'Custom software is always quoted after understanding requirements.',
    items: [
      { service: 'Basic Admin Dashboard', price: '₹15,000' },
      { service: 'Business CRM', price: '₹25,000' },
      { service: 'Billing / Inventory Software', price: '₹30,000' },
      { service: 'Custom ERP', price: '₹50,000+' },
      { service: 'Android App MVP', price: '₹35,000' },
      { service: 'Android + iOS App MVP', price: '₹60,000+' },
      { service: 'Custom API / Backend', price: '₹15,000+' },
    ],
  },
  {
    id: 'rate-seo',
    title: 'SEO & Google Business Profile',
    items: [
      { service: 'Google Business Profile Setup', price: '₹1,499 one-time' },
      { service: 'Basic SEO Setup', price: '₹1,999 one-time' },
      { service: 'Technical SEO Audit', price: '₹2,499 one-time' },
      { service: 'Local SEO Starter', price: '₹2,999 / month' },
      { service: 'Local SEO Growth', price: '₹4,999 / month' },
      { service: 'Advanced SEO', price: '₹7,999 / month' },
    ],
  },
  {
    id: 'rate-social',
    title: 'Social Media & Instagram Reels',
    note: 'Filming, voiceovers, travel, and original shoot production are quoted separately—not automatically included in editing packages.',
    items: [
      { service: '4 Reels Editing', price: '₹2,499 / month' },
      { service: '8 Reels Editing', price: '₹4,499 / month' },
      { service: '12 Reels Editing', price: '₹6,999 / month' },
      { service: '12 Social Media Designs', price: '₹2,499 / month' },
      { service: 'Social Media Starter Bundle', price: '₹4,999 / month' },
      { service: 'Social Media Growth Bundle', price: '₹7,999 / month' },
    ],
  },
  {
    id: 'rate-ads',
    title: 'Google Ads & Meta Ads Management',
    note: 'Advertising spend budget is separate and paid directly by the customer to Google or Meta.',
    items: [
      { service: 'Meta Ads Setup', price: '₹1,499 one-time' },
      { service: 'Google Ads Setup', price: '₹1,999 one-time' },
      { service: 'Google Ads Management', price: '₹2,999 / month' },
      { service: 'Meta Ads Management', price: '₹2,999 / month' },
      { service: 'Google + Meta Ads Combo', price: '₹4,999 / month' },
    ],
  },
];

export const PRICING_CONDITIONS: string[] = [
  'Domain and hosting charges are separate unless explicitly included in your written proposal.',
  'Third-party API, SMS, WhatsApp Business API, and payment gateway charges are separate.',
  'Ad spend is not included in Google Ads or Meta Ads management fees and is paid directly to Google/Meta.',
  'Additional pages, modules, or custom features beyond the selected tier are quoted separately.',
  'Monthly SEO and social media/Reels retainers are billed monthly in advance.',
  'Custom software and mobile apps require an approved scope document and milestone quotation.',
  'Applicable GST is stated and billed separately where applicable.',
  'Number of design revisions and post-launch support window are defined clearly in each proposal.',
];

export const PAYMENT_MILESTONES = [
  { step: '50% Advance', detail: 'Confirms project slot, kickoff, and discovery/design.' },
  { step: '40% Preview', detail: 'Payable after staging development preview approval.' },
  { step: '10% Handover', detail: 'Payable prior to final live deployment & domain handover.' },
];
