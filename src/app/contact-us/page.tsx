import ContactInfo from '@/components/contact-page/ContactInfo';
import ContactMap from '@/components/contact-page/ContactMap';
import CTA from '@/components/shared/cta/CTA';
import JsonLd from '@/components/shared/seo/JsonLd';
import { buildLocalBusinessSchema } from '@/config/site';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Contact VelloreMedia — Web, Software & Digital Marketing in Vellore & Tamil Nadu',
  'Get in touch with VelloreMedia for affordable website development, custom software, mobile apps, SEO, Instagram Reels editing, Google Ads, and Meta Ads.',
  '/contact-us',
);

const ContactUsPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={buildLocalBusinessSchema(['Vellore', 'Tamil Nadu', 'India'])} />
      <ContactInfo />
      <ContactMap />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="badge-yellow-v2"
        badgeText="Get started"
        ctaBtnText="Explore Services"
        ctaHeading="Prefer to browse our 11 core services first?"
        description="See deliverables, FAQs, and configurable starting tiers across web, software, mobile apps, and marketing."
      />
    </main>
  );
};

export default ContactUsPage;
