import Contents from '@/components/service-details/Contents';
import JsonLd from '@/components/shared/seo/JsonLd';
import { buildAggregateRatingSchema, siteConfig } from '@/config/site';
import { getServiceBySlug, SERVICE_CATALOG } from '@/data/services/service-catalog';
import { generateMetadata as createPageMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const dynamicParams = false;

export async function generateStaticParams() {
  return SERVICE_CATALOG.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return createPageMetadata('Services | VelloreMedia', siteConfig.description, '/services');
  }
  return createPageMetadata(
    service.seoTitle,
    service.seoDescription,
    `/services/${service.slug}`,
    undefined,
    [service.title, service.primaryKeyword, ...service.tags, ...service.secondaryKeywords, 'VelloreMedia', 'Tamil Nadu'],
  );
}

const ServiceDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const serviceInfo = getServiceBySlug(slug);

  const schemas: Record<string, unknown>[] = [];
  if (serviceInfo) {
    const aggregateRating = buildAggregateRatingSchema();
    const serviceSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: serviceInfo.title,
      serviceType: serviceInfo.title,
      description: serviceInfo.seoDescription,
      url: `${siteConfig.domain}/services/${serviceInfo.slug}`,
      image: `${siteConfig.domain}${serviceInfo.image}`,
      keywords: [...serviceInfo.tags, ...serviceInfo.secondaryKeywords].join(', '),
      provider: {
        '@type': 'Organization',
        name: siteConfig.brandName,
        url: siteConfig.domain,
      },
      areaServed: [
        { '@type': 'City', name: 'Vellore' },
        { '@type': 'State', name: 'Tamil Nadu' },
        { '@type': 'Country', name: 'India' },
      ],
    };
    if (aggregateRating) {
      serviceSchema.aggregateRating = aggregateRating;
    }
    schemas.push(serviceSchema);

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: serviceInfo.seoTitle,
      url: `${siteConfig.domain}/services/${serviceInfo.slug}`,
      description: serviceInfo.seoDescription,
      primaryImageOfPage: `${siteConfig.domain}${serviceInfo.image}`,
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.domain}/services` },
        {
          '@type': 'ListItem',
          position: 3,
          name: serviceInfo.title,
          item: `${siteConfig.domain}/services/${serviceInfo.slug}`,
        },
      ],
    });

    if (serviceInfo.faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: serviceInfo.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }
  }

  return (
    <main className="bg-background-3 dark:bg-background-7">
      {schemas.length > 0 && <JsonLd data={schemas} />}
      <Contents slug={slug} />
    </main>
  );
};

export default ServiceDetailPage;
