import RevealAnimation from '@/components/animation/RevealAnimation';
import WebsitePreviewGrid from '@/components/shared/WebsitePreviewGrid';
import CTA from '@/components/shared/cta/CTA';
import Breadcrumb from '@/components/shared/seo/Breadcrumb';
import LinkButton from '@/components/ui/button/LinkButton';
import { getShowcaseProjectImages } from '@/lib/city-images';
import { generateMetadata } from '@/utils/generateMetaData';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = generateMetadata(
  'Our Work & Solution Blueprints — Web, Apps, Software & Marketing | VelloreMedia',
  'Explore VelloreMedia capability blueprints across website development, custom CRM/billing software, Android & iOS mobile apps, Local SEO, Instagram Reels editing, and Google & Meta Ads.',
  '/work',
);

const capabilityShowcases = [
  {
    category: 'Website Development · Solution Blueprint',
    title: 'High-Speed Business & E-Commerce Web Platforms',
    image: '/velloremedia/work/velloremedia-showcase-project-01.png',
    imageAlt: 'High-speed business website and lead capture platform in Vellore by VelloreMedia',
    summary:
      'Next.js and React multi-page websites built for mobile Core Web Vitals, WhatsApp lead routing, structured Schema.org JSON-LD, and scalable Tamil Nadu city & district SEO architecture.',
    deliverables: [
      'Responsive UI matching your brand & product hierarchy',
      'Clean URL structure, canonical tags, and segmented XML sitemaps',
      'Instant WhatsApp & enquiry form lead routing',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'WordPress', 'Laravel', 'Tailwind CSS'],
    serviceHref: '/services/website-development',
    velloreHref: '/web-development-company-in-vellore',
  },
  {
    category: 'Custom Software · Solution Blueprint',
    title: 'Multi-Branch CRM, Billing & Inventory Portals',
    image: '/velloremedia/work/velloremedia-showcase-cms-portal.png',
    imageAlt: 'Custom CRM, billing and school management ERP software by VelloreMedia',
    summary:
      'Role-based internal business software replacing disconnected spreadsheets with clean lead pipelines, quotation generation, invoice tracking, and branch-level visibility.',
    deliverables: [
      'Role-based staff and admin dashboards',
      'Automated quotation, billing & stock tracking workflows',
      'Secure REST APIs and relational database architecture',
    ],
    stack: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'REST APIs'],
    serviceHref: '/services/custom-software-development',
    velloreHref: '/software-development-company-in-vellore',
  },
  {
    category: 'Mobile App · Solution Blueprint',
    title: 'Cross-Platform Android & iOS Booking & Service Apps',
    image: '/velloremedia/services/mobile-app-development-velloremedia.webp',
    imageAlt: 'Cross-platform Android and iOS mobile app development by VelloreMedia Tamil Nadu',
    summary:
      'Unified Android & iOS customer and field-operations apps supporting appointment bookings, live status notifications, and real-time sync with your web dashboard.',
    deliverables: [
      'Mobile-native UX flows for Android & iOS',
      'Push notifications and authenticated user portals',
      'Google Play Store & Apple App Store release readiness',
    ],
    stack: ['React Native', 'Flutter', 'Android', 'iOS', 'Push Notifications'],
    serviceHref: '/services/mobile-app-development',
    velloreHref: '/mobile-app-development-company-in-vellore',
  },
  {
    category: 'SEO, Reels & Paid Ads · Solution Blueprint',
    title: 'Local Search + Instagram Reels + Google & Meta Lead Funnels',
    image: '/velloremedia/services/digital-marketing-velloremedia.webp',
    imageAlt: 'Local SEO, Instagram Reels editing and Google & Meta Ads growth campaigns by VelloreMedia',
    summary:
      'Coordinated Google Business Profile optimization, bilingual Tamil & English Reels editing, and geo-fenced Google Search & Meta campaigns across Vellore and Tamil Nadu.',
    deliverables: [
      'Technical SEO & Google Business Profile alignment',
      'Hook-driven vertical Reels with English & Tamil subtitles',
      'Call, WhatsApp & form conversion tracking in Analytics & Ads',
    ],
    stack: ['Local SEO', 'Instagram Reels', 'Google Ads', 'Meta Ads', 'Search Console'],
    serviceHref: '/services/digital-marketing',
    velloreHref: '/digital-marketing-agency-in-vellore',
  },
];

