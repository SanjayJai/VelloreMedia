import RevealAnimation from '@/components/animation/RevealAnimation';
import CTA from '@/components/shared/cta/CTA';
import Breadcrumb from '@/components/shared/seo/Breadcrumb';
import JsonLd from '@/components/shared/seo/JsonLd';
import LinkButton from '@/components/ui/button/LinkButton';
import { buildLocalBusinessSchema } from '@/config/site';
import { DISTINCT_TN_CITIES } from '@/data/locations/india-districts';
import { CONNECTED_LOCALITY_PAGES } from '@/data/locations/connected-localities';
import { SERVICE_LOCATION_PAGES } from '@/data/locations/service-locations';
import { TAMIL_NADU_DISTRICTS, TOP_10_TAMIL_NADU_DISTRICTS, type TamilNaduTier } from '@/data/locations/tamil-nadu-districts';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = generateMetadata(
  'Web Development, Software & Digital Marketing Across All 38 Districts of Tamil Nadu | VelloreMedia',
  'VelloreMedia serves businesses across all 38 districts of Tamil Nadu—including Vellore, Chennai, Coimbatore, Madurai, Trichy, Salem, Hosur, and Tiruppur.',
  '/locations/india/tamil-nadu',
);

const TIER_META: { tier: TamilNaduTier; title: string; subtitle: string; badgeClass: string }[] = [
  {
    tier: '1A',
    title: 'Primary Home Belt (Vellore & Neighbouring Districts)',
    subtitle: 'Direct local & nearby support from our Vellore base.',
    badgeClass: 'badge-green',
  },
  {
    tier: '1B',
    title: 'Major Tamil Nadu Commercial Metros',
    subtitle: 'High-growth industrial, IT, retail, and educational hubs statewide.',
    badgeClass: 'badge-cyan',
  },
  {
    tier: '2',
    title: 'Regional Industrial & Educational Hubs',
    subtitle: 'Manufacturing, textile, port logistics, and institutional centers.',
    badgeClass: 'badge-yellow',
  },
  {
    tier: '3',
    title: 'Statewide District Coverage',
    subtitle: 'Helping SMEs, hospitality, agro-traders, and local businesses go digital across Tamil Nadu.',
    badgeClass: 'badge-gray-light',
  },
];

