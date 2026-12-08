import RevealAnimation from '@/components/animation/RevealAnimation';
import WebsitePreviewGrid from '@/components/shared/WebsitePreviewGrid';
import TrustedPartnersSection from '@/components/shared/TrustedPartnersSection';
import Breadcrumb, { type BreadcrumbItem } from '@/components/shared/seo/Breadcrumb';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import LinkButton from '@/components/ui/button/LinkButton';
import { siteConfig } from '@/config/site';
import { CORE_PRICING_PLANS } from '@/data/pricing/velloremedia-pricing';
import type { ServiceCatalogItem } from '@/data/services/service-catalog';
import {
  getSubServicesForService,
  getZonesForCity,
  type SubServiceItem,
} from '@/data/services/service-structure-data';
import { getShowcaseProjectImages, type ResolvedCityImages } from '@/lib/city-images';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

export interface CrossLinkItem {
  label: string;
  href: string;
}

export interface ConnectedLocalityLink {
  localityName: string;
  zoneName: string;
  href: string;
}

export interface DistrictHubLink {
  districtName: string;
  summary: string;
  href: string;
}

export interface ServicePageTemplateProps {
  mode?: 'common' | 'district' | 'locality';
  breadcrumbs: BreadcrumbItem[];
  badgeText: string;
  headingPrefix: string;
  headingHighlight: string;
  intro: string;
  cityName: string;
  citySlug: string;
  cityImages: ResolvedCityImages;
  serviceInfo: ServiceCatalogItem;
  localAreasServed: string[];
  industriesServed: string[];
  secondaryKeywords?: string[];
  districtHubLinks?: DistrictHubLink[];
  connectedLocalityLinks?: ConnectedLocalityLink[];
  localContextHeading: string;
  localContextBody?: string;
  markdownContentNode?: ReactNode;
  sameCityLinks: CrossLinkItem[];
  sameCityLinksHeading: string;
  otherCityLinks: CrossLinkItem[];
  otherCityLinksHeading: string;
  faqs: { question: string; answer: string }[];
  allCitiesHubHref?: string;
  allCitiesHubLabel?: string;
}

const renderSubServiceIcon = (iconKey: SubServiceItem['iconKey']) => {
  switch (iconKey) {
    case 'cart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="18" cy="20" r="1.5" />
          <path d="M2 3h3l2.5 12h11l2-8H6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
          <path d="M12 3L3 8l9 5 9-5-9-5z" strokeLinejoin="round" />
          <path d="M3 13l9 5 9-5M3 17l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'smartphone':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
          <rect x="7" y="2" width="10" height="20" rx="2.5" />
          <path d="M11 18h2" strokeLinecap="round" />
        </svg>
      );
    case 'code':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
          <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'refresh':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
          <path d="M21 12a9 9 0 11-2.64-6.36" strokeLinecap="round" />
          <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18" />
        </svg>
      );
  }
};

const processSteps = [
  { num: '1. Discuss', desc: 'Clarify your goals, local buyers, and key conversion path.' },
  { num: '2. Plan & Design', desc: 'Map pages, wireframes, UX flows, and local SEO keywords.' },
  { num: '3. Develop', desc: 'Build clean, mobile-first code, CRM workflows, or campaign assets.' },
  { num: '4. Test & Review', desc: 'Audit speed, schema markup, tracking tags, and mobile UX.' },
  { num: '5. Launch & Support', desc: 'Go live cleanly with Search Console checks and ongoing care.' },
];

const quickJumpLinks = [
  { label: 'At-a-Glance', href: '#scope-glance' },
  { label: 'Services', href: '#sub-services' },
  { label: 'Areas & Cities', href: '#area-coverage' },
  { label: 'City Gallery', href: '#city-gallery' },
  { label: 'Live Previews', href: '#solution-blueprints' },
  { label: 'Process', href: '#execution-process' },
  { label: 'Weekly Deals', href: '#weekly-deals' },
  { label: 'FAQs', href: '#faqs' },
];

