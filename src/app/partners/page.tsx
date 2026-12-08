import RevealAnimation from '@/components/animation/RevealAnimation';
import TrustedPartnersSection from '@/components/shared/TrustedPartnersSection';
import CTA from '@/components/shared/cta/CTA';
import Breadcrumb from '@/components/shared/seo/Breadcrumb';
import JsonLd from '@/components/shared/seo/JsonLd';
import { buildOrganizationSchema, siteConfig } from '@/config/site';
import { TOP_10_TAMIL_NADU_DISTRICTS } from '@/data/locations/tamil-nadu-districts';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = generateMetadata(
  'Trusted Clients, Hospitality & Brand Partners | VelloreMedia',
  'Explore VelloreMedia’s trusted client ecosystem, hospitality & hotel partners, healthcare clinics, retail brands, and sponsorship opportunities across Vellore and Tamil Nadu’s top 10 districts.',
  '/partners',
  undefined,
  [
    'VelloreMedia Clients',
    'Hotel Website Development Tamil Nadu',
    'Hospitality Digital Marketing Agency',
    'Trusted Web Agency Vellore',
    'Tamil Nadu Digital Partners',
  ],
);

const trustPillars = [
  {
    title: 'Hospitality & Hotel Growth Architecture',
    detail:
      'Direct room-booking portals, dining & banquet showcases, Google Business Profile visibility, and zero-OTA commission lead funnels for hotels across Tamil Nadu.',
  },
  {
    title: 'Verified Logo & Reference Policy',
    detail:
      'VelloreMedia publishes client logos, hotel partners, and case results strictly with verified approval—never displaying invented badges or fabricated review counts.',
  },
  {
    title: 'Multi-City Tamil Nadu Coverage',
    detail:
      'Consistent engineering and digital growth execution spanning Chennai, Kancheepuram, Vellore, Thiruvallur, Salem, Coimbatore, Viluppuram, Tirunelveli, Madurai, and Trichy.',
  },
];

const PartnersPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={buildOrganizationSchema()} />

      <section className="pt-32 pb-8 sm:pt-36 md:pt-42 xl:pt-[175px]">
        <div className="main-container space-y-6">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Trusted Clients & Partners' },
            ]}
          />
          <RevealAnimation delay={0.1}>
            <span className="badge badge-primary-light">Client &amp; Hospitality Ecosystem</span>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <h1 className="max-w-[880px]">
              Trusted Clients, Hospitality &amp; Industry Partners Across Tamil Nadu
            </h1>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="max-w-[70ch] leading-relaxed">
              {siteConfig.legalName} ({siteConfig.brandName}) supports hotels, multi-specialty clinics, retail showrooms,
              colleges, and B2B manufacturers across Tamil Nadu&apos;s top 10 districts with dependable digital infrastructure.
            </p>
          </RevealAnimation>
        </div>
      </section>

      <TrustedPartnersSection cityName="Tamil Nadu" showCtaButton={false} />

      <section className="py-10 md:py-14">
        <div className="main-container space-y-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {trustPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="dark:bg-background-8 space-y-2.5 rounded-[20px] border border-black/5 bg-white p-7 dark:border-white/10">
                <h2 className="text-heading-6">{pillar.title}</h2>
                <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="dark:bg-background-8 space-y-4 rounded-[24px] border border-black/5 bg-white p-7 dark:border-white/10">
            <h2 className="text-heading-5">Explore City Solutions Across Our Top 10 Tamil Nadu Hubs</h2>
            <div className="flex flex-wrap gap-2.5">
              {TOP_10_TAMIL_NADU_DISTRICTS.map((dist) => (
                <Link
                  key={dist.slug}
                  href={`/web-development-company-in-${dist.slug}`}
                  className="badge badge-primary-light hover:opacity-85">
                  {dist.name} Digital Solutions →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="badge-green"
        badgeText="Partner With Us"
        ctaHeading="Feature your hotel, clinic or brand with"
        spanText="VelloreMedia"
        description="Book a free discovery call or claim a Weekly Growth Deal starter package for your business."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Partner & Book Call"
      />
    </main>
  );
};

export default PartnersPage;
