import PrivacyContent from '@/components/privacy/PrivacyContent';
import CTA from '@/components/shared/cta/CTA';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Privacy Policy | VelloreMedia',
  'Read how VelloreMedia handles enquiry information and website privacy across velloremedia.in.',
  '/privacy-policy',
);

const PrivacyPolicyPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <PrivacyContent />
      <CTA
        className="dark:bg-background-5 bg-white"
        badgeClass="badge-yellow-v2"
        badgeText="Get Started"
        ctaHeading="Have questions about our privacy practices?"
        description="Reach out via our Contact page and our team will respond clearly."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Contact Us"
      />
    </main>
  );
};

export default PrivacyPolicyPage;
