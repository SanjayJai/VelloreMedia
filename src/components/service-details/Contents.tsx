import ServicePageTemplate from '@/components/services/ServicePageTemplate';
import { getServiceLocationUrl, SERVICE_LOCATION_PAGES } from '@/data/locations/service-locations';
import { TOP_10_TAMIL_NADU_DISTRICTS } from '@/data/locations/tamil-nadu-districts';
import { getServiceBySlug, SERVICE_CATALOG } from '@/data/services/service-catalog';
import { resolveCityImages } from '@/lib/city-images';
import getMarkDownContent from '@/utils/getMarkDownContent';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';

const Contents = ({ slug }: { slug: string }) => {
  const service = getMarkDownContent('src/data/services/', slug);
  const serviceInfo = getServiceBySlug(slug);

  if (!serviceInfo) {
    notFound();
  }

  const title = (service.data?.title as string) || serviceInfo.title;
  const cityImages = resolveCityImages('common', title, serviceInfo.title, serviceInfo.slug);

  const districtHubLinks = TOP_10_TAMIL_NADU_DISTRICTS.map((dist) => ({
    districtName: dist.name,
    summary: dist.townsAndLocalities.slice(0, 3).join(', '),
    href: getServiceLocationUrl(serviceInfo.slug, dist.slug),
  }));

  const sameCityLinks = SERVICE_CATALOG.filter((item) => item.slug !== serviceInfo.slug).map((item) => ({
    label: item.title,
    href: `/services/${item.slug}`,
  }));

  const otherCityLinks = SERVICE_LOCATION_PAGES.filter((item) => item.serviceSlug === serviceInfo.slug)
    .slice(0, 10)
    .map((item) => ({
      label: item.h1,
      href: `/${item.slug}`,
    }));

  return (
    <ServicePageTemplate
      mode="common"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: title },
      ]}
      badgeText={`${serviceInfo.category} · Core Service`}
      headingPrefix={title}
      headingHighlight="Solutions & Architecture"
      intro={serviceInfo.summary}
      cityName="Tamil Nadu"
      citySlug="common"
      cityImages={cityImages}
      serviceInfo={serviceInfo}
      districtHubLinks={districtHubLinks}
      localAreasServed={TOP_10_TAMIL_NADU_DISTRICTS.map((d) => d.name)}
      industriesServed={[
        'Healthcare & Clinics',
        'Retail & Showrooms',
        'Colleges & Coaching',
        'SMEs & Manufacturers',
        'Local Service Brands',
      ]}
      secondaryKeywords={serviceInfo.secondaryKeywords}
      localContextHeading={`Inside Our ${title} Architecture`}
      markdownContentNode={<ReactMarkdown rehypePlugins={[[rehypeSlug]]}>{service.content}</ReactMarkdown>}
      sameCityLinks={sameCityLinks}
      sameCityLinksHeading="Explore Other Core Services"
      otherCityLinks={otherCityLinks}
      otherCityLinksHeading={`${title} Across Top 10 Districts`}
      faqs={serviceInfo.faqs}
    />
  );
};

Contents.displayName = 'Contents';
export default Contents;
