import faqImg from '@public/images/ns-img-52.png';
import faqImgDark from '@public/images/ns-img-dark-31.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import JsonLd from '../shared/seo/JsonLd';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

export const PRICING_FAQS = [
  {
    question: 'Why are starting prices shown as configurable before consultation?',
    answer:
      'Every website, custom software portal, or ad campaign varies by page count, integrations, and goals. We confirm exact transparent pricing in an itemized proposal after a short discovery discussion—with zero surprise add-ons.',
  },
  {
    question: 'Do you offer affordable options for small businesses and first-time founders?',
    answer:
      'Yes. Our Starter Launch packages are specifically structured so first-time small businesses in Vellore and across Tamil Nadu can launch professionally without enterprise agency retainers.',
  },
  {
    question: 'How does payment and milestone billing work?',
    answer:
      'Projects are broken into clear milestones (discovery/design approval, build review, and final launch handover) so you see steady progress at every step.',
  },
  {
    question: 'For Google Ads and Meta Ads, do we pay ad spend separately?',
    answer:
      'Yes. Your ad spend is billed directly to your own Google or Meta ad account for full transparency, while VelloreMedia charges a clearly agreed monthly management fee.',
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
            <figure className="relative w-full max-w-[684px] flex-1 overflow-hidden">
              <Image
                className="size-full object-cover dark:hidden"
                src={faqImg}
                alt="VelloreMedia transparent pricing illustration"
                loading="lazy"
              />
              <Image
                className="hidden size-full object-cover dark:inline-block"
                src={faqImgDark}
                alt="VelloreMedia transparent pricing illustration"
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
