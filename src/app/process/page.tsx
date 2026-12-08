import ProcessFaq from '@/components/process/ProcessFaq';
import ProcessStep from '@/components/process/ProcessStep';
import CTA from '@/components/shared/cta/CTA';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  ...generateMetadata(
    'Our Process — How VelloreMedia Designs, Develops & Scales Projects',
    'See how VelloreMedia takes your website, custom software, mobile app, SEO, or marketing campaign from discovery to launch and ongoing support.',
    '/about',
  ),
  robots: { index: false, follow: true },
};

const ProcessPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <ProcessStep />
      <ProcessFaq />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeText="Get started"
        badgeClass="!badge-yellow-v2"
        ctaHeading="Ready to start your project with"
        spanText="VelloreMedia?"
        description="Book a free discovery call for a clear milestone timeline and transparent quote."
        ctaBtnText="Book Consultation"
        btnClass="hover:btn-secondary dark:hover:btn-accent"
      />
    </main>
  );
};

export default ProcessPage;
