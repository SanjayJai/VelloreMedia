'use client';
import {
  ExploreCompanyIcon,
  ExplorePricingAndAccountIcon,
  ExploreProductIcon,
  ExploreResourcesIcon,
} from '@/icons/menu-icon';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';
import type { ComponentType } from 'react';
import HoverBgTransform from '../hover-bg-transform';

type ExploreItem = {
  label: string;
  href: string;
};

type ExploreSection = {
  title: string;
  items: ExploreItem[];
  cta: {
    href: string;
    icon: ComponentType;
    title: string;
    description: string;
  };
};

const exploreSections: ExploreSection[] = [
  {
    title: 'Web & Software',
    items: [
      { label: 'Website Development', href: '/services/website-development' },
      { label: 'Software Development', href: '/services/custom-software-development' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development' },
      { label: 'Digital Consulting', href: '/services/digital-consulting' },
    ],
    cta: {
      href: '/services',
      icon: ExploreProductIcon,
      title: 'Common Service Hub',
      description: 'Browse all 11 services & Tamil Nadu coverage',
    },
  },
  {
    title: 'SEO & Marketing',
    items: [
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
      { label: 'SEO & Local SEO', href: '/services/seo-services' },
      { label: 'Social Media Marketing', href: '/services/social-media-marketing' },
      { label: 'Content Creation', href: '/services/social-media-content-creation' },
    ],
    cta: {
      href: '/seo-company-in-vellore',
      icon: ExploreResourcesIcon,
      title: 'Tamil Nadu SEO Growth',
      description: 'Local & statewide organic search strategy',
    },
  },
  {
    title: 'Video & Paid Ads',
    items: [
      { label: 'Instagram Reels Editing', href: '/services/instagram-video-editing' },
      { label: 'Google Ads Management', href: '/services/google-ads-management' },
      { label: 'Meta Ads Management', href: '/services/meta-ads-management' },
      { label: 'College & IEEE Projects ↗', href: 'https://projects.velloremedia.in' },
    ],
    cta: {
      href: '/pricing',
      icon: ExplorePricingAndAccountIcon,
      title: 'Weekly Growth Deals',
      description: 'View low-price starter packages & deals',
    },
  },
];

const ExploreMenu = ({
  menuDropdownId,
  setMenuDropdownId,
}: {
  menuDropdownId: string | null;
  setMenuDropdownId: (id: string | null) => void;
}) => {
  const handleClose = () => setMenuDropdownId(null);

  return (
    <div>
      <div
        className={cn(
          'pointer-events-none fixed top-full left-1/2 z-40 h-3 w-full -translate-x-1/2 bg-transparent opacity-0 lg:w-[1290px]',
          menuDropdownId === 'explore-mega-menu' ? '!pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <div
        id="explore-mega-menu"
        className={cn(
          'dark:bg-background-6 border-stroke-1/50 dark:border-background-7 pointer-events-none fixed top-full left-1/2 z-50 mt-2 w-full -translate-x-1/2 rounded-[20px] border bg-white px-6 pt-3 pb-6 opacity-0 transition-all duration-300 lg:w-[1290px]',
          menuDropdownId === 'explore-mega-menu'
            ? '!pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2.5 opacity-0',
        )}>
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          {exploreSections.map(({ title, items, cta }) => (
            <div className="col-span-3" key={title}>
              <div className="flex h-full flex-col">
                <p className="text-tagline-2 text-secondary/60 dark:text-accent/60 p-3 font-medium">{title}</p>
                <ul className="my-6">
                  {items.map(({ label, href }) => (
                    <li key={label}>
                      <Link href={href} onClick={handleClose} className="group relative block p-3">
                        <HoverBgTransform className="group-hover:opacity-100" />
                        <span className="text-tagline-1 text-secondary dark:text-accent relative z-10 font-normal">
                          {label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={cta.href}
                  onClick={handleClose}
                  className="border-stroke-1 dark:border-stroke-7 hover:border-secondary/30 dark:hover:border-stroke-8 shadow-14 mt-auto flex items-start gap-2 rounded-xl border p-3 transition-all duration-300">
                  <div className="border-stroke-1 dark:border-stroke-7 mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg border p-1">
                    <cta.icon />
                  </div>
                  <div>
                    <p className="text-tagline-1 text-secondary dark:text-accent font-normal">{cta.title}</p>
                    <p className="text-tagline-2 text-secondary/80 dark:text-accent/80 font-normal">
                      {cta.description}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          ))}

          {/* 4th Column: VelloreMedia Generated Agency Preview + Weekly Deal CTA */}
          <div className="col-span-3">
            <div className="flex h-full flex-col justify-between gap-4">
              <Link
                href="/services"
                onClick={handleClose}
                className="group border-stroke-1 dark:border-stroke-7 bg-background-3 dark:bg-background-8 block overflow-hidden rounded-2xl border p-3 transition-all duration-300 hover:border-primary-500">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src="/images/velloremedia/hero-agency.jpg"
                    alt="VelloreMedia web, software, mobile app, SEO and Reels agency in Tamil Nadu"
                    width={640}
                    height={420}
                    className="h-[155px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 space-y-1">
                  <span className="text-primary-500 text-[10px] font-semibold tracking-wider uppercase">
                    VelloreMedia Studio
                  </span>
                  <p className="text-tagline-1 text-secondary dark:text-accent font-semibold">
                    Design. Develop. Digitally Grow.
                  </p>
                  <p className="text-tagline-3 text-secondary/70 dark:text-accent/70 line-clamp-2">
                    Full-stack digital execution across Vellore and Tamil Nadu&apos;s Top 10 districts.
                  </p>
                </div>
              </Link>

              <Link
                href="/contact-us?offer=weekly-offer"
                onClick={handleClose}
                className="border-stroke-1 dark:border-stroke-7 hover:border-secondary/30 dark:hover:border-stroke-8 shadow-14 mt-auto flex items-start gap-2 rounded-xl border p-3 transition-all duration-300">
                <div className="border-stroke-1 dark:border-stroke-7 mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg border p-1">
                  <ExploreCompanyIcon />
                </div>
                <div>
                  <p className="text-tagline-1 text-secondary dark:text-accent font-normal">Claim Weekly Growth Deal</p>
                  <p className="text-tagline-2 text-secondary/80 dark:text-accent/80 font-normal">
                    Register your enquiry for starter benefits
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ExploreMenu.displayName = 'ExploreMenu';
export default ExploreMenu;
