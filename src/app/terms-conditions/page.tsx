import CTA from '@/components/shared/cta/CTA';
import TermsConditionContent from '@/components/terms-conditions/TermsConditionContent';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Terms & Conditions | VelloreMedia',
  'Terms and conditions governing website usage, project milestones, and digital services from VelloreMedia.',
  '/terms-conditions',
);

const TermsConditionsPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <TermsConditionContent />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="badge-yellow-v2"
        badgeText="Get Started"
        ctaHeading="Questions about project terms with VelloreMedia?"
        description="Contact our team for clear milestone agreements and service terms."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Contact Us"
      />
    </main>
  );
};

export default TermsConditionsPage;
