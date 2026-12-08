import RevealAnimation from '../animation/RevealAnimation';
import JsonLd from '../shared/seo/JsonLd';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import LinkButton from '../ui/button/LinkButton';

const whyChoosePillars = [
  {
    title: 'Genuine Low-Price Starter Packages',
    description:
      'Accessible entry pricing and weekly offers structured so first-time small businesses in Vellore and Tamil Nadu can launch cleanly.',
  },
  {
    title: 'Complete Agency Under One Roof',
    description:
      'Website development, custom software, mobile apps, SEO, Instagram Reels editing, and Google/Meta Ads aligned together.',
  },
  {
    title: 'Bilingual Tamil & English Communication',
    description:
      'Direct collaboration in Tamil and English—making copy, Reels captions, and local ad campaigns resonate naturally across Tamil Nadu.',
  },
  {
    title: 'Zero Fake Guarantees or Hidden Costs',
    description:
      'Clear milestone billing, direct ad-account ownership, and honest Google Search Console & enquiry reporting.',
  },
];

const industries = [
  {
    title: 'Healthcare, Clinics & Labs',
    description: 'Appointment booking websites, doctor profiles, Local SEO, and patient enquiry campaigns across Vellore & TN.',
  },
  {
    title: 'Colleges, Schools & Coaching',
    description: 'Admissions landing pages, course portals, Google Search Ads, and student-focused Instagram Reels.',
  },
  {
    title: 'Retail Showrooms & E-Commerce',
    description: 'Fast online storefronts, product showcase websites, Reels video editing, and Meta Ads lead funnels.',
  },
  {
    title: 'Manufacturing, Textiles & B2B',
    description: 'Industrial product catalogs, custom CRM/inventory software, and pan-Tamil Nadu B2B search optimization.',
  },
  {
    title: 'Real Estate & Hospitality',
    description: 'Property and resort websites, WhatsApp lead forms, and local geo-fenced ad campaigns.',
  },
  {
    title: 'Startups & Local Service Businesses',
    description: 'Affordable starter websites, MVP web apps, and Google Business Profile optimization.',
  },
];

export const HOME_FAQS = [
  {
    question: 'What services does VelloreMedia offer?',
    answer:
      'VelloreMedia provides Website Development, Custom Software Development, Mobile App Development, Digital Marketing, SEO & Local SEO, Social Media Marketing, Instagram Reels & Video Editing, Google Ads Management, Meta Ads Management, Social Media Content Creation, and Business Growth Consulting.',
  },
  {
    question: 'Where is VelloreMedia based, and which areas do you serve?',
    answer:
      'VelloreMedia is based in Vellore, Tamil Nadu. We work directly with businesses in Vellore and serve all 38 districts and major cities across Tamil Nadu (including Chennai, Coimbatore, Madurai, Trichy, Salem, Hosur, Tiruppur, and Erode).',
  },
  {
    question: 'How do your Weekly Offers and starter packages work?',
    answer:
      'Visit our Weekly Offers page to compare affordable starter, growth, and custom packages. Select any package and submit the contact registration form to claim that week’s package benefits and receive an itemized quote.',
  },
  {
    question: 'Do you build WordPress, Laravel, and Next.js websites as well as custom apps?',
    answer:
      'Yes. We choose the best stack for your goals and budget—Next.js/React for ultra-fast SEO websites, WordPress for easy publishing, Laravel for custom portals, and cross-platform Android/iOS mobile apps.',
  },
  {
    question: 'Do you promise guaranteed #1 Google rankings?',
    answer:
      'No. No agency can ethically guarantee specific search engine rankings. We implement clean technical SEO, local Tamil Nadu service-area content, and measurable Google Search Console tracking for steady long-term growth.',
  },
  {
    question: 'Do you provide ongoing customer support after website or software launch?',
    answer:
      'Yes. Every launch includes handover guidance, and clients can opt into predictable monthly maintenance, SEO, Reels editing, and ad-management retainers for long-term growth.',
  },
];

const IndustriesAndFaq = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-[50px] md:py-[80px] lg:py-[100px]" aria-label="Why Choose Us, Industries and FAQs">
      <JsonLd data={faqSchema} />
      <div className="main-container space-y-20">
        {/* Why Choose VelloreMedia */}
        <div className="space-y-10">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">Why Choose VelloreMedia</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2>Built for Trust, Affordability &amp; Long-Term Partnerships</h2>
            </RevealAnimation>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {whyChoosePillars.map((pillar, index) => (
              <RevealAnimation key={pillar.title} delay={0.15 + index * 0.1}>
                <div className="dark:bg-background-8 space-y-2 rounded-[20px] bg-white p-8">
                  <h3 className="text-heading-5">{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div className="space-y-12">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-cyan">Industries We Serve</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2>Tailored for Small Businesses &amp; Growing Companies Across Tamil Nadu</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="mx-auto max-w-[660px]">
                Practical engineering and marketing tailored to how Tamil Nadu customers search, compare, and enquire.
              </p>
            </RevealAnimation>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((item, index) => (
              <RevealAnimation key={item.title} delay={0.15 + (index % 3) * 0.1}>
                <div className="dark:bg-background-8 space-y-2 rounded-[20px] bg-white p-7">
                  <h3 className="text-heading-6">{item.title}</h3>
                  <p className="text-tagline-2">{item.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-center">
            <LinkButton
              href="/work"
              className="btn btn-white btn-md dark:btn-transparent hover:btn-secondary">
              Explore Our Work &amp; Blueprints
            </LinkButton>
            <LinkButton
              href="/pricing"
              className="btn btn-primary btn-md hover:btn-secondary">
              Claim Weekly Offer
            </LinkButton>
          </div>
        </div>

        {/* FAQs */}
        <div className="mx-auto max-w-[900px] space-y-8">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-yellow">FAQs</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2>Common Questions About Working With VelloreMedia</h2>
            </RevealAnimation>
          </div>
          <Accordion defaultValue="0" className="space-y-4">
            {HOME_FAQS.map((faq, index) => (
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
      </div>
    </section>
  );
};

export default IndustriesAndFaq;
