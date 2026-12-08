import Marquee from 'react-fast-marquee';
import RevealAnimation from '../animation/RevealAnimation';

const techAndPlatformsRow1 = [
  'Next.js & React',
  'TypeScript',
  'WordPress & WooCommerce',
  'Laravel & Node.js',
  'Android & iOS Apps',
  'Tailwind CSS',
];

const techAndPlatformsRow2 = [
  'Google Search & Local SEO',
  'Google Business Profile',
  'Google Ads & YouTube',
  'Meta Ads (FB & IG)',
  'Instagram Reels Editing',
  'Google Search Console',
];

const Clients = () => {
  return (
    <section className="bg-background-2 dark:bg-background-5 py-[50px] md:py-[80px] lg:py-[100px]">
      <div className="main-container">
        <div className="space-y-12">
          <RevealAnimation delay={0.2}>
            <h2 id="trusted-businesses-heading" className="text-heading-5 md:text-heading-3 text-center">
              Technologies &amp; Marketing Ecosystems We Build On
            </h2>
          </RevealAnimation>
          <div className="space-y-6">
            <RevealAnimation delay={0.3}>
              <article className="relative mx-auto max-w-[1200px]">
                <div className="from-background-2 to-background-2/20 dark:to-background-5/20 dark:from-background-5 absolute top-0 left-0 z-40 h-full w-[8%] bg-gradient-to-r" />
                <div className="from-background-2 to-background-2/20 dark:to-background-5/20 dark:from-background-5 absolute top-0 right-0 z-40 h-full w-[8%] bg-gradient-to-l" />
                <Marquee pauseOnHover autoFill speed={38}>
                  <div className="flex items-center justify-center gap-5">
                    {techAndPlatformsRow1.map((item) => (
                      <div
                        key={item}
                        className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 first:ml-5 rounded-full border bg-white px-6 py-3">
                        <span className="text-tagline-1 text-secondary dark:text-accent font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </Marquee>
              </article>
            </RevealAnimation>

            <RevealAnimation delay={0.4}>
              <article className="relative mx-auto max-w-[1000px]">
                <div className="from-background-2 to-background-2/20 dark:to-background-5/20 dark:from-background-5 absolute top-0 left-0 z-40 h-full w-[6%] bg-gradient-to-r" />
                <div className="from-background-2 to-background-2/20 dark:to-background-5/20 dark:from-background-5 absolute top-0 right-0 z-40 h-full w-[6%] bg-gradient-to-l" />
                <Marquee pauseOnHover autoFill direction="right" speed={38}>
                  <div className="flex items-center justify-center gap-5">
                    {techAndPlatformsRow2.map((item) => (
                      <div
                        key={item}
                        className="dark:bg-background-8 border-stroke-2 dark:border-stroke-7 first:ml-5 rounded-full border bg-white px-6 py-3">
                        <span className="text-tagline-1 text-secondary dark:text-accent font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </Marquee>
              </article>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
