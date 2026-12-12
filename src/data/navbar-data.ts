import { MobileMenuGroup } from '@/components/shared/mobile-menu/MobileMenu';
import { FooterOneData } from '@/interface';

export const mobileMenuData: MobileMenuGroup[] = [
  {
    id: 'main',
    title: 'Explore VelloreMedia',
    submenu: [
      { id: 'home', label: 'Home', href: '/' },
      { id: 'services-hub', label: 'All Services (Hub)', href: '/services' },
      { id: 'about-us', label: 'About Us', href: '/about' },
      { id: 'our-work', label: 'Our Work', href: '/work' },
      { id: 'weekly-offers', label: 'Weekly Growth Deals & Pricing', href: '/pricing' },
      { id: 'blog', label: 'Guides & Blog', href: '/blog' },
      { id: 'college-projects', label: 'College & IEEE Projects ↗', href: 'https://projects.velloremedia.in' },
      { id: 'contact-us', label: 'Contact Us', href: '/contact-us' },
    ],
  },
  {
    id: 'services',
    title: 'Core Services',
    submenu: [
      { id: 'website-development', label: 'Website Development', href: '/services/website-development' },
      { id: 'software-development', label: 'Custom Software Development', href: '/services/custom-software-development' },
      { id: 'mobile-app-development', label: 'Mobile App Development', href: '/services/mobile-app-development' },
      { id: 'digital-marketing', label: 'Digital Marketing', href: '/services/digital-marketing' },
      { id: 'seo-services', label: 'SEO & Local SEO', href: '/services/seo-services' },
      { id: 'social-media-marketing', label: 'Social Media Marketing', href: '/services/social-media-marketing' },
      { id: 'instagram-video-editing', label: 'Instagram Reels & Video Editing', href: '/services/instagram-video-editing' },
      { id: 'google-ads', label: 'Google Ads Management', href: '/services/google-ads-management' },
      { id: 'meta-ads', label: 'Meta Ads Management', href: '/services/meta-ads-management' },
      { id: 'content-creation', label: 'Social Media Content Creation', href: '/services/social-media-content-creation' },
      { id: 'digital-consulting', label: 'Business Growth Consulting', href: '/services/digital-consulting' },
    ],
  },
  {
    id: 'legal',
    title: 'Policies',
    submenu: [
      { id: 'privacy-policy', label: 'Privacy Policy', href: '/privacy-policy' },
      { id: 'terms-conditions', label: 'Terms & Conditions', href: '/terms-conditions' },
      { id: 'refund-policy', label: 'Refund Policy', href: '/refund-policy' },
      { id: 'legal-notice', label: 'Legal Notice', href: '/legal' },
    ],
  },
];

export const footerData: FooterOneData[] = [
  {
    title: 'Services',
    links: [
      { label: 'Service Hub', href: '/services' },
      { label: 'Website Development', href: '/services/website-development' },
      { label: 'Custom Software', href: '/services/custom-software-development' },
      { label: 'Mobile App Development', href: '/services/mobile-app-development' },
      { label: 'SEO & Digital Marketing', href: '/services/digital-marketing' },
      { label: 'Reels & Paid Ads', href: '/services/instagram-video-editing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Our Work', href: '/work' },
      { label: 'Weekly Growth Deals', href: '/pricing' },
      { label: 'Guides & Blog', href: '/blog' },
      { label: 'Contact Us', href: '/contact-us' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-conditions' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Legal Notice', href: '/legal' },
    ],
  },
];
