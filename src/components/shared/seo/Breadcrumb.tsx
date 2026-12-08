import { siteConfig } from '@/config/site';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import JsonLd from './JsonLd';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  includeSchema?: boolean;
}

/**
 * Accessible breadcrumb trail styled with the template's typography tokens,
 * paired with Schema.org BreadcrumbList structured data.
 */
const Breadcrumb = ({ items, className, includeSchema = true }: BreadcrumbProps) => {
  const schemaItems = items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.label,
    ...(item.href ? { item: `${siteConfig.domain}${item.href}` } : {}),
  }));

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: schemaItems,
  };

  return (
    <>
      {includeSchema && <JsonLd data={breadcrumbSchema} />}
      <nav aria-label="Breadcrumb" className={cn('text-tagline-2', className)}>
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                {index > 0 && (
                  <span className="text-secondary/40 dark:text-accent/40" aria-hidden="true">
                    /
                  </span>
                )}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="text-secondary/60 hover:text-primary-500 dark:text-accent/60 dark:hover:text-primary-400 transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className="text-secondary dark:text-accent font-medium"
                    aria-current={isLast ? 'page' : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumb;
