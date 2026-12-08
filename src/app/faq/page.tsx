import Contact from '@/components/faq/Contact';
import FaqTab from '@/components/faq/FaqTab';
import CTA from '@/components/shared/cta/CTA';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  ...generateMetadata(
    'Frequently Asked Questions — Web, Software, SEO & Pricing | VelloreMedia',
    'Answers to common questions about VelloreMedia website development, custom software, mobile apps, SEO timelines, Instagram Reels editing, and starting packages.',
    '/about',
  ),
  robots: { index: false, follow: true },
};

const FAQPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <FaqTab />
      <Contact />
      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="!badge-cyan"
        badgeText="Get Started"
        ctaHeading="Still have questions for"
        spanText="VelloreMedia?"
        description="Reach out via our Contact page for clear answers on scope, timelines, and pricing."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Contact Us"
      />
    </main>
  );
};

export default FAQPage;