const TamilNaduPage = () => {
  const velloreLandingPages = SERVICE_LOCATION_PAGES.filter((item) => item.city === 'Vellore');

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={buildLocalBusinessSchema(['Vellore', 'Tamil Nadu'])} />

      <section className="pt-32 pb-16 sm:pt-36 md:pt-42 lg:pb-24 xl:pt-[180px]">
        <div className="main-container space-y-14">
          <div className="space-y-5">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'India', href: '/locations/india' },
                { label: 'Tamil Nadu (Top 10 Districts)' },
              ]}
            />
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">Primary Market · Top 10 Populous TN Districts</span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h1 className="max-w-[920px]">
                Digital Solutions &amp; Marketing Across Tamil Nadu&apos;s Top 10 Districts
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="max-w-[780px]">
                Rooted in <strong>Vellore</strong>, VelloreMedia focuses deeply on Tamil Nadu&apos;s Top 10 most
                populous districts—Chennai, Kancheepuram, Vellore, Thiruvallur, Salem, Coimbatore, Viluppuram,
                Tirunelveli, Madurai, and Tiruchirappalli—connected with dedicated town &amp; locality pages.
              </p>
            </RevealAnimation>
            <RevealAnimation delay={0.25}>
              <div className="flex flex-wrap gap-4 pt-2">
                <LinkButton
                  href="/locations/india/tamil-nadu/vellore"
                  className="btn btn-primary btn-lg hover:btn-secondary dark:hover:btn-accent">
                  Vellore Primary Hub
                </LinkButton>
                <LinkButton
                  href="/web-development-company-in-tamil-nadu"
                  className="btn btn-white btn-lg dark:btn-transparent hover:btn-secondary">
                  Web Development in Tamil Nadu
                </LinkButton>
                <LinkButton
                  href="/digital-marketing-agency-in-tamil-nadu"
                  className="btn btn-white btn-lg dark:btn-transparent hover:btn-secondary">
                  Digital Marketing in Tamil Nadu
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>

          {/* Top 10 Priority Tamil Nadu Districts */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="badge badge-primary-light">Priority Top 10 Tamil Nadu Districts</span>
              <h2 className="text-heading-4">Primary High-Demand Business Corridors</h2>
              <p className="max-w-[740px]">
                Each district below links directly to its regional hub, 11 core services, and connected locality pages.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TOP_10_TAMIL_NADU_DISTRICTS.map((dist) => {
                const localities = CONNECTED_LOCALITY_PAGES.filter(
                  (p) => p.districtSlug === dist.slug && p.serviceSlug === 'website-development',
                ).slice(0, 4);
                return (
                  <div
                    key={dist.slug}
                    className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 flex flex-col justify-between space-y-4 rounded-[20px] border bg-white p-6 transition-colors">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Link href={`/web-development-company-in-${dist.slug}`} className="hover:text-primary-500">
                          <h3 className="text-heading-6">{dist.name}</h3>
                        </Link>
                        <Link href={`/locations/india/tamil-nadu/${dist.slug}`} className="badge badge-gray-light">
                          District Hub →
                        </Link>
                      </div>
                      <p className="text-tagline-2 line-clamp-3">{dist.localContext}</p>
                    </div>
                    {localities.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {localities.map((loc) => (
                          <Link
                            key={loc.fullPath}
                            href={loc.fullPath}
                            className="bg-background-3 dark:bg-background-9 text-primary-500 rounded-full px-2.5 py-1 text-[11px] font-medium hover:underline">
                            {loc.localityName} ↗
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* All Reference Districts Grouped by Priority Tier */}
          <div className="space-y-12">
            {TIER_META.map((group) => {
              const districts = TAMIL_NADU_DISTRICTS.filter((d) => d.tier === group.tier);
              return (
                <div key={group.tier} className="space-y-6">
                  <div className="space-y-2">
                    <span className={`badge ${group.badgeClass}`}>
                      Tier {group.tier} · {districts.length} Districts
                    </span>
                    <h2 className="text-heading-4">{group.title}</h2>
                    <p>{group.subtitle}</p>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {districts.map((dist) => (
                      <Link
                        key={dist.slug}
                        href={`/locations/india/tamil-nadu/${dist.slug}`}
                        className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 flex flex-col justify-between space-y-3 rounded-[20px] border bg-white p-6 transition-colors">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-heading-6">{dist.name}</h3>
                            <span className="badge badge-gray-light">HQ: {dist.headquarters}</span>
                          </div>
                          <p className="text-tagline-2 line-clamp-3">{dist.localContext}</p>
                        </div>
                        <p className="text-tagline-3 text-primary-500 pt-2 font-medium">
                          {dist.townsAndLocalities.slice(0, 4).join(' · ')}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Distinct Major Cities */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="badge badge-cyan">Dedicated City Pages</span>
              <h2 className="text-heading-4">Major Commercial Towns &amp; Industrial Cities</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {DISTINCT_TN_CITIES.map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/india/tamil-nadu/${city.districtSlug}/${city.slug}`}
                  className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 rounded-[16px] border bg-white p-5 transition-colors">
                  <p className="text-tagline-1 text-secondary dark:text-accent font-medium">{city.name}</p>
                  <p className="text-tagline-3 text-secondary/60 dark:text-accent/60 mt-1">
                    {city.districtName} District
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Vellore Service Landing Links */}
          <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8">
            <h2 className="text-heading-5">Dedicated Vellore Service Pages</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {velloreLandingPages.map((page) => (
                <Link key={page.slug} href={`/${page.slug}`} className="text-tagline-2 text-primary-500 hover:underline">
                  {page.h1} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="badge-green"
        badgeText="Tamil Nadu Focus"
        ctaHeading="Grow your Tamil Nadu business with"
        spanText="VelloreMedia"
        description="English & Tamil digital execution with affordable starter packages."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Book Free Consultation"
      />
    </main>
  );
};

export default TamilNaduPage;
