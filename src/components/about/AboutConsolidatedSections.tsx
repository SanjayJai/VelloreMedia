import RevealAnimation from '../animation/RevealAnimation';
import JsonLd from '../shared/seo/JsonLd';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import LinkButton from '../ui/button/LinkButton';

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Honest Scope',
    description:
      'We listen to your goals, review your current digital presence, and recommend only what fits your budget—no upsell pressure.',
  },
  {
    step: '02',
    title: 'Transparent Weekly Offer / Quote',
    description:
      'You receive an itemized milestone scope with clearly stated starting costs, timelines, and deliverables before any work starts.',
  },
  {
    step: '03',
    title: 'Engineering, Content & SEO Setup',
    description:
      'We design mobile-first UI, build clean code or software, craft Reels/ad creatives, and configure technical SEO & tracking.',
  },
  {
    step: '04',
    title: 'Launch, Handover & Ongoing Growth',
    description:
      'Full account ownership, Search Console & analytics verification, staff walkthroughs, and dependable ongoing support.',
  },
];

const whyVelloreMedia = [
  {
    title: 'Affordable Entry for Small Businesses',
    description:
      'Starter packages designed for local shops, clinics, tutors, and startups launching online for the first time.',
  },
  {
    title: 'Scalable for Established Companies',
    description:
      'Custom Next.js platforms, CRM/ERP software, Android/iOS apps, and statewide Tamil Nadu campaigns under one roof.',
  },
  {
    title: 'Rooted in Vellore · Top 10 TN Districts',
    description:
      'Direct local presence in Vellore paired with bilingual Tamil & English collaboration across Tamil Nadu’s Top 10 districts and cities.',
  },
  {
    title: 'Ethical SEO & Ad Transparency',
    description:
      'Never fake ranking promises, never fabricated testimonials—only verifiable technical work and clear enquiry tracking.',
  },
];

const aboutFaqs = [
  {
    question: 'What makes VelloreMedia different from freelance developers or metro agencies?',
    answer:
      'Freelancers often cover only one piece (either design or ads), while metro agencies charge high retainers. VelloreMedia delivers websites, custom software, mobile apps, SEO, Reels editing, and paid ads together at accessible starting prices.',
  },
  {
    question: 'How does VelloreMedia work with clients in Chennai, Coimbatore, Madurai, or other Tamil Nadu districts?',
    answer:
      'We serve Vellore clients directly and collaborate seamlessly with businesses across Chennai, Kancheepuram, Thiruvallur, Salem, Coimbatore, Viluppuram, Tirunelveli, Madurai, and Trichy via video calls, staging previews, and WhatsApp updates.',
  },
  {
    question: 'How can I claim a Weekly Offer or get a custom quote?',
    answer:
      'Visit our Weekly Offers & Pricing page, select a package or individual service, and complete the Contact Us registration form to claim the offer benefits.',
  },
  {
    question: 'Do we keep full ownership of our website domain, code, and ad accounts?',
    answer:
      'Yes. You retain ownership of your domain, hosting, Google Ads, Meta Ads, and Analytics accounts with complete transparency.',
  },
];

const AboutConsolidatedSections = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: aboutFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <section className="py-[50px] md:py-[80px] lg:py-[100px]" aria-label="Process, Why Choose Us and FAQs">
      <JsonLd data={faqSchema} />
      <div className="main-container space-y-20">
        {/* Our Working Process */}
        <div className="space-y-10">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">Our Process</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2>How We Take Projects From Idea to Measurable Growth</h2>
            </RevealAnimation>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item, index) => (
              <RevealAnimation key={item.step} delay={0.15 + index * 0.1}>
                <div className="dark:bg-background-8 h-full space-y-3 rounded-[20px] bg-white p-7">
                  <span className="text-tagline-2 text-primary-500 font-medium">Step {item.step}</span>
                  <h3 className="text-heading-6">{item.title}</h3>
                  <p className="text-tagline-2">{item.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>

        {/* Why Choose VelloreMedia */}
        <div className="space-y-10">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-cyan">Why Choose VelloreMedia</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2>Built for Reliability, Affordability &amp; Long-Term Relationships</h2>
            </RevealAnimation>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {whyVelloreMedia.map((item, index) => (
              <RevealAnimation key={item.title} delay={0.15 + index * 0.1}>
                <div className="dark:bg-background-8 space-y-2 rounded-[20px] bg-white p-8">
                  <h3 className="text-heading-5">{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <LinkButton href="/services" className="btn btn-primary btn-md hover:btn-secondary">
              Explore Common Service Hub
            </LinkButton>
            <LinkButton href="/pricing" className="btn btn-white btn-md dark:btn-transparent hover:btn-secondary">
              View Weekly Offers
            </LinkButton>
          </div>
        </div>

        {/* Consolidated FAQs */}
        <div className="mx-auto max-w-[900px] space-y-8">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-yellow">Frequently Asked Questions</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2>Everything You Need to Know Before Starting</h2>
            </RevealAnimation>
          </div>
          <Accordion defaultValue="0" className="space-y-4">
            {aboutFaqs.map((faq, index) => (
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

export default AboutConsolidatedSections;
