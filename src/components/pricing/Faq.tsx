import faqImg from '@public/velloremedia/services/business-growth-consulting-velloremedia.webp';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import JsonLd from '../shared/seo/JsonLd';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

export const PRICING_FAQS = [
  {
    question: 'What is included in the ₹5,999 Weekly Starter Website Offer?',
    answer:
      'The ₹5,999 Small Business Starter deal is a one-time introductory offer covering a 5-page responsive website, WhatsApp & enquiry form integration, basic on-page SEO, sitemap & SSL setup, Google Business Profile readiness guidance, and basic launch support. Domain, hosting, and applicable GST are separate.',
  },
  {
    question: 'What is the difference between the ₹9,999 Growth Bundle and custom software?',
    answer:
      'The ₹9,999 Growth Web + Marketing deal pairs up to a 5-page business website with 1 month of starter marketing (4 Instagram Reels edits, 4 social creatives, basic technical SEO, and conversion tracking). Custom CRM, ERP, billing software, and mobile apps start from ₹25,000 and are quoted by milestone after requirement discovery.',
  },
  {
    question: 'How does the 50 / 40 / 10 milestone payment structure work?',
    answer:
      'For website and custom engineering projects, billing follows a transparent 3-step structure: 50% advance to start discovery and design, 40% after staging development preview approval, and the final 10% before live launch and repository/domain handover.',
  },
  {
    question: 'Are domain, hosting, ad spend, filming, and GST included?',
    answer:
      'No—domain, hosting, third-party API/SMS/payment gateway fees, Google/Meta ad spend, on-site Reels filming/voiceovers/travel, and applicable GST are separate and billed transparently.',
  },
];

const Faq = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRICING_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section
      className="py-[50px] md:py-[70px] lg:py-[85px] xl:pt-[120px] xl:pb-[100px]"
      aria-label="Frequently Asked Questions">
      <JsonLd data={faqSchema} />
      <div className="main-container">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-0">
          <div className="flex-1 space-y-14 text-center lg:text-left">
            <div className="space-y-5">
              <RevealAnimation delay={0.2}>
                <span className="badge badge-cyan">Pricing FAQ</span>
              </RevealAnimation>
              <RevealAnimation delay={0.3}>
                <h2 className="mx-auto lg:mx-0 lg:max-w-[460px]" id="faq-heading">
                  Transparent answers on packages &amp; billing
                </h2>
              </RevealAnimation>
            </div>

            <RevealAnimation delay={0.4}>
              <Accordion className="mx-auto w-full max-w-[576px] lg:mx-0" defaultValue="0">
                {PRICING_FAQS.map((item, index) => (
                  <AccordionItem key={item.question} value={String(index)}>
                    <AccordionTrigger
                      className="flex w-full cursor-pointer items-center justify-between pt-6 pb-6"
                      titleClassName="flex-1 text-left xl:text-heading-6 text-tagline-1 font-normal text-secondary dark:text-accent"
                      value={String(index)}
                      iconType="arrow">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent value={String(index)}>
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.3}>
            <figure className="relative w-full max-w-[600px] flex-1 overflow-hidden rounded-3xl border border-black/5 shadow-md dark:border-white/10">
              <Image
                className="size-full object-cover"
                src={faqImg}
                alt="VelloreMedia transparent pricing and consultation in Vellore"
                loading="lazy"
              />
            </figure>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Faq;