const WorkPage = () => {
  return (
    <main className="bg-background-3 dark:bg-background-7">
      <section className="pt-32 pb-16 sm:pt-36 md:pt-42 lg:pb-24 xl:pt-[180px]">
        <div className="main-container space-y-14">
          <div className="space-y-5">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Our Work' },
              ]}
            />
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">Portfolio &amp; Architecture Showcase</span>
            </RevealAnimation>
            <RevealAnimation delay={0.15}>
              <h1 className="max-w-[900px]">Our Work &amp; Solution Blueprints</h1>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="max-w-[780px]">
                VelloreMedia publishes verified client case studies only with explicit client approval—never invented
                logos or fabricated numbers. Explore the exact engineering, SEO, and creative architectures we build
                for small businesses and growing brands across Vellore and Tamil Nadu.
              </p>
            </RevealAnimation>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="badge badge-primary-light">Live UI Website Previews</span>
              <h2 className="text-heading-4">Realistic Website &amp; Application Architecture Previews</h2>
              <p className="max-w-[700px]">
                Clean, conversion-focused layouts showing how we structure booking portals, retail storefronts, custom CRMs, and coaching lead websites.
              </p>
            </div>
            <WebsitePreviewGrid />
          </div>

          <div className="space-y-5">
            <div className="space-y-1">
              <span className="badge badge-cyan">Live Project Gallery</span>
              <h2 className="text-heading-4">Showcase Projects &amp; Delivered Interfaces</h2>
              <p className="max-w-[700px]">
                Visual snapshots of web platforms, hospitality showcases, custom CMS portals, and school ERP systems built by VelloreMedia.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {getShowcaseProjectImages('Vellore & Tamil Nadu', 'Web, Software & Digital Growth').map((shot) => (
                <figure
                  key={shot.src}
                  className="dark:bg-background-8 group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10">
                  <div className="bg-background-3 dark:bg-background-9 overflow-hidden">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={720}
                      height={480}
                      className="h-[200px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="space-y-1.5 p-4">
                    <span className="text-primary-500 text-[10px] font-semibold tracking-wider uppercase">
                      {shot.category}
                    </span>
                    <p className="text-tagline-2 text-secondary dark:text-accent font-semibold">
                      {shot.label}
                    </p>
                    <p className="text-tagline-3 text-secondary/70 dark:text-accent/70 line-clamp-2">
                      {shot.description}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {capabilityShowcases.map((item, index) => (
              <RevealAnimation key={item.title} delay={0.2 + (index % 2) * 0.1}>
                <div className="dark:bg-background-8 flex h-full flex-col justify-between space-y-6 rounded-[20px] border border-black/5 bg-white p-6 sm:p-8 dark:border-white/10">
                  <div className="space-y-4">
                    <figure className="overflow-hidden rounded-2xl">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        width={900}
                        height={540}
                        className="h-[230px] w-full rounded-xl object-cover"
                      />
                    </figure>
                    <span className="badge badge-primary-light">{item.category}</span>
                    <h2 className="text-heading-5">{item.title}</h2>
                    <p>{item.summary}</p>
                    <ul className="space-y-2 pt-1">
                      {item.deliverables.map((del) => (
                        <li key={del} className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex gap-2">
                          <span className="text-primary-500 font-bold">✓</span>
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.stack.map((tag) => (
                        <span key={tag} className="badge badge-gray-light">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={item.serviceHref}
                      className="btn btn-white btn-sm dark:btn-transparent hover:btn-primary">
                      Explore Service
                    </Link>
                    <Link href={item.velloreHref} className="btn btn-primary btn-sm hover:btn-secondary">
                      Vellore Solutions
                    </Link>
                  </div>
                </div>
              </RevealAnimation>
            ))}
          </div>

          <div className="dark:bg-background-8 flex flex-col items-start justify-between gap-6 rounded-[20px] bg-white p-8 md:flex-row md:items-center">
            <div className="space-y-2">
              <h2 className="text-heading-5">Want to see live walkthroughs &amp; claim a Weekly Offer?</h2>
              <p>
                Book a discovery walkthrough or select a low-price starter package to register your enquiry.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <LinkButton href="/pricing" className="btn btn-white btn-md dark:btn-transparent">
                View Weekly Offers
              </LinkButton>
              <LinkButton href="/contact-us?offer=weekly-offer" className="btn btn-primary btn-md hover:btn-secondary">
                Claim Offer &amp; Book Call
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      <CTA
        className="dark:bg-background-6 bg-white"
        badgeClass="badge-green"
        badgeText="Start Your Build"
        ctaHeading="Build your next website, app, or campaign with"
        spanText="VelloreMedia"
        description="Transparent milestones, genuine starter pricing, and dedicated support across Tamil Nadu."
        btnClass="hover:btn-secondary dark:hover:btn-accent"
        ctaBtnText="Claim Weekly Offer"
      />
    </main>
  );
};

export default WorkPage;
