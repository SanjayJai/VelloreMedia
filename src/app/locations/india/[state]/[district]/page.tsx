import RevealAnimation from '@/components/animation/RevealAnimation';
import CTA from '@/components/shared/cta/CTA';
import Breadcrumb from '@/components/shared/seo/Breadcrumb';
import JsonLd from '@/components/shared/seo/JsonLd';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import LinkButton from '@/components/ui/button/LinkButton';
import { buildLocalBusinessSchema, buildOrganizationSchema, siteConfig } from '@/config/site';
import { DISTINCT_TN_CITIES, getNationalDistrict, NATIONAL_DISTRICTS } from '@/data/locations/india-districts';
import { SERVICE_LOCATION_PAGES } from '@/data/locations/service-locations';
import { getTamilNaduDistrictBySlug, TAMIL_NADU_DISTRICTS } from '@/data/locations/tamil-nadu-districts';
import { getServiceBySlug, SERVICE_CATALOG } from '@/data/services/service-catalog';
import { generateMetadata as createPageMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export async function generateStaticParams() {
  const tnParams = TAMIL_NADU_DISTRICTS.map((d) => ({
    state: 'tamil-nadu',
    district: d.slug,
  }));

  const nationalParams = NATIONAL_DISTRICTS.map((d) => ({
    state: d.stateSlug,
    district: d.slug,
  }));

  return [...tnParams, ...nationalParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; district: string }>;
}): Promise<Metadata> {
  const { state, district } = await params;
  if (state === 'tamil-nadu') {
    const tn = getTamilNaduDistrictBySlug(district);
    if (tn) {
      const title = `Web Development, Software & Digital Marketing in ${tn.name}, Tamil Nadu | VelloreMedia`;
      const description = `VelloreMedia provides website development, custom software, mobile apps, SEO, Instagram Reels editing, and paid ads across ${tn.name} district (${tn.townsAndLocalities.slice(0, 4).join(', ')}).`;
      const meta = createPageMetadata(title, description, `/locations/india/tamil-nadu/${tn.slug}`);
      return tn.indexable ? meta : { ...meta, robots: { index: false, follow: true } };
    }
  }

  const nat = getNationalDistrict(state, district);
  if (nat) {
    const title = `Web Development, Software & Digital Marketing in ${nat.name}, ${nat.stateName} | VelloreMedia`;
    const description = `Affordable websites, custom software, SEO, Reels editing, and Google/Meta Ads from VelloreMedia for businesses in ${nat.name}, ${nat.stateName}.`;
    const meta = createPageMetadata(title, description, `/locations/india/${nat.stateSlug}/${nat.slug}`);
    return { ...meta, robots: { index: false, follow: true } };
  }

  return createPageMetadata('Locations | VelloreMedia', siteConfig.description, '/locations/india');
}

