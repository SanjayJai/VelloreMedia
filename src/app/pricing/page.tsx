import Faq from '@/components/pricing/Faq';
import Pricing from '@/components/pricing/Pricing';
import CTA from '@/components/shared/cta/CTA';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Weekly Growth Deals & Starter Packages — Web, Software, SEO & Reels | VelloreMedia',
  'Explore VelloreMedia’s Weekly Growth Deals and low-price starter packages for website development, custom software, mobile apps, SEO, Instagram Reels editing, and paid ads across Tamil Nadu.',
  '/pricing',
);

const PricingPage = () => {
  return (
    <main className="bg-background-1 dark:bg-background-6">
      <Pricing />
      <Faq />
      <CTA
        className="dark:bg-background-7 bg-accent"
        badgeText="Claim Weekly Growth Deal"
        badgeClass="!badge-cyan"
        ctaHeading="Register your enquiry to lock in"
        spanText="weekly growth deal benefits"
        description="Select a starter package or request an individual quote—no hidden fees or long-term lock-ins."
        ctaBtnText="Register & Claim Deal"
        btnClass="btn-primary hover:btn-secondary dark:hover:btn-accent"
      />
    </main>
  );
};

export default PricingPage;
