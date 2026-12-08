import Content from '@/components/legal-notice/Content';
import Hero from '@/components/legal-notice/Hero';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Legal Notice — Publisher & Ownership | VelloreMedia',
  'Publisher, rights, and ownership information for VelloreMedia (velloremedia.in).',
  '/legal',
);

const LegalPage = () => {
  return (
    <main className="dark:bg-background-7 bg-white">
      <Hero />
      <Content />
    </main>
  );
};
export default LegalPage;
