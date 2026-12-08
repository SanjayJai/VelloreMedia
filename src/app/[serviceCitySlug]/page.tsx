import ServicePageTemplate from '@/components/services/ServicePageTemplate';
import JsonLd from '@/components/shared/seo/JsonLd';
import { buildAggregateRatingSchema, buildLocalBusinessSchema, siteConfig } from '@/config/site';
import { getLocalitiesForDistrictService } from '@/data/locations/connected-localities';
import { getServiceLocationBySlug, SERVICE_LOCATION_PAGES } from '@/data/locations/service-locations';
import { expandClusterKeywords } from '@/data/seo/keyword-registry';
import { getServiceBySlug, SERVICE_CATALOG } from '@/data/services/service-catalog';
import { resolveCityImages } from '@/lib/city-images';
import { generateMetadata as createPageMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export async function generateStaticParams() {
  return SERVICE_LOCATION_PAGES.map((page) => ({
    serviceCitySlug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceCitySlug: string }>;
}): Promise<Metadata> {
  const { serviceCitySlug } = await params;
  const pageData = getServiceLocationBySlug(serviceCitySlug);
  if (!pageData) {
    return createPageMetadata('VelloreMedia', siteConfig.description, '/');
  }

  const serviceInfo = getServiceBySlug(pageData.serviceSlug);
  const { secondaryKeywords } = expandClusterKeywords(pageData.serviceSlug, pageData.city);
  const meta = createPageMetadata(
    pageData.seoTitle,
    pageData.seoDescription,
    `/${pageData.slug}`,
    undefined,
    [pageData.h1, ...secondaryKeywords, ...(serviceInfo?.tags ?? []), pageData.city, 'Tamil Nadu', 'VelloreMedia'],
  );
  if (!pageData.indexable) {
    return {
      ...meta,
      robots: { index: false, follow: true },
    };
  }
  return meta;
}

const ServiceLocationPage = async ({
  params,
}: {
  params: Promise<{ serviceCitySlug: string }>;
}) => {
  const { serviceCitySlug } = await params;
  const pageData = getServiceLocationBySlug(serviceCitySlug);

  if (!pageData) {
    notFound();
  }

  const serviceInfo = getServiceBySlug(pageData.serviceSlug) ?? SERVICE_CATALOG[0];
  const { secondaryKeywords } = expandClusterKeywords(pageData.serviceSlug, pageData.city);

  const citySlug = pageData.locationHref.split('/').pop() || pageData.city.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const cityImages = resolveCityImages(citySlug, pageData.city, serviceInfo.title, serviceInfo.slug);

  const connectedLocalityLinks = getLocalitiesForDistrictService(citySlug, pageData.slug)
    .filter((entry): entry is { seed: typeof entry.seed; href: string } => Boolean(entry.href))
    .map((entry) => ({
      localityName: entry.seed.localityName,
      zoneName: entry.seed.zoneName,
      href: entry.href,
    }));

  const sameCityPages = SERVICE_LOCATION_PAGES.filter(
    (item) => item.city === pageData.city && item.slug !== pageData.slug,
  );
  const sameCityLinks =
    sameCityPages.length > 0
      ? sameCityPages.map((item) => ({ label: item.h1, href: `/${item.slug}` }))
      : SERVICE_CATALOG.map((svc) => ({ label: svc.title, href: `/services/${svc.slug}` }));

  const otherCityLinks = SERVICE_LOCATION_PAGES.filter(
    (item) => item.serviceSlug === pageData.serviceSlug && item.city !== pageData.city,
  )
    .slice(0, 12)
    .map((item) => ({ label: item.h1, href: `/${item.slug}` }));

  const aggregateRating = buildAggregateRatingSchema();
  const serviceSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: pageData.h1,
    serviceType: serviceInfo.title,
    description: pageData.seoDescription,
    url: `${siteConfig.domain}/${pageData.slug}`,
    image: `${siteConfig.domain}${cityImages.hero}`,
    keywords: secondaryKeywords.join(', '),
    provider: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      legalName: siteConfig.legalName,
      url: siteConfig.domain,
    },
    areaServed: {
      '@type': pageData.district ? 'City' : 'State',
      name: pageData.city,
    },
  };
  if (aggregateRating) {
    serviceSchema.aggregateRating = aggregateRating;
  }

  const schemas: Record<string, unknown>[] = [
    serviceSchema,
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: pageData.seoTitle,
      url: `${siteConfig.domain}/${pageData.slug}`,
      description: pageData.seoDescription,
      primaryImageOfPage: `${siteConfig.domain}${cityImages.hero}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Services Hub', item: `${siteConfig.domain}/services` },
        { '@type': 'ListItem', position: 3, name: pageData.city, item: `${siteConfig.domain}${pageData.locationHref}` },
        { '@type': 'ListItem', position: 4, name: pageData.h1, item: `${siteConfig.domain}/${pageData.slug}` },
      ],
    },
  ];

  if (pageData.city === 'Vellore') {
    schemas.push(buildLocalBusinessSchema(['Vellore', ...pageData.localAreasServed, 'Tamil Nadu']));
  }

  if (pageData.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: pageData.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={schemas} />
      <ServicePageTemplate
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services Hub', href: '/services' },
          { label: pageData.city, href: pageData.locationHref },
          { label: pageData.h1 },
        ]}
        badgeText={`${serviceInfo.shortTitle} · ${pageData.city}`}
        headingPrefix={pageData.h1.replace(` in ${pageData.city}`, '')}
        headingHighlight={`in ${pageData.city}`}
        intro={pageData.intro}
        cityName={pageData.city}
        citySlug={citySlug}
        cityImages={cityImages}
        serviceInfo={serviceInfo}
        connectedLocalityLinks={connectedLocalityLinks}
        localAreasServed={pageData.localAreasServed}
        industriesServed={pageData.industriesServed}
        secondaryKeywords={secondaryKeywords}
        localContextHeading={pageData.localContextHeading}
        localContextBody={pageData.localContextBody}
        sameCityLinks={sameCityLinks}
        sameCityLinksHeading={
          sameCityPages.length > 0
            ? `Other Services in ${pageData.city}`
            : `All 11 Core Services for ${pageData.city}`
        }
        otherCityLinks={otherCityLinks}
        otherCityLinksHeading={`${serviceInfo.title} Across Top 10 TN Districts`}
        faqs={pageData.faqs}
      />
    </main>
  );
};

export default ServiceLocationPage;