const DistrictLocationPage = async ({
  params,
}: {
  params: Promise<{ state: string; district: string }>;
}) => {
  const { state, district } = await params;

  const tnEntry = state === 'tamil-nadu' ? getTamilNaduDistrictBySlug(district) : undefined;
  const natEntry = !tnEntry ? getNationalDistrict(state, district) : undefined;

  if (!tnEntry && !natEntry) {
    notFound();
  }

  const name = tnEntry ? tnEntry.name : natEntry!.name;
  const stateName = tnEntry ? 'Tamil Nadu' : natEntry!.stateName;
  const areas = tnEntry ? tnEntry.townsAndLocalities : natEntry!.localities;
  const industries = tnEntry ? tnEntry.keyIndustries : natEntry!.keyIndustries;
  const context = tnEntry ? tnEntry.localContext : natEntry!.localContext;
  const faqs = tnEntry ? tnEntry.faqs : natEntry!.faqs;
  const distinctCities = tnEntry
    ? DISTINCT_TN_CITIES.filter((c) => c.districtSlug === tnEntry.slug)
    : [];
  const relatedRootPages = SERVICE_LOCATION_PAGES.filter(
    (p) => p.district?.toLowerCase() === name.toLowerCase(),
  );

  const recommendedServices = tnEntry
    ? tnEntry.recommendedServices
        .map((slug) => getServiceBySlug(slug))
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
    : SERVICE_CATALOG.slice(0, 6);

  const schemas: Record<string, unknown>[] = [
    tnEntry?.slug === 'vellore'
      ? buildLocalBusinessSchema(['Vellore', ...areas, 'Tamil Nadu'])
      : buildOrganizationSchema(),
  ];

  if (faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={schemas} />

      <section className="pt-32 pb-16 sm:pt-36 md:pt-42 lg:pb-24 xl:pt-[180px]">
        <div className="main-container space-y-12">
          <div className="space-y-5">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'India', href: '/locations/india' },
                { label: stateName, href: `/locations/india/${state}` },
                { label: name },
              ]}
            />
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">
                {tnEntry ? `Tamil Nadu Tier ${tnEntry.tier} · ${name} District` : `${stateName} Hub`}
              </span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h1 className="max-w-[900px]">
                Digital Solutions, Web Development &amp; Marketing in {name}
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="max-w-[780px]">{context}</p>
            </RevealAnimation>
            <RevealAnimation delay={0.25}>
              <div className="flex flex-wrap gap-4 pt-2">
                <LinkButton
                  href={`/contact-us?location=${encodeURIComponent(name)}`}
                  className="btn btn-primary btn-lg hover:btn-secondary dark:hover:btn-accent">
                  Get a Custom Quote for {name}
                </LinkButton>
                <LinkButton
                  href="/services"
                  className="btn btn-white btn-lg dark:btn-transparent hover:btn-secondary">
                  Browse All 11 Services
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="dark:bg-background-8 space-y-6 rounded-[20px] bg-white p-8 lg:col-span-6">
              <h2 className="text-heading-5">Towns &amp; Localities Served in {name}</h2>
              <div className="flex flex-wrap gap-2">
                {areas.map((area) => (
                  <span key={area} className="badge badge-gray-light">
                    {area}
                  </span>
                ))}
              </div>
              <h3 className="text-heading-6 pt-2">Key Local Industries</h3>
              <div className="flex flex-wrap gap-2">
                {industries.map((ind) => (
                  <span key={ind} className="badge badge-primary-light">
                    {ind}
                  </span>
                ))}
              </div>
            </div>

            <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8 lg:col-span-6">
              <h2 className="text-heading-5">Priority Services for {name} Businesses</h2>
              <div className="space-y-3">
                {recommendedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="border-stroke-2 dark:border-stroke-7 hover:border-primary-500 block rounded-xl border p-4 transition-colors">
                    <p className="text-tagline-1 text-secondary dark:text-accent font-medium">{svc.title}</p>
                    <p className="text-tagline-2 mt-1 line-clamp-2">{svc.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {distinctCities.length > 0 && (
            <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8">
              <h2 className="text-heading-5">Dedicated City Hubs in {name} District</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {distinctCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/locations/india/tamil-nadu/${city.districtSlug}/${city.slug}`}
                    className="border-stroke-2 dark:border-stroke-7 hover:border-primary-500 rounded-xl border p-4 transition-colors">
                    <p className="text-tagline-1 text-secondary dark:text-accent font-medium">{city.name}</p>
                    <p className="text-tagline-2 mt-1 line-clamp-2">{city.localContext}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedRootPages.length > 0 && (
            <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8">
              <h2 className="text-heading-5">Dedicated Service Pages for {name}</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {relatedRootPages.map((page) => (
                  <Link key={page.slug} href={`/${page.slug}`} className="text-tagline-2 text-primary-500 hover:underline">
                    {page.h1} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          {faqs.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-heading-4">Frequently Asked Questions — {name}</h2>
              <Accordion defaultValue="0" className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.question}
                    value={String(index)}
                    className="dark:bg-background-8 rounded-[20px] bg-white px-6">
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
          )}
        </div>
      </section>

      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="badge-green"
        badgeText={name}
        ctaHeading={`Build and grow in ${name} with`}
        spanText="VelloreMedia"
        description="Affordable starting packages, transparent execution, and responsive support."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Book Free Consultation"
      />
    </main>
  );
};

export default DistrictLocationPage;
