import AboutConsolidatedSections from '@/components/about/AboutConsolidatedSections';
import TrustedPartnersSection from '@/components/shared/TrustedPartnersSection';
import AboutMap from '@/components/about/AboutMap';
import CTA from '@/components/about/CTA';
import Feature from '@/components/about/Feature';
import Innovation from '@/components/about/Innovation';
import OurMission from '@/components/about/OurMission';
import OurVision from '@/components/about/OurVision';
import JsonLd from '@/components/shared/seo/JsonLd';
import { buildLocalBusinessSchema, buildOrganizationSchema } from '@/config/site';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'About VelloreMedia — Process, Values & Digital Solutions Across Tamil Nadu',
  'Learn about VelloreMedia (Design. Develop. Digital Grow.), our transparent working process, why businesses across Vellore and all 38 Tamil Nadu districts trust us, and common FAQs.',
  '/about',
);

const AboutPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-5">
      <JsonLd data={[buildOrganizationSchema(), buildLocalBusinessSchema(['Vellore', 'Tamil Nadu'])]} />
      <Feature />
      <OurMission />
      <OurVision />
      <Innovation />
      <AboutConsolidatedSections />
      <TrustedPartnersSection cityName="Vellore & Tamil Nadu" />
      <AboutMap />
      <CTA />
    </main>
  );
};

export default AboutPage;
