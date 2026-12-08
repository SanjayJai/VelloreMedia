import Feature from '@/components/services/Feature';
import Integration from '@/components/services/Integration';
import Services from '@/components/services/Services';
import UseCases from '@/components/services/UseCases';
import TrustedPartnersSection from '@/components/shared/TrustedPartnersSection';
import CTA from '@/components/shared/cta/CTA';
import JsonLd from '@/components/shared/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Services Hub — Web, Software, Mobile Apps, SEO & Digital Marketing in Tamil Nadu | VelloreMedia',
  'VelloreMedia Common Service Hub: Website Development, Custom Software, Mobile Apps, SEO, Social Media Marketing, Instagram Reels Editing, Google Ads & Meta Ads across Vellore and all 38 districts of Tamil Nadu.',
  '/services',
);

const ServicesPage = () => {
  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'VelloreMedia Digital Solutions & Marketing Services Hub',
      url: `${siteConfig.domain}/services`,
      description:
        'Explore 11 core web development, software, mobile app, SEO, Reels video editing, and paid ads services across Vellore and Tamil Nadu.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: SERVICE_CATALOG.map((svc, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: svc.title,
          url: `${siteConfig.domain}/services/${svc.slug}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: SERVICE_CATALOG.slice(0, 6).map((svc) => ({
        '@type': 'Question',
        name: svc.faqs[0]?.question ?? `What does ${svc.title} include?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: svc.faqs[0]?.answer ?? svc.summary,
        },
      })),
    },
  ];

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={schemas} />
      <Services />
      <Integration />
      <UseCases />
      <Feature
        btnClassName="btn btn-md hover:btn-primary btn-white"
        className="bg-background-3 dark:bg-background-7 py-[100px] lg:py-[160px]"
      />
      <TrustedPartnersSection cityName="Tamil Nadu" />
      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="badge-green"
        badgeText="Weekly Growth Deal Available"
        ctaHeading="Ready to claim a starter package with"
        spanText="VelloreMedia?"
        description="Register your enquiry via our Contact page to lock in this week’s growth deal benefits."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Claim Weekly Deal"
      />
    </main>
  );
};

export default ServicesPage;
