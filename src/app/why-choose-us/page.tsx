import Counter from '@/components/why-choose-us/Counter';
import CTA from '@/components/why-choose-us/CTA';
import Feature from '@/components/why-choose-us/Feature';
import Hero from '@/components/why-choose-us/Hero';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  ...generateMetadata(
    'Why Choose VelloreMedia — Affordable, Transparent Digital Solutions',
    'Discover why startups, small businesses, and established companies in Vellore and Tamil Nadu choose VelloreMedia for web, software, mobile apps, SEO, and marketing.',
    '/about',
  ),
  robots: { index: false, follow: true },
};

const WhyChooseUsPage = () => {
  return (
    <main className="dark:bg-background-5 bg-white">
      <Hero />
      <Counter />
      <Feature />
      <CTA />
    </main>
  );
};

export default WhyChooseUsPage;
