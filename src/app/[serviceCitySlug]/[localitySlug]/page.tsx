import ServicePageTemplate from '@/components/services/ServicePageTemplate';
import JsonLd from '@/components/shared/seo/JsonLd';
import { buildAggregateRatingSchema, buildLocalBusinessSchema, siteConfig } from '@/config/site';
import {
  CONNECTED_LOCALITY_PAGES,
  getConnectedLocalityPage,
} from '@/data/locations/connected-localities';
import { expandClusterKeywords } from '@/data/seo/keyword-registry';
import { getServiceBySlug, SERVICE_CATALOG } from '@/data/services/service-catalog';
import { resolveCityImages } from '@/lib/city-images';
import { generateMetadata as createPageMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export async function generateStaticParams() {
  return CONNECTED_LOCALITY_PAGES.map((item) => ({
    serviceCitySlug: item.serviceCitySlug,
    localitySlug: item.localitySlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceCitySlug: string; localitySlug: string }>;
}): Promise<Metadata> {
  const { serviceCitySlug, localitySlug } = await params;
  const pageData = getConnectedLocalityPage(serviceCitySlug, localitySlug);
  if (!pageData) {
    return createPageMetadata('VelloreMedia', siteConfig.description, '/services');
  }
  const { secondaryKeywords } = expandClusterKeywords(
    pageData.serviceSlug,
    `${pageData.localityName}, ${pageData.districtName}`,
  );
  return createPageMetadata(
    pageData.seoTitle,
    pageData.seoDescription,
    pageData.fullPath,
    undefined,
    [
      pageData.h1,
      ...secondaryKeywords,
      pageData.localityName,
      pageData.districtName,
      'Tamil Nadu',
      'VelloreMedia',
    ],
  );
}

const ConnectedLocalityServicePage = async ({
  params,
}: {
  params: Promise<{ serviceCitySlug: string; localitySlug: string }>;
}) => {
  const { serviceCitySlug, localitySlug } = await params;
  const pageData = getConnectedLocalityPage(serviceCitySlug, localitySlug);

  if (!pageData) {
    notFound();
  }

  const serviceInfo = getServiceBySlug(pageData.serviceSlug) ?? SERVICE_CATALOG[0];
  const { secondaryKeywords } = expandClusterKeywords(
    pageData.serviceSlug,
    `${pageData.localityName}, ${pageData.districtName}`,
  );
  const cityImages = resolveCityImages(
    pageData.districtSlug,
    `${pageData.localityName}, ${pageData.districtName}`,
    serviceInfo.title,
    serviceInfo.slug,
  );

  // Other services in this exact locality
  const sameLocalityServices = CONNECTED_LOCALITY_PAGES.filter(
    (item) => item.localitySlug === pageData.localitySlug && item.fullPath !== pageData.fullPath,
  ).map((item) => ({
    label: item.h1,
    href: item.fullPath,
  }));

  // Same service across sibling localities in the parent district
  const siblingLocalities = CONNECTED_LOCALITY_PAGES.filter(
    (item) =>
      item.districtSlug === pageData.districtSlug &&
      item.serviceSlug === pageData.serviceSlug &&
      item.localitySlug !== pageData.localitySlug,
  );
  const siblingLocalityLinks = siblingLocalities.map((item) => ({
    label: item.h1,
    href: item.fullPath,
  }));

  const aggregateRating = buildAggregateRatingSchema();
  const serviceSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: pageData.h1,
    serviceType: serviceInfo.title,
    description: pageData.seoDescription,
    url: `${siteConfig.domain}${pageData.fullPath}`,
    image: `${siteConfig.domain}${cityImages.hero}`,
    keywords: secondaryKeywords.join(', '),
    provider: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      legalName: siteConfig.legalName,
      url: siteConfig.domain,
    },
    areaServed: [
      { '@type': 'Place', name: `${pageData.localityName}, ${pageData.districtName}` },
      { '@type': 'City', name: pageData.districtName },
    ],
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
      url: `${siteConfig.domain}${pageData.fullPath}`,
      description: pageData.seoDescription,
      primaryImageOfPage: `${siteConfig.domain}${cityImages.hero}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Services Hub', item: `${siteConfig.domain}/services` },
        {
          '@type': 'ListItem',
          position: 3,
          name: `${serviceInfo.shortTitle} in ${pageData.districtName}`,
          item: `${siteConfig.domain}/${pageData.serviceCitySlug}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: pageData.localityName,
          item: `${siteConfig.domain}${pageData.fullPath}`,
        },
      ],
    },
  ];

  if (pageData.districtSlug === 'vellore') {
    schemas.push(buildLocalBusinessSchema([pageData.localityName, ...pageData.nearbyAreas, 'Vellore', 'Tamil Nadu']));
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
          { label: `${serviceInfo.shortTitle} in ${pageData.districtName}`, href: `/${pageData.serviceCitySlug}` },
          { label: pageData.localityName },
        ]}
        badgeText={`${serviceInfo.shortTitle} · ${pageData.localityName}, ${pageData.districtName}`}
        headingPrefix={serviceInfo.title}
        headingHighlight={`in ${pageData.localityName}, ${pageData.districtName}`}
        intro={pageData.intro}
        cityName={`${pageData.localityName}, ${pageData.districtName}`}
        citySlug={pageData.districtSlug}
        cityImages={cityImages}
        serviceInfo={serviceInfo}
        connectedLocalityLinks={siblingLocalities.map((item) => ({
          localityName: item.localityName,
          zoneName: item.zoneName,
          href: item.fullPath,
        }))}
        localAreasServed={pageData.nearbyAreas}
        industriesServed={pageData.keyIndustries}
        secondaryKeywords={secondaryKeywords}
        localContextHeading={pageData.localContextHeading}
        localContextBody={pageData.localContextBody}
        sameCityLinks={
          sameLocalityServices.length > 0
            ? sameLocalityServices
            : SERVICE_CATALOG.map((svc) => ({ label: svc.title, href: `/services/${svc.slug}` }))
        }
        sameCityLinksHeading={`More Services in ${pageData.localityName}`}
        otherCityLinks={[
          { label: `All ${pageData.districtName} ${serviceInfo.shortTitle} Areas`, href: `/${pageData.serviceCitySlug}` },
          ...siblingLocalityLinks,
        ]}
        otherCityLinksHeading={`Nearby ${pageData.districtName} Localities`}
        faqs={pageData.faqs}
        allCitiesHubHref={`/${pageData.serviceCitySlug}`}
        allCitiesHubLabel={`View All ${pageData.districtName} Areas`}
      />
    </main>
  );
};

export default ConnectedLocalityServicePage;
