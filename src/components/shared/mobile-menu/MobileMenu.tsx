'use client';
import { getWhatsappUrl } from '@/config/site';
import { useMobileMenuContext } from '@/context/MobileMenuContext';
import { cn } from '@/utils/cn';
import vmMark from '@public/images/shared/vm-mark.png';
import Image from 'next/image';
import Link from 'next/link';
import SocialChannelIcons from '../SocialChannelIcons';
import MenuCloseButton from './MenuCloseButton';
import MobileMenuItem from './MobileMenuItem';

export interface MobileMenuItem {
  id: string;
  label: string;
  href: string;
}

export interface MobileMenuGroup {
  id: string;
  title: string;
  submenu: MobileMenuItem[];
}

const MobileMenu = ({ menuData }: { menuData: MobileMenuGroup[] }) => {
  const { isOpen, closeMenu } = useMobileMenuContext();
  const whatsappUrl = getWhatsappUrl();

  return (
    <aside
      className={cn(
        'dark:bg-background-8 scroll-bar fixed top-0 right-0 z-[9999] h-screen w-full translate-x-full bg-white transition-all duration-300 sm:w-1/2 sm:rounded-l-3xl xl:hidden',
        isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0',
      )}>
      <div className="flex h-full flex-col justify-between p-5 sm:p-8 lg:p-9">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={closeMenu} className="inline-flex items-center gap-2.5">
              <span className="sr-only">VelloreMedia Home</span>
              <figure className="flex size-12 items-center justify-center">
                <Image
                  src={vmMark}
                  alt="VM — VelloreMedia Logo"
                  width={48}
                  height={48}
                  className="size-full object-contain"
                />
              </figure>
            </Link>
            <MenuCloseButton />
          </div>

          {/* menu items list */}
          <div className="scroll-bar mt-5 max-h-[55vh] w-full overflow-x-hidden overflow-y-auto pr-1">
            <p className="text-secondary dark:text-accent text-tagline-1 before:bg-stroke-4 dark:before:bg-stroke-6 relative mb-2 block font-normal before:absolute before:top-1/2 before:-right-16 before:h-px before:w-full before:-translate-y-1/2 before:content-['']">
              Menu
            </p>
            <ul className="space-y-2">
              {menuData.map((item) => (
                <MobileMenuItem key={item.id} id={item.id} title={item.title} hasSubmenu={item.submenu.length > 0}>
                  <ul>
                    {item?.submenu?.map((subItem) => (
                      <li key={subItem.id}>
                        <Link
                          href={subItem.href}
                          onClick={closeMenu}
                          className="text-tagline-1 text-secondary dark:text-accent ml-4 block py-2.5 text-left font-normal transition-all duration-200">
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </MobileMenuItem>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section: Quick Chat CTA + Social Media Icons */}
        <div className="border-t-stroke-2 dark:border-t-stroke-7 space-y-4 border-t pt-5">
          <div className="from-primary-500/12 to-primary-500/5 dark:from-primary-500/20 dark:to-background-9 space-y-3 rounded-2xl bg-gradient-to-br p-4">
            <div>
              <p className="text-tagline-2 text-secondary dark:text-accent font-semibold">
                Quick Chat &amp; Enquiry
              </p>
              <p className="text-tagline-3 text-secondary/70 dark:text-accent/70 mt-0.5">
                Start a project scope discussion or claim a Weekly Growth Deal.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/contact-us?offer=weekly-offer"
                onClick={closeMenu}
                className="btn btn-primary btn-sm flex-1 text-center">
                Quick Chat →
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="btn btn-white btn-sm flex-1 text-center">
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-tagline-3 text-secondary/70 dark:text-accent/70 font-medium">
              Connect on Social Media
            </p>
            <SocialChannelIcons onNavigate={closeMenu} />
          </div>
        </div>
      </div>
    </aside>
  );
};

MobileMenu.displayName = 'MobileMenu';
export default MobileMenu;
