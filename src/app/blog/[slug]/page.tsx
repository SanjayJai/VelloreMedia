import BlogContent from '@/components/blog-details/BlogContent';
import CTA from '@/components/shared/cta/CTA';
import JsonLd from '@/components/shared/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { generateMetadata as createPageMetadata } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import type { Metadata } from 'next';

export const dynamicParams = false;

export async function generateStaticParams() {
  const blogs = getMarkDownData('src/data/blogs');
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blogContent = getMarkDownContent('src/data/blogs/', slug);
  const title = (blogContent.data.title as string) || 'Blog Article';
  const description = (blogContent.data.description as string) || siteConfig.description;
  const image = (blogContent.data.thumbnail as string) || undefined;

  return createPageMetadata(`${title} | VelloreMedia`, description, `/blog/${slug}`, image);
}

const BlogDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const blogContent = getMarkDownContent('src/data/blogs/', slug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blogContent.data.title,
    description: blogContent.data.description,
    url: `${siteConfig.domain}/blog/${slug}`,
    author: {
      '@type': 'Organization',
      name: siteConfig.brandName,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: siteConfig.domain,
    },
  };

  return (
    <main className="bg-background-3 dark:bg-background-7">
      <JsonLd data={articleSchema} />
      <BlogContent blog={blogContent} />
      <CTA
        className="dark:bg-background-7 bg-white"
        badgeClass="!badge-yellow-v2"
        badgeText="Get started"
        ctaHeading="Ready to put this guide into action with VelloreMedia?"
        description="Book a consultation for website development, SEO, Instagram Reels, or custom software."
        ctaBtnText="Book Consultation"
      />
    </main>
  );
};

export default BlogDetailPage;
