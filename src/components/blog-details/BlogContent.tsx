import matter from 'gray-matter';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import RevealAnimation from '../animation/RevealAnimation';
import Breadcrumb from '../shared/seo/Breadcrumb';
import ShareLink from './ShareLink';

const BlogContent = ({ blog }: { blog: matter.GrayMatterFile<string> }) => {
  const title = (blog.data.title as string) || 'VelloreMedia Article';
  const author = (blog.data.author as string) || 'VelloreMedia Team';
  const category = (blog.data.tag as string) || 'insights';
  const tags = Array.isArray(blog.data.tags) ? (blog.data.tags as string[]) : [];

  return (
    <section className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[160px]">
      <div className="main-container">
        <div className="mx-auto max-w-[1209px] space-y-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: title },
            ]}
          />
          <RevealAnimation delay={0.1}>
            <div className="flex flex-wrap items-center gap-2">
              <Link href={`/blog?category=${encodeURIComponent(category.toLowerCase())}`} className="badge badge-primary">
                {category}
              </Link>
              {tags.map((tagItem) => (
                <Link
                  key={tagItem}
                  href={`/blog?tag=${encodeURIComponent(tagItem.toLowerCase())}`}
                  className="badge badge-primary-light hover:opacity-85">
                  #{tagItem}
                </Link>
              ))}
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.15}>
            <h1 className="max-w-[920px]">{title}</h1>
          </RevealAnimation>
          <div className="flex items-center gap-3">
            <RevealAnimation delay={0.2}>
              <figure className="size-12 overflow-hidden rounded-full bg-[#ECEAED]">
                <Image
                  src={blog.data.authorImage as string | StaticImageData}
                  className="object-cover object-center"
                  alt={`${author} avatar`}
                  width={48}
                  height={48}
                  loading="lazy"
                />
              </figure>
            </RevealAnimation>
            <div>
              <RevealAnimation delay={0.3}>
                <p className="text-tagline-1 text-secondary dark:text-accent font-medium">{author}</p>
              </RevealAnimation>
              <RevealAnimation delay={0.4}>
                <time
                  dateTime={blog.data.publishDate}
                  className="text-tagline-2 text-secondary/60 dark:text-accent/60 flex items-center gap-2 font-normal">
                  {blog.data.publishDate} <span>•</span> {blog.data.readTime}
                </time>
              </RevealAnimation>
            </div>
          </div>
        </div>
        <RevealAnimation delay={0.4}>
          <figure className="my-10 max-w-full overflow-hidden rounded-lg md:my-[60px] md:rounded-4xl">
            <Image
              src={blog.data.thumbnail as string | StaticImageData}
              className="h-auto w-full object-cover object-center"
              alt={title}
              width={1200}
              height={700}
              unoptimized={typeof blog.data.thumbnail === 'string' && blog.data.thumbnail.endsWith('.svg')}
            />
          </figure>
        </RevealAnimation>

        <RevealAnimation delay={0.5}>
          <article className="details-body">
            <ReactMarkdown rehypePlugins={[[rehypeSlug]]}>{blog.content}</ReactMarkdown>
          </article>
        </RevealAnimation>
        {tags.length > 0 && (
          <div className="mx-auto mt-10 flex max-w-[1209px] flex-wrap items-center gap-2 border-t border-stroke-2 pt-6 dark:border-stroke-7">
            <span className="text-tagline-2 text-secondary dark:text-accent mr-2 font-medium">Article Tags:</span>
            {tags.map((tagItem) => (
              <Link
                key={tagItem}
                href={`/blog?tag=${encodeURIComponent(tagItem.toLowerCase())}`}
                className="badge badge-gray-light hover:bg-primary-500/15">
                #{tagItem}
              </Link>
            ))}
          </div>
        )}
        <ShareLink />
      </div>
    </section>
  );
};

export default BlogContent;
