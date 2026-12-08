import { CONNECTED_LOCALITY_PAGES } from '@/data/locations/connected-localities';
import { SERVICE_LOCATION_PAGES } from '@/data/locations/service-locations';
import { TOP_10_TAMIL_NADU_DISTRICTS } from '@/data/locations/tamil-nadu-districts';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import Breadcrumb from '../shared/seo/Breadcrumb';
import GoogleTrustBadge from '../shared/seo/GoogleTrustBadge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import LinkButton from '../ui/button/LinkButton';

const Services = () => {
  const vellorePages = SERVICE_LOCATION_PAGES.filter((p) => p.city === 'Vellore');
  const connectedTownHighlights = CONNECTED_LOCALITY_PAGES.filter(
    (p) => p.serviceSlug === 'website-development',
  ).slice(0, 18);
  const serviceHubFaqs = SERVICE_CATALOG.slice(0, 6).map((svc) => ({
    service: svc.shortTitle,
    question: svc.faqs[0]?.question ?? `What does ${svc.title} include?`,
    answer: svc.faqs[0]?.answer ?? svc.summary,
  }));

  return (
    <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]">
      <div className="main-container space-y-20">
        <div>
          <div className="mb-8 flex justify-center">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Common Service Hub' },
              ]}
            />
          </div>
          <div className="mb-[60px] space-y-4 text-center">
            <RevealAnimation delay={0.2}>
              <span className="badge badge-green">Common Service Hub · Tamil Nadu</span>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <h1 className="mx-auto max-w-[740px] xl:max-w-[920px]">
                Complete Digital Solutions &amp; Marketing Hub for Tamil Nadu
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="mx-auto max-w-[600px] xl:max-w-[780px]">
                Explore all 11 core services from VelloreMedia—designed for small businesses, startups, and growing
                companies across Vellore and all 38 districts of Tamil Nadu. Pick any service or city below to view
                aligned deliverables, weekly offers, and starter packages.
              </p>
            </RevealAnimation>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <LinkButton
                href="/pricing"
                className="btn btn-primary btn-md hover:btn-secondary dark:hover:btn-accent">
                View Weekly Growth Deals &amp; Packages
              </LinkButton>
              <LinkButton
                href="/contact-us?offer=weekly-offer"
                className="btn btn-white btn-md dark:btn-transparent hover:btn-secondary">
                Claim Weekly Deal
              </LinkButton>
            </div>
            <div className="mx-auto max-w-[920px] pt-4 text-left">
              <GoogleTrustBadge
                locationName="Vellore & Top 10 Tamil Nadu Districts"
                serviceName="Full-Stack Digital Services"
              />
            </div>
          </div>

          {/* All 11 Core Services Grid */}
          <div className="grid grid-cols-12 gap-y-8 md:gap-8 lg:gap-10">
            {SERVICE_CATALOG.map((service, index) => (
              <RevealAnimation key={service.slug} delay={0.15 + (index % 3) * 0.1}>
                <div className="dark:bg-background-8 col-span-12 flex flex-col justify-between overflow-hidden rounded-[20px] bg-white p-6 md:col-span-6 lg:col-span-4">
                  <div className="space-y-4">
                    <figure className="from-primary-500/20 via-primary-600/15 to-secondary/10 relative overflow-hidden rounded-2xl bg-gradient-to-br p-1.5">
                      <Image
                        src={service.image}
                        alt={`${service.title} visual showcase by VelloreMedia`}
                        width={800}
                        height={500}
                        unoptimized={service.image.endsWith('.svg')}
                        className="h-[190px] w-full rounded-xl object-cover"
                      />
                    </figure>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`${service.icon} text-primary-500 text-[34px]`} />
                      <span className="badge badge-primary-light">{service.category}</span>
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-heading-5">{service.title}</h2>
                      <p className="line-clamp-3">{service.summary}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="badge badge-gray-light">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ul className="space-y-1.5">
                      {service.deliverables.slice(0, 3).map((d) => (
                        <li key={d} className="text-tagline-3 text-secondary/75 dark:text-accent/75 flex gap-2">
                          <span className="text-primary-500 font-bold">✓</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <LinkButton
                      href={`/services/${service.slug}`}
                      className="btn btn-white dark:btn-transparent dark:hover:btn-accent hover:btn-secondary btn-sm">
                      Service Details
                    </LinkButton>
                    <LinkButton
                      href={service.velloreLandingSlug}
                      className="btn btn-primary btn-sm hover:btn-secondary">
                      In Vellore
                    </LinkButton>
                  </div>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>

        {/* Common Hub: Vellore All-11 Individual Services */}
        <div className="dark:bg-background-8 space-y-6 rounded-[20px] bg-white p-8 md:p-10">
          <div className="space-y-2">
            <span className="badge badge-cyan">Vellore Primary Hub</span>
            <h2 className="text-heading-4">All 11 Individual Services in Vellore</h2>
            <p className="max-w-[760px]">
              Dedicated landing pages tailored specifically to Vellore localities (Katpadi, Sathuvachari, Gandhi Nagar,
              Bagayam, Gudiyatham) and local business search intent.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vellorePages.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="border-stroke-2 dark:border-stroke-7 hover:border-primary-500 rounded-xl border p-4 transition-colors">
                <p className="text-tagline-1 text-secondary dark:text-accent font-medium">{page.h1}</p>
                <p className="text-tagline-3 text-primary-500 mt-1">View deliverables &amp; weekly offer →</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Common Hub: Top 10 Populous Tamil Nadu Districts & Connected Localities */}
        <div className="dark:bg-background-8 space-y-6 rounded-[20px] bg-white p-8 md:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2">
              <span className="badge badge-yellow">Top 10 Tamil Nadu Districts</span>
              <h2 className="text-heading-4">Focused High-Impact District &amp; Locality Pages</h2>
              <p className="max-w-[740px]">
                Rather than thin copy across scattered regions, every Top 10 populous Tamil Nadu district links directly
                to tailored service hubs and dedicated commercial locality pages.
              </p>
            </div>
            <LinkButton
              href="/locations/india/tamil-nadu"
              className="btn btn-secondary dark:btn-accent btn-md shrink-0">
              Top 10 District Directory
            </LinkButton>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {TOP_10_TAMIL_NADU_DISTRICTS.map((dist) => (
              <Link
                key={dist.slug}
                href={`/web-development-company-in-${dist.slug}`}
                className="border-stroke-2 dark:border-stroke-7 hover:border-primary-500 rounded-xl border p-3 text-center transition-colors">
                <span className="text-tagline-2 text-secondary dark:text-accent block font-medium">{dist.name}</span>
                <span className="text-tagline-3 text-primary-500">11 Services &amp; Areas →</span>
              </Link>
            ))}
          </div>
          <div className="border-stroke-2 dark:border-stroke-7 space-y-3 border-t pt-6">
            <h3 className="text-heading-6">
              Connected Commercial Towns &amp; Localities ({connectedTownHighlights.length}+ Sample Links)
            </h3>
            <div className="flex flex-wrap gap-2">
              {connectedTownHighlights.map((loc) => (
                <Link
                  key={loc.fullPath}
                  href={loc.fullPath}
                  className="badge badge-primary-light hover:opacity-80">
                  {loc.localityName} ({loc.districtName}) ↗
                </Link>
              ))}
            </div>
          </div>
        </div>
        {/* Services Hub FAQs */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="badge badge-yellow">Service FAQs</span>
            <h2 className="text-heading-4">Common Questions About Our Services</h2>
          </div>
          <Accordion defaultValue="0" className="space-y-4">
            {serviceHubFaqs.map((item, idx) => (
              <AccordionItem
                key={item.question}
                value={String(idx)}
                className="dark:bg-background-8 rounded-[20px] bg-white px-6">
                <AccordionTrigger
                  value={String(idx)}
                  className="text-tagline-1 text-secondary dark:text-accent font-medium"
                  titleClassName="text-left">
                  <span>
                    <span className="text-primary-500 mr-2 font-semibold">[{item.service}]</span>
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent value={String(idx)}>
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

Services.displayName = 'Services';
export default Services;
