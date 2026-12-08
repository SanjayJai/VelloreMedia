import { siteConfig } from '@/config/site';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';

const Content = () => {
  return (
    <section className="pb-16 lg:pb-20 xl:pb-28">
      <div className="main-container">
        <div className="mx-auto w-full max-w-[950px]">
          <RevealAnimation delay={0.1}>
            <div className="space-y-3 py-8">
              <h2 className="text-heading-4 font-normal">Publisher:</h2>
              <p>
                The{' '}
                <Link href="/" className="text-primary-500">
                  {siteConfig.domain}
                </Link>{' '}
                website is published by {siteConfig.legalName}. <br />
                Location: {siteConfig.contact.addressLine1 ?? siteConfig.contact.addressPlaceholder} <br />
                Registration: {siteConfig.legal.registrationNumber ?? siteConfig.legal.registrationPlaceholder} <br />
                Contact Email: {siteConfig.contact.email ?? siteConfig.contact.emailPlaceholder}
              </p>
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <div className="space-y-3 py-8">
              <h2 className="text-heading-4 font-normal">Director of Publication:</h2>
              <p>{siteConfig.legal.directorName ?? siteConfig.legal.directorPlaceholder}</p>
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <div className="space-y-3 py-8">
              <h2 className="text-heading-4 font-normal">Rights &amp; Ownership:</h2>
              <p>
                All original content, service documentation, brand assets, and software materials on{' '}
                <Link href="/" className="text-primary-500">
                  {siteConfig.domain}
                </Link>{' '}
                are owned by {siteConfig.brandName}. All rights reserved.
              </p>
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <div className="space-y-3 py-8">
              <h2 className="text-heading-4 font-normal">Development:</h2>
              <p>
                Designed and developed by {siteConfig.brandName}. <br />
                Website:{' '}
                <Link href="/" className="text-primary-500">
                  {siteConfig.domain}
                </Link>
              </p>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

Content.displayName = 'Content';
export default Content;
