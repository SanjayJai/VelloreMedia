import RefundPolicyContent from '@/components/refund-policy/RefundPolicyContent';
import CTA from '@/components/shared/cta/CTA';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Refund & Cancellation Policy | VelloreMedia',
  'Read VelloreMedia’s milestone billing, cancellation, and refund policy for digital services.',
  '/refund-policy',
);

const RefundPolicyPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <RefundPolicyContent />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="badge-yellow-v2"
        badgeText="Get Started"
        ctaHeading="Need clarification on milestone billing?"
        description="Reach out via our Contact page before starting your project."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Contact Us"
      />
    </main>
  );
};

export default RefundPolicyPage;
