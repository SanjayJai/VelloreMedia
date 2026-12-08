import RevealAnimation from '@/components/animation/RevealAnimation';
import CTA from '@/components/shared/cta/CTA';
import Breadcrumb from '@/components/shared/seo/Breadcrumb';
import JsonLd from '@/components/shared/seo/JsonLd';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import LinkButton from '@/components/ui/button/LinkButton';
import { buildOrganizationSchema, siteConfig } from '@/config/site';
import { DISTINCT_TN_CITIES, getDistinctTnCity } from '@/data/locations/india-districts';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import { generateMetadata as createPageMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export async function generateStaticParams() {
  return DISTINCT_TN_CITIES.map((c) => ({
    state: c.stateSlug,
    district: c.districtSlug,
    city: c.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; district: string; city: string }>;
}): Promise<Metadata> {
  const { state, district, city } = await params;
  const entry = getDistinctTnCity(state, district, city);
  if (!entry) {
    return createPageMetadata('Locations | VelloreMedia', siteConfig.description, '/locations/india');
  }
  const title = `Web Development, Software & Digital Marketing in ${entry.name}, Tamil Nadu | VelloreMedia`;
  const description = `VelloreMedia serves ${entry.name} (${entry.districtName} District) businesses with website development, custom software, mobile apps, SEO, Instagram Reels editing, and Google & Meta Ads.`;
  const meta = createPageMetadata(
    title,
    description,
    `/locations/india/${entry.stateSlug}/${entry.districtSlug}/${entry.slug}`,
  );
  return entry.indexable ? meta : { ...meta, robots: { index: false, follow: true } };
}

const CityLocationPage = async ({
  params,
}: {
  params: Promise<{ state: string; district: string; city: string }>;
}) => {
  const { state, district, city } = await params;
  const entry = getDistinctTnCity(state, district, city);
  if (!entry) {
    notFound();
  }

  const schemas: Record<string, unknown>[] = [buildOrganizationSchema()];
  if (entry.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: entry.faqs.map((faq) => ({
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
                { label: 'Tamil Nadu', href: '/locations/india/tamil-nadu' },
                { label: entry.districtName, href: `/locations/india/tamil-nadu/${entry.districtSlug}` },
                { label: entry.name },
              ]}
            />
            <RevealAnimation delay={0.1}>
              <span className="badge badge-cyan">{entry.districtName} District · Tamil Nadu</span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h1 className="max-w-[900px]">
                Website Development, Software &amp; Digital Marketing in {entry.name}
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="max-w-[760px]">{entry.localContext}</p>
            </RevealAnimation>
            <RevealAnimation delay={0.25}>
              <div className="flex flex-wrap gap-4 pt-2">
                <LinkButton
                  href={`/contact-us?location=${encodeURIComponent(entry.name)}`}
                  className="btn btn-primary btn-lg hover:btn-secondary dark:hover:btn-accent">
                  Request Quote for {entry.name}
                </LinkButton>
                <LinkButton
                  href={`/locations/india/tamil-nadu/${entry.districtSlug}`}
                  className="btn btn-white btn-lg dark:btn-transparent hover:btn-secondary">
                  View {entry.districtName} District Hub
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8 lg:col-span-5">
              <h2 className="text-heading-5">Key Industries in {entry.name}</h2>
              <div className="flex flex-wrap gap-2">
                {entry.keyIndustries.map((ind) => (
                  <span key={ind} className="badge badge-primary-light">
                    {ind}
                  </span>
                ))}
              </div>
            </div>
            <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8 lg:col-span-7">
              <h2 className="text-heading-5">Services Available in {entry.name}</h2>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SERVICE_CATALOG.map((svc) => (
                  <li key={svc.slug}>
                    <Link href={`/services/${svc.slug}`} className="text-tagline-2 text-primary-500 hover:underline">
                      {svc.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {entry.faqs.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-heading-4">FAQs for {entry.name} Businesses</h2>
              <Accordion defaultValue="0" className="space-y-4">
                {entry.faqs.map((faq, index) => (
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
        badgeText={entry.name}
        ctaHeading={`Launch your digital presence in ${entry.name} with`}
        spanText="VelloreMedia"
        description="Transparent milestones, affordable starting packages, and reliable ongoing support."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Book Free Consultation"
      />
    </main>
  );
};

export default CityLocationPage;
