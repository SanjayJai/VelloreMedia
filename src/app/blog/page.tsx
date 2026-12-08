import BlogListWrapper from '@/components/blog/BlogListWrapper';
import CTA from '@/components/shared/cta/CTA';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';

export const metadata: Metadata = generateMetadata(
  'Blog & Digital Growth Guides — Web, SEO & Marketing | VelloreMedia',
  'Practical guides from VelloreMedia covering website development, custom software, local SEO in Vellore & Tamil Nadu, Instagram Reels, and Google & Meta Ads.',
  '/blog',
);

const BlogPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-5">
      <BlogListWrapper />
      <CTA
        className="dark:bg-background-7 bg-white"
        badgeClass="!badge-yellow-v2"
        badgeText="Get started"
        ctaHeading="Need help applying these strategies to your business?"
        description="Speak with VelloreMedia for practical website, software, SEO, and marketing execution."
        ctaBtnText="Book Consultation"
      />
    </main>
  );
};

export default BlogPage;
