import RevealAnimation from '@/components/animation/RevealAnimation';
import CTA from '@/components/shared/cta/CTA';
import Breadcrumb from '@/components/shared/seo/Breadcrumb';
import JsonLd from '@/components/shared/seo/JsonLd';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import LinkButton from '@/components/ui/button/LinkButton';
import { buildOrganizationSchema, siteConfig } from '@/config/site';
import { NATIONAL_DISTRICTS } from '@/data/locations/india-districts';
import { getIndiaStateBySlug, INDIA_STATES_AND_UTS } from '@/data/locations/india-states';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import { generateMetadata as createPageMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export async function generateStaticParams() {
  return INDIA_STATES_AND_UTS.filter((s) => s.slug !== 'tamil-nadu').map((s) => ({
    state: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const entry = getIndiaStateBySlug(state);
  if (!entry) {
    return createPageMetadata('India Coverage | VelloreMedia', siteConfig.description, '/locations/india');
  }
  const title = `Web Development, Software & Digital Marketing in ${entry.name} | VelloreMedia`;
  const description = `Affordable website development, custom software, mobile apps, SEO, Reels editing, and paid ads by VelloreMedia for businesses across ${entry.name} (${entry.majorCommercialHubs.slice(0, 3).join(', ')}).`;
  const meta = createPageMetadata(title, description, `/locations/india/${entry.slug}`);
  return {
    ...meta,
    robots: { index: false, follow: true },
  };
}

const StateLocationPage = async ({ params }: { params: Promise<{ state: string }> }) => {
  const { state } = await params;
  const entry = getIndiaStateBySlug(state);
  if (!entry) {
    notFound();
  }

  const stateDistricts = NATIONAL_DISTRICTS.filter((d) => d.stateSlug === entry.slug);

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
                { label: entry.name },
              ]}
            />
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">
                {entry.type === 'union-territory' ? 'Union Territory' : 'State'} · Capital: {entry.capital}
              </span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h1 className="max-w-[900px]">
                Web Development &amp; Digital Marketing Services in {entry.name}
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
                  Book Free Consultation
                </LinkButton>
                <LinkButton
                  href="/pricing"
                  className="btn btn-white btn-lg dark:btn-transparent hover:btn-secondary">
                  View Pricing Packages
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="dark:bg-background-8 space-y-6 rounded-[20px] bg-white p-8 lg:col-span-6">
              <h2 className="text-heading-5">Major Commercial Cities Served in {entry.name}</h2>
              <div className="flex flex-wrap gap-2">
                {entry.majorCommercialHubs.map((city) => (
                  <span key={city} className="badge badge-gray-light">
                    {city}
                  </span>
                ))}
              </div>
              <h3 className="text-heading-6 pt-2">Key Business Sectors</h3>
              <div className="flex flex-wrap gap-2">
                {entry.keyIndustries.map((ind) => (
                  <span key={ind} className="badge badge-primary-light">
                    {ind}
                  </span>
                ))}
              </div>
            </div>

            <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8 lg:col-span-6">
              <h2 className="text-heading-5">Services Available for {entry.name} Businesses</h2>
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

          {stateDistricts.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-heading-4">Dedicated City &amp; District Hubs in {entry.name}</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {stateDistricts.map((dist) => (
                  <Link
                    key={dist.slug}
                    href={`/locations/india/${entry.slug}/${dist.slug}`}
                    className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 space-y-2 rounded-[20px] border bg-white p-6 transition-colors">
                    <h3 className="text-heading-6">{dist.name}</h3>
                    <p className="text-tagline-2 line-clamp-3">{dist.localContext}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {entry.faqs.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-heading-4">Frequently Asked Questions — {entry.name}</h2>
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
        ctaHeading={`Launch your digital growth in ${entry.name} with`}
        spanText="VelloreMedia"
        description="Transparent milestones, affordable starter packages, and dependable remote collaboration."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Request a Quote"
      />
    </main>
  );
};

export default StateLocationPage;
