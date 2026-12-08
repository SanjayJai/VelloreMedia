import Blog from '@/components/home/Blog';
import CTA from '@/components/home/CTA';
import Clients from '@/components/home/Clients';
import TrustedPartnersSection from '@/components/shared/TrustedPartnersSection';
import DownloadApp from '@/components/home/DownloadApp';
import GetStarted from '@/components/home/GetStarted';
import Hero from '@/components/home/Hero';
import IndustriesAndFaq from '@/components/home/IndustriesAndFaq';
import MeetOurTeam from '@/components/home/MeetOurTeam';
import Solutions from '@/components/home/Solutions';
import Steps from '@/components/home/Steps';
import Tools from '@/components/home/Tools';
import JsonLd from '@/components/shared/seo/JsonLd';
import { buildLocalBusinessSchema } from '@/config/site';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'VelloreMedia — Web, Software, Mobile App & Digital Marketing Agency in Vellore',
  'Design. Develop. Digital Grow. VelloreMedia delivers affordable website development, custom software, mobile apps, SEO, Instagram Reels editing, Google Ads & Meta Ads in Vellore, Tamil Nadu & India.',
  '/',
);

const HomePage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={buildLocalBusinessSchema(['Vellore', 'Tamil Nadu', 'India'])} />
      <Hero />
      <MeetOurTeam />
      <Solutions />
      <Tools />
      <GetStarted />
      <Clients />
      <TrustedPartnersSection cityName="Tamil Nadu" />
      <DownloadApp />
      <Steps />
      <IndustriesAndFaq />
      <Blog />
      <CTA />
    </main>
  );
};

export default HomePage;
