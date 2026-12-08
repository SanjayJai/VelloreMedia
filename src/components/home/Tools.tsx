import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';

const capabilityCards = [
  {
    title: 'Website Development & E-Commerce',
    description:
      'Next.js, React, WordPress, and Laravel websites engineered for Core Web Vitals, mobile conversions, and Google visibility.',
    href: '/services/website-development',
    image: '/velloremedia/home/velloremedia-website-development-ecommerce-vellore.webp',
    badge: 'Web & E-Commerce',
  },
  {
    title: 'Custom Software & CRMs',
    description:
      'Tailored billing portals, inventory trackers, and workflow automation replacing manual spreadsheets.',
    href: '/services/custom-software-development',
    image: '/velloremedia/home/velloremedia-custom-software-crm-vellore.webp',
    badge: 'CRMs & Portals',
  },
  {
    title: 'Mobile App Development',
    description:
      'Android & iOS booking, ordering, and field-operations apps synced cleanly with your backend.',
    href: '/services/mobile-app-development',
    image: '/velloremedia/home/velloremedia-mobile-app-development-vellore.webp',
    badge: 'Android & iOS',
  },
  {
    title: 'Local SEO, Google Ads & Growth Analytics',
    description:
      'Search Console readiness, Local SEO, Google Search Ads, and transparent enquiry tracking across Vellore & Tamil Nadu.',
    href: '/services/seo-local-seo',
    image: '/velloremedia/home/velloremedia-local-seo-growth-analytics-tamil-nadu.webp',
    badge: 'SEO & Search Growth',
  },
];

const Tools = () => {
  return (
    <section className="py-[50px] md:py-[80px] lg:py-[100px]">
      <div className="main-container">
        <div className="space-y-[35px] md:space-y-[70px]">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-cyan">Engineering &amp; Growth</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2 id="tools-heading">Web, Software, Mobile Apps &amp; Search Growth</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="mx-auto max-w-[640px]">
                Built for small businesses launching online for the first time and established companies scaling across
                Tamil Nadu and India.
              </p>
            </RevealAnimation>
          </div>

          <div className="space-y-14">
            <div className="grid grid-cols-12 items-center justify-center gap-y-8 xl:gap-8">
              {capabilityCards.map((tool, index) => (
                <RevealAnimation key={tool.title} delay={0.2 + index * 0.1}>
                  <Link
                    href={tool.href}
                    className={`${index === 0 || index === 3 ? 'col-span-12 xl:col-span-8' : 'col-span-12 md:col-span-6 xl:col-span-4'} bg-background-2 dark:bg-background-5 hover:border-primary-500 block w-full space-y-6 rounded-[20px] border border-transparent p-8 transition-colors`}>
                    <div className="space-y-2">
                      <span className="badge badge-primary-light">{tool.badge}</span>
                      <h3 className="text-heading-5">{tool.title}</h3>
                      <p className="w-full max-w-[420px]">{tool.description}</p>
                    </div>
                    <figure className="from-primary-500/15 to-primary-700/10 overflow-hidden rounded-2xl bg-gradient-to-br p-1.5">
                      <Image
                        src={tool.image}
                        alt={`${tool.title} in Vellore and Tamil Nadu — VelloreMedia`}
                        width={800}
                        height={500}
                        loading={index === 0 ? 'eager' : undefined}
                        className="h-auto w-full rounded-xl object-cover"
                      />
                    </figure>
                  </Link>
                </RevealAnimation>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;