const ServicePageTemplate = ({
  mode = 'district',
  breadcrumbs,
  badgeText,
  headingPrefix,
  headingHighlight,
  intro,
  cityName,
  citySlug,
  cityImages,
  serviceInfo,
  localAreasServed,
  industriesServed,
  districtHubLinks = [],
  connectedLocalityLinks = [],
  localContextHeading,
  localContextBody,
  markdownContentNode,
  sameCityLinks,
  sameCityLinksHeading,
  otherCityLinks,
  otherCityLinksHeading,
  faqs,
  allCitiesHubHref = '/locations/india/tamil-nadu',
  allCitiesHubLabel = 'Top 10 Tamil Nadu Districts',
}: ServicePageTemplateProps) => {
  const isCommonMode = mode === 'common';
  const subServices = getSubServicesForService(serviceInfo.slug, cityName);
  const localityZones = getZonesForCity(citySlug, cityName, localAreasServed);
  const { ratingValue, reviewCount, statusLabel } = siteConfig.googleProfile;
  const hasVerifiedRating = ratingValue !== null && reviewCount !== null;

  const connectedHrefLookup = new Map(
    connectedLocalityLinks.map((item) => [item.localityName.toLowerCase(), item.href]),
  );

  return (
    <div className="bg-background-3 dark:bg-background-7">
      {/* 1. Split Hero Section */}
      <section className="pt-32 pb-10 sm:pt-36 md:pt-40 xl:pt-[165px]">
        <div className="main-container space-y-8">
          <Breadcrumb items={breadcrumbs} />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <RevealAnimation delay={0.05}>
                <span className="badge badge-primary-light">{badgeText}</span>
              </RevealAnimation>
              <RevealAnimation delay={0.1}>
                <h1 className="max-w-[740px]">
                  {headingPrefix}{' '}
                  <span className="text-primary-500">{headingHighlight}</span>
                </h1>
              </RevealAnimation>
              <RevealAnimation delay={0.15}>
                <p className="max-w-[60ch] leading-relaxed">{intro}</p>
              </RevealAnimation>

              {/* Hero CTAs */}
              <RevealAnimation delay={0.2}>
                <div className="flex flex-wrap gap-3 pt-1">
                  <LinkButton
                    href={`/contact-us?offer=weekly-offer&service=${serviceInfo.slug}${isCommonMode ? '' : `&location=${encodeURIComponent(cityName)}`}`}
                    className="btn btn-primary btn-lg hover:btn-secondary dark:hover:btn-accent">
                    {isCommonMode
                      ? `Request ${serviceInfo.shortTitle} Quote →`
                      : `Claim Weekly Deal in ${cityName} →`}
                  </LinkButton>
                  <LinkButton
                    href="/work"
                    className="btn btn-white btn-lg dark:btn-transparent hover:btn-secondary">
                    View Our Work
                  </LinkButton>
                </div>
              </RevealAnimation>

              {/* 4 Key Capability Pills */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-secondary/75 dark:text-accent/75">
                <span className="flex items-center gap-1.5">
                  <span className="text-primary-500">◆</span> Clear Scope Upfront
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-primary-500">◆</span> Technical SEO Ready
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-primary-500">◆</span> Mobile Responsive
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-primary-500">◆</span> Tamil &amp; English Support
                </span>
              </div>

              {/* Compact 5-Star Google Search & Business Alignment Line */}
              <div className="dark:bg-background-8 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-black/5 bg-white px-4 py-2 shadow-2xs dark:border-white/10">
                <span className="flex items-center gap-0.5 text-amber-400" aria-label="Google 5-star search standards">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </span>
                <span className="text-tagline-3 text-secondary dark:text-accent font-medium">
                  {hasVerifiedRating
                    ? `${ratingValue} · ${reviewCount} verified Google reviews`
                    : `${statusLabel} · ${cityName}`}
                </span>
              </div>
            </div>

            {/* Right: Multi-Field City Hero Photograph Card */}
            <div className="lg:col-span-6">
              <RevealAnimation delay={0.2}>
                <div className="dark:bg-background-8 relative overflow-hidden rounded-[28px] rounded-tl-[56px] rounded-br-[56px] border border-black/5 bg-white p-2.5 shadow-md dark:border-white/10">
                  <figure className="relative overflow-hidden rounded-[22px] rounded-tl-[48px] rounded-br-[48px]">
                    <Image
                      src={cityImages.hero}
                      alt={cityImages.heroAlt}
                      width={1200}
                      height={760}
                      priority
                      className="h-[280px] w-full object-cover sm:h-[360px]"
                    />
                  </figure>
                  <div className="dark:bg-background-9/95 absolute right-6 bottom-6 left-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/5 bg-white/95 px-4 py-3 backdrop-blur-md sm:left-auto dark:border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="bg-primary-500/15 text-primary-500 inline-flex size-8 items-center justify-center rounded-full text-sm">
                        ⌖
                      </span>
                      <div>
                        <p className="text-tagline-3 text-secondary dark:text-accent font-semibold">
                          {isCommonMode
                            ? `${serviceInfo.title} · All Top TN Cities`
                            : `Serving businesses across ${cityName}`}
                        </p>
                        <p className="text-[11px] text-secondary/65 dark:text-accent/65">
                          {cityImages.landmarkLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealAnimation>
            </div>
          </div>

          {/* Sticky Quick-Jump Navigation for Immediate Readability */}
          <nav
            aria-label="Quick section navigation"
            className="dark:bg-background-8/95 sticky top-22 z-20 flex items-center gap-2 overflow-x-auto rounded-full border border-black/8 bg-white/95 px-4 py-2.5 shadow-xs backdrop-blur-md dark:border-white/10">
            <span className="text-tagline-3 text-secondary/60 dark:text-accent/60 shrink-0 pr-1 font-semibold">
              Jump to:
            </span>
            {quickJumpLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="bg-background-3 dark:bg-background-9 hover:bg-primary-500 text-tagline-3 text-secondary dark:text-accent shrink-0 rounded-full px-3.5 py-1.5 font-medium transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          {/* 2. At-a-Glance Scannable Summary + Sector Credibility */}
          <div id="scope-glance" className="scroll-mt-32 space-y-4">
            <div className="dark:bg-background-8 grid grid-cols-1 divide-y divide-black/5 rounded-[20px] border border-black/5 bg-white shadow-2xs md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-white/10 dark:border-white/10">
              <div className="space-y-1.5 p-6">
                <p className="text-tagline-3 text-primary-500 font-semibold uppercase">01 · What We Deliver</p>
                <p className="text-tagline-1 text-secondary dark:text-accent font-semibold">
                  {serviceInfo.shortTitle} Built to Convert
                </p>
                <p className="text-tagline-3 text-secondary/75 dark:text-accent/75 leading-relaxed">
                  {serviceInfo.deliverables.slice(0, 2).join(' · ')}.
                </p>
              </div>
              <div className="space-y-1.5 p-6">
                <p className="text-tagline-3 text-primary-500 font-semibold uppercase">02 · Best Suited For</p>
                <p className="text-tagline-1 text-secondary dark:text-accent font-semibold">
                  Growing {cityName} Teams
                </p>
                <p className="text-tagline-3 text-secondary/75 dark:text-accent/75 leading-relaxed">
                  {serviceInfo.idealFor.slice(0, 2).join(' · ')}.
                </p>
              </div>
              <div className="space-y-1.5 p-6">
                <p className="text-tagline-3 text-primary-500 font-semibold uppercase">03 · Starter Entry</p>
                <p className="text-tagline-1 text-secondary dark:text-accent font-semibold">
                  Weekly Growth Deals Ready
                </p>
                <p className="text-tagline-3 text-secondary/75 dark:text-accent/75 leading-relaxed">
                  Low-price starter options or milestone custom quotes confirmed upfront with zero lock-in.
                </p>
              </div>
            </div>

            <div className="dark:bg-background-8 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-black/5 bg-white px-6 py-4 shadow-2xs dark:border-white/10">
              <div className="text-tagline-2 text-secondary dark:text-accent font-medium">
                Key sectors supported in <span className="text-primary-500">{cityName}</span>:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {industriesServed.map((ind) => (
                  <span key={ind} className="badge badge-gray-light">
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sub-Services 6-Card Pastel Grid */}
      <section id="sub-services" className="scroll-mt-32 py-12 md:py-16">
        <div className="main-container space-y-10">
          <div className="space-y-2 text-center">
            <p className="text-tagline-3 text-primary-500 font-semibold tracking-wider uppercase">
              — WHAT IS INCLUDED —
            </p>
            <h2 className="text-heading-3">
              {serviceInfo.title} Services in {cityName}
            </h2>
            <p className="mx-auto max-w-[65ch] leading-relaxed">
              Clear, modular solutions tailored for first-time small businesses, startups, and established organizations in {cityName}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {subServices.map((sub) => (
              <Link
                key={sub.title}
                href={`/contact-us?offer=weekly-offer&service=${serviceInfo.slug}&package=${encodeURIComponent(sub.title)}&location=${encodeURIComponent(cityName)}`}
                className={`${sub.cardBgClass} flex flex-col justify-between space-y-5 rounded-[20px] border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-white/10`}>
                <div className="space-y-3">
                  <span className={`${sub.iconBgClass} inline-flex size-10 items-center justify-center rounded-xl`}>
                    {renderSubServiceIcon(sub.iconKey)}
                  </span>
                  <h3 className="text-tagline-1 text-secondary dark:text-accent font-semibold">
                    {sub.title}
                  </h3>
                  <p className="text-tagline-3 text-secondary/75 dark:text-accent/75 leading-relaxed">
                    {sub.description}
                  </p>
                </div>
                <span className="inline-flex size-7 items-center justify-center self-end rounded-full border border-black/10 bg-white text-xs text-secondary dark:border-white/15 dark:bg-black/30 dark:text-white">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Cities / Districts / Connected Locality Hubs Covered */}
      <section id="area-coverage" className="scroll-mt-32 py-10 md:py-14">
        <div className="main-container space-y-8">
          <div className="dark:bg-background-8 space-y-6 rounded-[24px] border border-black/5 bg-white p-6 sm:p-8 dark:border-white/10">
            {isCommonMode && districtHubLinks.length > 0 ? (
              <>
                <div className="space-y-2">
                  <span className="badge badge-cyan">Tamil Nadu Coverage</span>
                  <h2 className="text-heading-4">
                    Cities &amp; Districts Where We Provide {serviceInfo.title}
                  </h2>
                  <p className="text-tagline-2 max-w-[75ch] leading-relaxed">
                    Select your Tamil Nadu district below to view locally tailored deliverables, service-area corridors, connected towns, and dedicated enquiry options for {serviceInfo.title}.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {districtHubLinks.map((dist) => (
                    <Link
                      key={dist.href}
                      href={dist.href}
                      className="bg-background-3 dark:bg-background-9 hover:border-primary-500 flex items-center justify-between gap-3 rounded-2xl border border-black/5 p-4 transition-colors dark:border-white/10">
                      <div className="min-w-0">
                        <p className="text-tagline-1 text-secondary dark:text-accent truncate font-semibold">
                          {serviceInfo.shortTitle} in {dist.districtName}
                        </p>
                        <p className="text-tagline-3 text-secondary/65 dark:text-accent/65 truncate">
                          {dist.summary}
                        </p>
                      </div>
                      <span className="text-primary-500 shrink-0 font-semibold">↗</span>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <span className="badge badge-cyan">Connected Locality Hubs</span>
                  <h2 className="text-heading-4">
                    Individual Towns &amp; Localities Connected to {cityName}
                  </h2>
                  <p className="text-tagline-2 max-w-[75ch] leading-relaxed">
                    Open a dedicated locality page or select your commercial belt in {cityName}. Each locality page includes neighborhood-specific business context while avoiding thin duplicate copy.
                  </p>
                </div>

                {connectedLocalityLinks.length > 0 && (
                  <div className="bg-primary-500/5 border-primary-500/15 space-y-4 rounded-2xl border p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-tagline-2 text-secondary dark:text-accent font-semibold">
                        Dedicated {serviceInfo.shortTitle} Locality Pages in {cityName} ({connectedLocalityLinks.length})
                      </p>
                      <span className="badge badge-primary-light">Indexed SEO Pages</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {connectedLocalityLinks.map((locLink) => (
                        <Link
                          key={locLink.href}
                          href={locLink.href}
                          className="dark:bg-background-8 hover:border-primary-500 flex items-center justify-between gap-2 rounded-xl border border-black/8 bg-white px-4 py-3 transition-colors dark:border-white/10">
                          <div className="min-w-0">
                            <p className="text-tagline-2 text-secondary dark:text-accent truncate font-semibold">
                              {serviceInfo.shortTitle} in {locLink.localityName}
                            </p>
                            <p className="text-[11px] text-secondary/60 dark:text-accent/60 truncate">
                              {locLink.zoneName}
                            </p>
                          </div>
                          <span className="text-primary-500 shrink-0 font-semibold">↗</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Anchor Jump Pills */}
                <div className="flex flex-wrap gap-2">
                  {localityZones.map((zone) => (
                    <a
                      key={zone.id}
                      href={`#${zone.id}`}
                      className="bg-background-3 dark:bg-background-9 hover:border-primary-500 text-tagline-3 text-secondary dark:text-accent rounded-full border border-transparent px-4 py-1.5 font-medium transition-colors">
                      {zone.zoneTitle}
                    </a>
                  ))}
                </div>

                {/* Zone Blocks */}
                <div className="space-y-6 pt-1">
                  {localityZones.map((zone) => (
                    <div
                      key={zone.id}
                      id={zone.id}
                      className="bg-background-3 dark:bg-background-9 space-y-4 rounded-2xl p-5 sm:p-6">
                      <div className="space-y-1">
                        <span className="text-primary-500 text-[11px] font-semibold tracking-wider uppercase">
                          {serviceInfo.shortTitle}
                        </span>
                        <h3 className="text-heading-6">{zone.zoneTitle}</h3>
                        <p className="text-tagline-3 max-w-[65ch] text-secondary/75 dark:text-accent/75">
                          {zone.description}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {zone.localities.map((loc) => {
                          const connectedHref = connectedHrefLookup.get(loc.toLowerCase());
                          const targetHref =
                            connectedHref ??
                            `/contact-us?offer=weekly-offer&service=${serviceInfo.slug}&location=${encodeURIComponent(`${loc}, ${cityName}`)}`;

                          return (
                            <Link
                              key={loc}
                              href={targetHref}
                              className="dark:bg-background-8 hover:border-primary-500 text-tagline-3 text-secondary dark:text-accent flex items-center justify-between gap-2 rounded-xl border border-black/5 bg-white px-4 py-2.5 font-medium transition-colors dark:border-white/10">
                              <span className="truncate">
                                {serviceInfo.title} in {loc}
                              </span>
                              <span className="text-primary-500 shrink-0">↗</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 5. Multi-Image City Showcase & Why Choose VelloreMedia */}
      <section id="city-gallery" className="scroll-mt-32 py-10 md:py-14">
        <div className="main-container space-y-8">
          <div className="dark:bg-background-8 grid grid-cols-1 items-center gap-8 rounded-[24px] border border-black/5 bg-white p-6 sm:p-8 lg:grid-cols-12 dark:border-white/10">
            {/* Soft City / Landmark Image */}
            <div className="lg:col-span-4">
              <div className="bg-background-3 dark:bg-background-9 relative overflow-hidden rounded-[20px] border border-black/5 dark:border-white/10">
                <Image
                  src={cityImages.landmark}
                  alt={cityImages.landmarkAlt}
                  width={900}
                  height={650}
                  unoptimized={cityImages.landmark.endsWith('.gif')}
                  className="aspect-[4/3] w-full object-contain p-2"
                />
                <div className="absolute bottom-3 left-3 rounded-xl bg-black/75 px-3.5 py-2 text-white backdrop-blur-sm">
                  <p className="text-tagline-3 font-semibold">{cityName}</p>
                  <p className="text-[11px] text-white/80">Tamil Nadu, India</p>
                </div>
              </div>
            </div>

            {/* Middle Value Points */}
            <div className="space-y-4 lg:col-span-5">
              <span className="text-tagline-3 text-primary-500 font-semibold tracking-wider uppercase">
                — WHY CHOOSE VELLOREMEDIA? —
              </span>
              <h2 className="text-heading-4">
                A Digital Partner Built for {cityName} Businesses
              </h2>
              <p className="text-tagline-2 max-w-[60ch] leading-relaxed">
                Clean design, reliable code, and local SEO execution organized so {cityName} buyers understand your offer in seconds.
              </p>
              <ul className="space-y-2.5 pt-1">
                {[
                  `Dedicated Tamil Nadu team supporting ${cityName} directly`,
                  'Scannable mobile-first UX and Core Web Vitals optimization',
                  'Clear milestone plan, timeline, and single project coordinator',
                  'Secure source code with full repository & domain handover',
                  'Genuine low-price Weekly Growth Deals for small businesses',
                  'Dependable support, Search Console & analytics guidance',
                ].map((pt) => (
                  <li key={pt} className="text-tagline-2 text-secondary/85 dark:text-accent/85 flex items-center gap-2.5">
                    <span className="bg-primary-500 inline-flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">
                      ✓
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Honest #864ffe Highlight Card */}
            <div className="lg:col-span-3">
              <div className="from-primary-500 to-primary-700 space-y-5 rounded-[20px] bg-gradient-to-br p-6 text-white shadow-md">
                <div className="border-b border-white/20 pb-3.5">
                  <p className="text-heading-4 font-semibold text-white">11+</p>
                  <p className="text-tagline-3 text-white/80">Core Digital Services</p>
                </div>
                <div className="border-b border-white/20 pb-3.5">
                  <p className="text-heading-4 font-semibold text-white">Top 10</p>
                  <p className="text-tagline-3 text-white/80">Tamil Nadu Districts Focus</p>
                </div>
                <div className="border-b border-white/20 pb-3.5">
                  <p className="text-heading-5 font-semibold text-white">Weekly Deals</p>
                  <p className="text-tagline-3 text-white/80">Small-Business Starter Tiers</p>
                </div>
                <div>
                  <p className="text-heading-5 font-semibold text-white">SEO-First</p>
                  <p className="text-tagline-3 text-white/80">Schema &amp; Locality Pages</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Card Multi-Image City Visual Showcase Gallery */}
          <div className="dark:bg-background-8 space-y-5 rounded-[24px] border border-black/5 bg-white p-6 sm:p-8 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="badge badge-primary-light">{cityName} Visual Gallery</span>
                <h3 className="text-heading-5 mt-2">
                  Digital Delivery &amp; Collaboration Across {cityName}
                </h3>
              </div>
              <p className="text-tagline-3 text-secondary/65 dark:text-accent/65 max-w-[440px]">
                Showcasing responsive design, local team discovery, and growth infrastructure tailored to {cityName}.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  src: cityImages.gallery[0],
                  alt: cityImages.galleryAlts[0] ?? `${cityName} Discovery & Local Strategy`,
                  caption: `${cityName} Discovery & Local Strategy`,
                },
                {
                  src: cityImages.office,
                  alt: cityImages.officeAlt,
                  caption: `Mobile & Web Engineering for ${cityName}`,
                },
                {
                  src: cityImages.gallery[2] ?? cityImages.gallery[1],
                  alt:
                    cityImages.galleryAlts[2] ??
                    cityImages.galleryAlts[1] ??
                    `${cityName} Search & Lead Conversion Setup`,
                  caption: `${cityName} Search & Lead Conversion Setup`,
                },
              ].map((photo, idx) => (
                <figure
                  key={`${photo.src}-${idx}`}
                  className="bg-background-3 dark:bg-background-9 overflow-hidden rounded-2xl border border-black/5 dark:border-white/10">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={520}
                    className="h-[200px] w-full object-cover"
                  />
                  <figcaption className="text-tagline-3 text-secondary dark:text-accent px-4 py-3 font-medium">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Recent Website & Solution Blueprints (Realistic Browser Cards) */}
      <section id="solution-blueprints" className="scroll-mt-32 py-10 md:py-14">
        <div className="main-container space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span className="text-tagline-3 text-primary-500 font-semibold tracking-wider uppercase">
                — SOLUTION BLUEPRINTS —
              </span>
              <h2 className="text-heading-3">Realistic Website &amp; Application Previews</h2>
              <p className="max-w-[65ch]">
                Clean, fast layouts built for Tamil Nadu clinics, retail showrooms, academies, and growing SMEs.
              </p>
            </div>
            <LinkButton href="/work" className="btn btn-white dark:btn-transparent btn-md shrink-0">
              Explore All Blueprints →
            </LinkButton>
          </div>
          <WebsitePreviewGrid compact />

          {/* Showcase Project Visual Gallery (after 5 Solution Blueprints) */}
          <div className="space-y-4 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-heading-5">
                {serviceInfo.shortTitle} Project Showcase in {cityName}
              </h3>
              <span className="text-tagline-3 text-secondary/65 dark:text-accent/65">
                Live UI, portal &amp; brand builds delivered by VelloreMedia
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {getShowcaseProjectImages(cityName, serviceInfo.title, serviceInfo.slug).map((shot) => (
                <figure
                  key={shot.src}
                  className="dark:bg-background-8 group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10">
                  <div className="bg-background-3 dark:bg-background-9 overflow-hidden">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={720}
                      height={480}
                      className="h-[190px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="space-y-1.5 p-4">
                    <span className="text-primary-500 text-[10px] font-semibold tracking-wider uppercase">
                      {shot.category}
                    </span>
                    <p className="text-tagline-2 text-secondary dark:text-accent font-semibold">
                      {shot.label}
                    </p>
                    <p className="text-tagline-3 text-secondary/70 dark:text-accent/70 line-clamp-2">
                      {shot.description}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. 5-Step Simple & Transparent Process */}
      <section id="execution-process" className="scroll-mt-32 py-10 md:py-14">
        <div className="main-container">
          <div className="dark:bg-background-8 space-y-10 rounded-[24px] border border-black/5 bg-white p-6 sm:p-10 dark:border-white/10">
            <div className="space-y-2 text-center">
              <span className="text-tagline-3 text-primary-500 font-semibold tracking-wider uppercase">
                — OUR PROCESS —
              </span>
              <h2 className="text-heading-3">A Simple &amp; Transparent Execution Process</h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((step) => (
                <div key={step.num} className="space-y-3 text-center">
                  <div className="bg-primary-500/10 text-primary-500 mx-auto inline-flex size-12 items-center justify-center rounded-full text-sm font-bold">
                    {step.num.split('.')[0]}
                  </div>
                  <h3 className="text-tagline-1 text-secondary dark:text-accent font-semibold">
                    {step.num}
                  </h3>
                  <p className="text-tagline-3 text-secondary/75 dark:text-accent/75 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Deep Local SEO Narrative, Deliverables, Tech Tags & Keyword Coverage */}
      <section className="py-10 md:py-14">
        <div className="main-container space-y-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="dark:bg-background-8 space-y-6 rounded-[24px] border border-black/5 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-white/10">
              <h2 className="text-heading-4">{localContextHeading}</h2>
              {localContextBody && <p className="max-w-[65ch] leading-relaxed">{localContextBody}</p>}
              {markdownContentNode && (
                <div className="services-details-content max-w-[65ch]">{markdownContentNode}</div>
              )}
              <div className="space-y-3 pt-2">
                <h3 className="text-heading-6">
                  Core Deliverables for {cityName} Clients
                </h3>
                <ul className="space-y-2.5">
                  {serviceInfo.deliverables.map((item) => (
                    <li key={item} className="text-secondary/80 dark:text-accent/80 flex items-start gap-3">
                      <span className="text-primary-500 font-bold" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3 pt-2">
                <h3 className="text-heading-6">Ideal For Businesses in {cityName}</h3>
                <ul className="space-y-2">
                  {serviceInfo.idealFor.map((who) => (
                    <li key={who} className="text-tagline-2 text-secondary/75 dark:text-accent/75 flex gap-2">
                      <span className="text-primary-500">•</span>
                      <span>{who}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="dark:bg-background-8 space-y-6 rounded-[24px] border border-black/5 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-white/10">
              <div className="space-y-2">
                <span className="badge badge-primary-light">Engineering &amp; Standards</span>
                <h3 className="text-heading-5">
                  Technology Stack &amp; Quality Standards
                </h3>
              </div>
              <div>
                <p className="text-tagline-2 text-secondary dark:text-accent mb-2 font-medium">
                  Core Stack &amp; Channels
                </p>
                <div className="flex flex-wrap gap-2">
                  {serviceInfo.stackOrChannels.map((tech) => (
                    <span key={tech} className="badge badge-primary-light">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-tagline-2 text-secondary dark:text-accent mb-2 font-medium">
                  Service Focus Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {serviceInfo.tags.map((tag) => (
                    <span key={tag} className="badge badge-green-v2">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-black/5 pt-4 dark:border-white/10">
                <p className="text-tagline-2 text-secondary dark:text-accent mb-2.5 font-medium">
                  Built-In Technical SEO &amp; Delivery Standards
                </p>
                <ul className="space-y-2 text-tagline-3 text-secondary/75 dark:text-accent/75">
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 font-bold">✓</span>
                    <span>Clean semantic HTML, single H1 hierarchy &amp; verified image alt tags</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 font-bold">✓</span>
                    <span>Canonical URLs, robots directives &amp; Schema.org JSON-LD markup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 font-bold">✓</span>
                    <span>Fast mobile responsiveness &amp; direct WhatsApp / form conversion tracking</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      {faqs.length > 0 && (
        <section id="faqs" className="scroll-mt-32 py-10 md:py-14">
          <div className="main-container max-w-[960px] space-y-8">
            <div className="space-y-2 text-center">
              <span className="text-tagline-3 text-primary-500 font-semibold tracking-wider uppercase">
                — FAQS —
              </span>
              <h2 className="text-heading-3">
                Frequently Asked Questions — {serviceInfo.title} in {cityName}
              </h2>
            </div>
            <Accordion defaultValue="0" className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={String(index)}
                  className="dark:bg-background-8 rounded-[16px] border border-black/5 bg-white px-6 dark:border-white/10">
                  <AccordionTrigger
                    value={String(index)}
                    className="text-tagline-1 text-secondary dark:text-accent font-medium"
                    titleClassName="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent value={String(index)}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* 10. 3-Tier Starter Plans (Honest Pending Approval Pricing + Weekly Growth Deals) */}
      <section id="weekly-deals" className="scroll-mt-32 py-10 md:py-14">
        <div className="main-container space-y-10">
          <div className="space-y-2 text-center">
            <span className="text-tagline-3 text-primary-500 font-semibold tracking-wider uppercase">
              — WEEKLY GROWTH DEALS —
            </span>
            <h2 className="text-heading-3">Choose the Right {serviceInfo.shortTitle} Plan</h2>
            <p className="mx-auto max-w-[65ch] leading-relaxed">
              Start with a small-business starter tier or custom project plan. Exact Rupee quotes are confirmed transparently with zero hidden charges before work starts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CORE_PRICING_PLANS.map((plan) => {
              const isHighlight = plan.variant === 'highlight';
              return (
                <div
                  key={plan.id}
                  className={`dark:bg-background-8 relative flex flex-col justify-between space-y-6 rounded-[24px] bg-white p-7 ${
                    isHighlight
                      ? 'border-primary-500 border-2 shadow-lg'
                      : 'border border-black/8 dark:border-white/10'
                  }`}>
                  {isHighlight && (
                    <span className="badge badge-yellow absolute -top-3.5 right-6 font-semibold shadow-xs">
                      ★ {plan.badge}
                    </span>
                  )}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-heading-5">{plan.title}</h3>
                      <p className="text-tagline-3 text-secondary/70 dark:text-accent/70 mt-1">
                        {plan.description}
                      </p>
                    </div>
                    <div className="bg-primary-500/8 dark:bg-primary-500/15 rounded-2xl p-4 text-center">
                      <p className="text-tagline-3 text-secondary/65 dark:text-accent/65">Transparent Scope</p>
                      <p className="text-heading-6 text-primary-500 mt-0.5 font-semibold">
                        {plan.priceLabel}
                      </p>
                      <p className="text-tagline-3 text-secondary/80 dark:text-accent/80 mt-1 font-medium">
                        {plan.weeklyBenefit}
                      </p>
                    </div>
                    <ul className="space-y-2.5 pt-1">
                      {serviceInfo.deliverables.slice(0, 5).map((feat) => (
                        <li key={feat} className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex gap-2.5">
                          <span className="text-primary-500 font-bold">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <LinkButton
                    href={`/contact-us?offer=weekly-offer&package=${encodeURIComponent(plan.title)}&service=${serviceInfo.slug}&location=${encodeURIComponent(cityName)}`}
                    className={`btn btn-md w-full ${
                      isHighlight
                        ? 'btn-primary hover:btn-secondary'
                        : 'btn-white dark:btn-transparent hover:btn-primary'
                    }`}>
                    {plan.ctaText} →
                  </LinkButton>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10.5. Trusted Clients & Hospitality Partners */}
      <TrustedPartnersSection cityName={cityName} className="py-10 md:py-14" />

      {/* 11. Bottom #864ffe Gradient Banner CTA + Cross-City Internal Links */}
      <section className="pt-8 pb-16">
        <div className="main-container space-y-10">
          <div className="from-primary-500 via-primary-600 to-secondary flex flex-col items-start justify-between gap-6 rounded-[28px] bg-gradient-to-r p-8 text-white shadow-xl md:flex-row md:items-center md:p-12">
            <div className="space-y-2">
              <p className="text-tagline-3 font-semibold tracking-wider text-white/80 uppercase">
                — LET’S BUILD IT RIGHT —
              </p>
              <h2 className="text-heading-3 text-white">
                Ready to Launch {serviceInfo.shortTitle} in {cityName}?
              </h2>
              <p className="max-w-[560px] text-white/85">
                Register your enquiry on our contact form to claim this week’s starter deal benefits and get a clear scope plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <LinkButton
                href={`/contact-us?offer=weekly-offer&service=${serviceInfo.slug}&location=${encodeURIComponent(cityName)}`}
                className="btn btn-white btn-lg hover:bg-ns-green hover:text-secondary">
                Claim Weekly Deal →
              </LinkButton>
              <LinkButton href={allCitiesHubHref} className="btn btn-blur btn-lg">
                {allCitiesHubLabel} →
              </LinkButton>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="dark:bg-background-8 space-y-3 rounded-[20px] border border-black/5 bg-white p-7 dark:border-white/10">
              <h3 className="text-heading-6">{sameCityLinksHeading}</h3>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {sameCityLinks.map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href} className="text-tagline-2 text-primary-500 hover:underline">
                      {item.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dark:bg-background-8 space-y-3 rounded-[20px] border border-black/5 bg-white p-7 dark:border-white/10">
              <h3 className="text-heading-6">{otherCityLinksHeading}</h3>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {otherCityLinks.map((item) => (
                  <li key={item.href + item.label}>
                    <Link href={item.href} className="text-tagline-2 text-primary-500 hover:underline">
                      {item.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicePageTemplate;
