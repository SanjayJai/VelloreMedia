import RevealAnimation from '@/components/animation/RevealAnimation';
import SocialChannelIcons from '@/components/shared/SocialChannelIcons';
import { siteConfig } from '@/config/site';
import { footerLinks } from '@/data/footer-data';
import { cn } from '@/utils/cn';
import bgGradientImg from '@public/images/ns-img-524.png';
import velloreMediaLogoLight from '@public/images/shared/velloremedia-logo-light.png';
import velloreMediaLogo from '@public/images/shared/velloremedia-logo.png';
import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';
import FooterDivider from './FooterDivider';

const Footer = () => {
  const { ratingValue, reviewCount, reviewUrl, statusLabel } = siteConfig.googleProfile;
  const hasVerifiedRating = ratingValue !== null && reviewCount !== null;

  return (
    <footer className="dark:bg-background-8 relative overflow-hidden bg-white">
      <div className="main-container">
        <RevealAnimation delay={0.7} offset={100} direction="right">
          <figure
            className={cn(
              'pointer-events-none absolute top-[-237px] right-[-321px] !block size-[600px] rotate-[-38deg] overflow-hidden select-none md:top-[-485px] md:right-[-693px] md:size-[1220px]',
            )}>
            <Image src={bgGradientImg} alt="Decorative gradient background" className="h-full w-full object-cover" />
          </figure>
        </RevealAnimation>

        <div className="grid grid-cols-12 justify-between gap-x-0 gap-y-16 pt-16 pb-16 lg:gap-x-8 xl:gap-x-0 xl:pt-[100px]">
          <div className="col-span-12 lg:col-span-4">
            <RevealAnimation delay={0.3}>
              <div className="space-y-5 xl:max-w-[330px]">
                <Link href="/" className="inline-flex items-center">
                  <figure>
                    <Image
                      src={velloreMediaLogo}
                      alt={siteConfig.legalName}
                      width={260}
                      height={56}
                      className="h-12 w-auto object-contain sm:h-14 dark:hidden"
                    />
                    <Image
                      src={velloreMediaLogoLight}
                      alt={siteConfig.legalName}
                      width={260}
                      height={56}
                      className="hidden h-12 w-auto object-contain sm:h-14 dark:block"
                    />
                  </figure>
                </Link>
                <p className="text-secondary dark:text-accent font-medium">{siteConfig.tagline}</p>
                <p className="text-secondary/70 dark:text-accent/70 text-tagline-2">
                  Website development, custom software, mobile apps, SEO, Instagram Reels editing, and paid ads across
                  Vellore and Tamil Nadu&apos;s Top 10 business districts.
                </p>

                {/* Google Verified / Search Readiness Card */}
                <div className="bg-background-3 dark:bg-background-9 rounded-2xl border border-black/5 p-3.5 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white shadow-2xs"
                      aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="size-4">
                        <path
                          fill="#4285F4"
                          d="M23.52 12.27c0-.85-.08-1.67-.22-2.46H12v4.65h6.46a5.52 5.52 0 01-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.82z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0012 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.29 14.28A7.2 7.2 0 014.91 12c0-.79.14-1.56.38-2.28V6.61H1.28A12 12 0 000 12c0 1.94.46 3.77 1.28 5.39l4.01-3.11z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 001.28 6.61l4.01 3.11C6.23 6.88 8.88 4.77 12 4.77z"
                        />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 text-xs text-amber-400" aria-label="Google 5-star search profile">
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span className="text-secondary dark:text-accent ml-1 font-semibold">
                          {hasVerifiedRating ? `${ratingValue} (${reviewCount} reviews)` : 'Google Verified Ready'}
                        </span>
                      </div>
                      {reviewUrl ? (
                        <a
                          href={reviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-500 text-[11px] font-medium hover:underline">
                          Verified Google Business Profile →
                        </a>
                      ) : (
                        <p className="text-secondary/65 dark:text-accent/65 truncate text-[11px]">
                          {statusLabel} · Vellore, TN
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Social Media Icons Row */}
                <div className="space-y-2">
                  <p className="text-tagline-3 text-secondary/70 dark:text-accent/70 font-medium">
                    Connect With {siteConfig.brandName}
                  </p>
                  <SocialChannelIcons />
                </div>
              </div>
            </RevealAnimation>
          </div>
          <div className="col-span-12 grid grid-cols-12 gap-x-0 gap-y-8 lg:col-span-8">
            {footerLinks.map(({ title, links }, index) => (
              <div className="col-span-12 md:col-span-4" key={title}>
                <RevealAnimation delay={0.4 + index * 0.1}>
                  <div className="space-y-8">
                    <p className="sm:text-heading-6 text-tagline-1 text-secondary dark:text-accent font-normal">
                      {title}
                    </p>
                    <ul className="space-y-5">
                      {links.map(({ label, href }) => (
                        <li key={label}>
                          <Link href={href} className="footer-link-v2">
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealAnimation>
              </div>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden pt-6 pb-[60px] text-center">
          <FooterDivider className="bg-stroke-2 dark:bg-accent/5" />
          <RevealAnimation delay={0.7} offset={10} start="top 105%">
            <p className="text-secondary dark:text-accent/60">
              Copyright &copy; {siteConfig.legalName} ({siteConfig.brandName}) – {siteConfig.tagline}
            </p>
          </RevealAnimation>
        </div>
      </div>
      <ThemeToggle />
    </footer>
  );
};

Footer.displayName = 'Footer';
export default Footer;
