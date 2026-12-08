import { SERVICE_LOCATION_PAGES } from '@/data/locations/service-locations';
import { SERVICE_CATALOG, type ServiceCatalogItem } from '@/data/services/service-catalog';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import LinkButton from '../ui/button/LinkButton';

type ServiceDetailsExtrasProps = {
  serviceInfo?: ServiceCatalogItem;
};

const ServiceDetailsExtras = ({ serviceInfo }: ServiceDetailsExtrasProps) => {
  if (!serviceInfo) {
    return null;
  }

  const relatedServices = SERVICE_CATALOG.filter((item) => item.slug !== serviceInfo.slug).slice(0, 3);
  const cityPagesForService = SERVICE_LOCATION_PAGES.filter(
    (item) => item.serviceSlug === serviceInfo.slug,
  ).slice(0, 12);

  return (
    <div className="mt-[60px] space-y-14">
      <RevealAnimation delay={0.1}>
        <div className="dark:bg-background-8 space-y-6 rounded-[20px] bg-white p-8">
          <div className="space-y-2">
            <span className="badge badge-green">Included Deliverables</span>
            <h2 className="text-heading-5">What You Get With {serviceInfo.title}</h2>
          </div>
          <ul className="space-y-3">
            {serviceInfo.deliverables.map((item) => (
              <li key={item} className="text-secondary/80 dark:text-accent/80 flex items-start gap-3">
                <span className="text-primary-500 mt-1 font-bold" aria-hidden="true">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="border-stroke-2 dark:border-stroke-7 flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-tagline-2 text-secondary/60 dark:text-accent/60">Weekly Growth Deal &amp; Starter Tier</p>
              <p className="text-tagline-1 text-secondary dark:text-accent font-medium">
                {serviceInfo.startingPriceLabel}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <LinkButton
                href={`/contact-us?offer=weekly-offer&service=${serviceInfo.slug}`}
                className="btn btn-primary btn-md hover:btn-secondary dark:hover:btn-accent">
                Claim Weekly Deal
              </LinkButton>
              <LinkButton
                href="/pricing"
                className="btn btn-white btn-md dark:btn-transparent hover:btn-secondary">
                View Weekly Growth Deals
              </LinkButton>
            </div>
          </div>
        </div>
      </RevealAnimation>

      <RevealAnimation delay={0.2}>
        <div className="dark:bg-background-8 space-y-6 rounded-[20px] bg-white p-8">
          <div className="space-y-2">
            <span className="badge badge-cyan">Tamil Nadu City &amp; District Pages</span>
            <h2 className="text-heading-5">{serviceInfo.title} Across Vellore &amp; Tamil Nadu</h2>
            <p>
              Select your city or district in Tamil Nadu to see locally tailored deliverables and search strategies:
            </p>
          </div>
          {cityPagesForService.length > 0 && (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {cityPagesForService.map((locPage) => (
                <Link
                  key={locPage.slug}
                  href={`/${locPage.slug}`}
                  className="text-tagline-2 text-primary-500 hover:underline">
                  {locPage.h1} →
                </Link>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-2 pt-2">
            {serviceInfo.stackOrChannels.map((tag) => (
              <span key={tag} className="badge badge-primary-light">
                {tag}
              </span>
            ))}
            {serviceInfo.secondaryKeywords.slice(0, 6).map((kw) => (
              <span key={kw} className="badge badge-gray-light">
                {kw}
              </span>
            ))}
          </div>
        </div>
      </RevealAnimation>

      {serviceInfo.faqs.length > 0 && (
        <RevealAnimation delay={0.25}>
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="badge badge-yellow">Frequently Asked Questions</span>
              <h2 className="text-heading-4">Common Questions About {serviceInfo.title}</h2>
            </div>
            <Accordion defaultValue="0" className="space-y-4">
              {serviceInfo.faqs.map((faq, index) => (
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
        </RevealAnimation>
      )}

      <RevealAnimation delay={0.3}>
        <div className="space-y-4">
          <h3 className="text-heading-5">Related VelloreMedia Services</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 hover:border-primary-500 rounded-[16px] border bg-white p-5 transition-colors">
                <p className="text-tagline-1 text-secondary dark:text-accent font-medium">{rel.title}</p>
                <p className="text-tagline-2 mt-1 line-clamp-2">{rel.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </RevealAnimation>
    </div>
  );
};

ServiceDetailsExtras.displayName = 'ServiceDetailsExtras';
export default ServiceDetailsExtras;
