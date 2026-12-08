'use client';
import RevealAnimation from '@/components/animation/RevealAnimation';
import { MobileMenuProvider } from '@/context/MobileMenuContext';
import { mobileMenuData } from '@/data/navbar-data';
import { useNavbarScroll } from '@/hooks/useScrollHeader';
import { cn } from '@/utils/cn';
import velloreMediaLogoLight from '@public/images/shared/velloremedia-logo-light.png';
import velloreMediaLogo from '@public/images/shared/velloremedia-logo.png';
import vmMark from '@public/images/shared/vm-mark.png';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import MobileMenu from '../mobile-menu/MobileMenu';
import ExploreMenu from './ExploreMenu';
import MobileMenuButton from './MobileMenuButton';

const Navbar = () => {
  const { isScrolled } = useNavbarScroll(150);
  const [menuDropdownId, setMenuDropdownId] = useState<string | null>(null);

  const handleMenuHover = (dropdownId?: string | null) => {
    setMenuDropdownId(dropdownId || null);
  };

  return (
    <MobileMenuProvider>
      <header
        onMouseLeave={() => handleMenuHover(null)}
        className={cn(
          'lp:!max-w-[1290px] bg-background-2 dark:bg-background-6 fixed top-5 left-1/2 z-50 mx-auto w-full max-w-[350px] -translate-x-1/2 rounded-full transition-all duration-500 ease-in-out min-[425px]:max-w-[375px] min-[500px]:max-w-[450px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px]',
          isScrolled && 'top-2',
        )}>
        <RevealAnimation direction="up" offset={100} delay={0.1} instant>
          <div>
            <div className="bg-background-2 dark:bg-background-6 flex items-center justify-between rounded-full px-2.5 py-2.5 backdrop-blur-[25px] xl:py-0">
              <div>
                <Link href="/" className="inline-flex items-center">
                  <span className="sr-only">VelloreMedia Home</span>
                  <figure className="flex size-11 items-center justify-center sm:hidden">
                    <Image
                      src={vmMark}
                      alt="VM — VelloreMedia"
                      width={44}
                      height={44}
                      loading="eager"
                      className="size-full object-contain"
                    />
                  </figure>
                  <figure className="hidden sm:block">
                    <Image
                      src={velloreMediaLogo}
                      alt="VelloreMedia — Vellore Media Digital Solutions"
                      width={240}
                      height={52}
                      loading="eager"
                      className="h-11 w-auto object-contain lg:h-12 dark:hidden"
                    />
                    <Image
                      src={velloreMediaLogoLight}
                      alt="VelloreMedia — Vellore Media Digital Solutions"
                      width={240}
                      height={52}
                      loading="eager"
                      className="hidden h-11 w-auto object-contain lg:h-12 dark:block"
                    />
                  </figure>
                </Link>
              </div>
              <nav className="hidden items-center xl:flex" aria-label="Primary Navigation">
                <ul className="flex items-center">
                  <li className="py-2.5">
                    <Link
                      href="/"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200">
                      Home
                    </Link>
                  </li>
                  <li
                    onMouseEnter={() => handleMenuHover('explore-mega-menu')}
                    data-menu="explore-mega-menu"
                    className="group/nav-item relative cursor-pointer py-2.5">
                    <Link
                      href="/services"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200">
                      <span>Services</span>
                      <span className="block origin-center translate-y-px transition-all duration-300 group-hover/nav-item:rotate-180">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="size-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                        </svg>
                      </span>
                    </Link>
                    <ExploreMenu menuDropdownId={menuDropdownId} setMenuDropdownId={setMenuDropdownId} />
                  </li>
                  <li className="py-2.5">
                    <Link
                      href="/about"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200">
                      About
                    </Link>
                  </li>
                  <li className="py-2.5">
                    <Link
                      href="/work"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200">
                      Our Work
                    </Link>
                  </li>
                  <li className="py-2.5">
                    <Link
                      href="/blog"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200">
                      Blog
                    </Link>
                  </li>
                  <li className="py-2.5">
                    <Link
                      href="/contact-us"
                      className="hover:border-stroke-2 dark:hover:border-stroke-7 text-tagline-1 text-secondary/60 hover:text-secondary dark:text-accent/60 dark:hover:text-accent flex items-center gap-1 rounded-full border border-transparent px-4 py-2 font-normal transition-all duration-200">
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </nav>
              <div className="hidden items-center justify-center xl:flex">
                <Link href="/pricing" className="btn btn-md btn-primary hover:btn-white-dark dark:hover:btn-white">
                  <span>Weekly Deals</span>
                </Link>
              </div>
              <MobileMenuButton />
            </div>
          </div>
        </RevealAnimation>
      </header>
      <MobileMenu menuData={mobileMenuData} />
    </MobileMenuProvider>
  );
};

Navbar.displayName = 'Navbar';
export default Navbar;
