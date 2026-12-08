import RevealAnimation from '@/components/animation/RevealAnimation';
import CTA from '@/components/shared/cta/CTA';
import Breadcrumb from '@/components/shared/seo/Breadcrumb';
import JsonLd from '@/components/shared/seo/JsonLd';
import LinkButton from '@/components/ui/button/LinkButton';
import { buildOrganizationSchema } from '@/config/site';
import { NATIONAL_DISTRICTS } from '@/data/locations/india-districts';
import { INDIA_STATES_AND_UTS } from '@/data/locations/india-states';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  ...generateMetadata(
    'Tamil Nadu & Regional Digital Solutions Coverage | VelloreMedia',
    'VelloreMedia focuses primarily on Vellore and all 38 districts of Tamil Nadu for website development, custom software, mobile apps, SEO, Reels editing, and paid ads.',
    '/locations/india/tamil-nadu',
  ),
  robots: { index: false, follow: true },
};

const IndiaLocationsPage = () => {
  const states = INDIA_STATES_AND_UTS.filter((item) => item.type === 'state');
  const unionTerritories = INDIA_STATES_AND_UTS.filter((item) => item.type === 'union-territory');

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={buildOrganizationSchema()} />

      <section className="pt-32 pb-16 sm:pt-36 md:pt-42 lg:pb-24 xl:pt-[180px]">
        <div className="main-container space-y-14">
          <div className="space-y-5">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'India Coverage' },
              ]}
            />
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">Pan-India Digital Partner</span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h1 className="max-w-[900px]">
                Web Development, Custom Software &amp; Digital Marketing Across India
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="max-w-[780px]">
                Headquartered in <strong>Vellore, Tamil Nadu</strong>, VelloreMedia partners with small businesses,
                startups, and established organizations across all <strong>28 Indian states and 8 union territories</strong>{' '}
                with affordable starting packages and transparent milestone delivery.
              </p>
            </RevealAnimation>
            <RevealAnimation delay={0.25}>
              <div className="flex flex-wrap gap-4 pt-2">
                <LinkButton
                  href="/locations/india/tamil-nadu"
                  className="btn btn-primary btn-lg hover:btn-secondary dark:hover:btn-accent">
                  Explore Tamil Nadu (38 Districts)
                </LinkButton>
                <LinkButton
                  href="/locations/india/tamil-nadu/vellore"
                  className="btn btn-white btn-lg dark:btn-transparent hover:btn-secondary">
                  Vellore Primary Hub
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>

          {/* Primary Market Spotlight */}
          <div className="dark:bg-background-8 grid grid-cols-1 gap-8 rounded-[20px] bg-white p-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              <span className="badge badge-primary">Primary Home Market</span>
              <h2 className="text-heading-4">Vellore &amp; All 38 Districts of Tamil Nadu</h2>
              <p>
                Tamil Nadu is our primary market—with direct local presence in Vellore and full coverage across Chennai,
                Coimbatore, Madurai, Tiruchirappalli, Salem, Hosur, Tiruppur, Erode, and every district statewide.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <LinkButton
                href="/locations/india/tamil-nadu"
                className="btn btn-secondary dark:btn-accent btn-md hover:btn-primary">
                View All 38 TN Districts
              </LinkButton>
            </div>
          </div>

          {/* Major National Commercial Hubs */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="badge badge-cyan">Major Commercial Cities</span>
              <h2 className="text-heading-4">Priority Metro &amp; Regional Hubs Across India</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {NATIONAL_DISTRICTS.map((hub) => (
                <Link
                  key={`${hub.stateSlug}-${hub.slug}`}
                  href={`/locations/india/${hub.stateSlug}/${hub.slug}`}
                  className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 space-y-3 rounded-[20px] border bg-white p-6 transition-colors">
                  <div className="flex items-center justify-between">
                    <h3 className="text-heading-6">{hub.name}</h3>
                    <span className="badge badge-gray-light">{hub.stateName}</span>
                  </div>
                  <p className="text-tagline-2 line-clamp-3">{hub.localContext}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* All 28 States */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="badge badge-yellow">All 28 States</span>
              <h2 className="text-heading-4">State-Level Digital Solutions Directory</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {states.map((st) => (
                <Link
                  key={st.slug}
                  href={`/locations/india/${st.slug}`}
                  className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 rounded-[16px] border bg-white p-5 transition-colors">
                  <p className="text-tagline-1 text-secondary dark:text-accent font-medium">{st.name}</p>
                  <p className="text-tagline-3 text-secondary/60 dark:text-accent/60 mt-1">
                    {st.majorCommercialHubs.slice(0, 3).join(' · ')}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* All 8 Union Territories */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="badge badge-gray-light">All 8 Union Territories</span>
              <h2 className="text-heading-5">Union Territories Served Across India</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
              {unionTerritories.map((ut) => (
                <Link
                  key={ut.slug}
                  href={`/locations/india/${ut.slug}`}
                  className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 rounded-[16px] border bg-white p-5 transition-colors">
                  <p className="text-tagline-1 text-secondary dark:text-accent font-medium">{ut.name}</p>
                  <p className="text-tagline-3 text-secondary/60 dark:text-accent/60 mt-1">
                    {ut.majorCommercialHubs.join(' · ')}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Core Services Links */}
          <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8">
            <h2 className="text-heading-5">Core Services Available Nationwide</h2>
            <div className="flex flex-wrap gap-3">
              {SERVICE_CATALOG.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="badge badge-primary-light hover:opacity-80">
                  {svc.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="badge-green"
        badgeText="Pan-India Support"
        ctaHeading="Partner with VelloreMedia from"
        spanText="anywhere in India"
        description="Transparent pricing, structured remote sprints, and reliable long-term support."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Book Free Consultation"
      />
    </main>
  );
};

export default IndiaLocationsPage;
