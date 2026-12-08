import CaseStudy from '@/components/case-study/CaseStudy';
import CTA from '@/components/shared/cta/CTA';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  ...generateMetadata(
    'Case Studies & Project Execution Blueprint | VelloreMedia',
    'See how VelloreMedia approaches website development, custom software, mobile apps, SEO, and paid media execution for businesses in Vellore and Tamil Nadu.',
    '/work',
  ),
  robots: { index: false, follow: true },
};

const CaseStudyPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <CaseStudy />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="!badge-yellow-v2"
        badgeText="Get started"
        ctaHeading="Want to discuss a similar build with"
        spanText="VelloreMedia?"
        description="Book a free discovery call for a transparent scope, timeline, and starting budget."
        ctaBtnText="Book Consultation"
        btnClass="hover:btn-secondary dark:hover:btn-accent"
      />
    </main>
  );
};
CaseStudyPage.displayName = 'CaseStudyPage';
export default CaseStudyPage;
