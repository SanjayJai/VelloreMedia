import heroBg from '@public/images/ns-img-187.svg';
import heroBgDark from '@public/images/ns-img-dark-126.svg';
import Image from 'next/image';
import NumberAnimation from '../animation/NumberAnimation';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';
import HeroInteractiveStack from './HeroInteractiveStack';

const Hero = () => {
  return (
    <section className="overflow-hidden pt-[92px] pb-[64px]">
      <div className="mx-auto max-w-[1365px]">
        <div className="relative">
          {/* hero bg */}
          <figure className="pointer-events-none absolute -top-5 left-[50%] z-0 h-full w-full max-w-[1365px] translate-x-[-50%] overflow-hidden">
            <Image src={heroBg} alt="VelloreMedia ambient grid pattern" className="size-full object-cover dark:hidden" />
            <Image
              src={heroBgDark}
              alt="VelloreMedia ambient dark grid pattern"
              className="hidden size-full object-cover dark:inline-block"
            />
          </figure>
          <div className="main-container relative z-10">
            <div className="flex flex-col items-center justify-between gap-10 pt-2 pb-[48px] lg:flex-row lg:items-center lg:pt-[76px] xl:gap-6">
              {/* hero content */}
              <div className="w-full space-y-6 text-center md:text-left lg:max-w-[490px] lg:space-y-8 xl:max-w-[560px]">
                <div className="space-y-4">
                  <RevealAnimation delay={0.1}>
                    <span className="badge badge-green">Design. Develop. Grow Online.</span>
                  </RevealAnimation>
                  <RevealAnimation delay={0.2}>
                    <h1>Vellore Media Digital Solutions</h1>
                  </RevealAnimation>
                  <RevealAnimation delay={0.3}>
                    <p className="max-w-[58ch] leading-relaxed">
                      We help small businesses, institutions, and growing brands across Vellore and Tamil Nadu{' '}
                      <strong>design</strong> conversion-ready experiences, <strong>develop</strong> fast websites,
                      custom software, and mobile apps, and <strong>grow online</strong> through SEO, Reels, and paid
                      ads.
                    </p>
                  </RevealAnimation>
                </div>

                {/* Quick Agency Authority Highlights */}
                <RevealAnimation delay={0.35}>
                  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-start">
                    <span className="text-tagline-2 text-secondary dark:text-accent inline-flex items-center gap-1 font-medium whitespace-nowrap">
                      <NumberAnimation
                        number={11}
                        speed={1400}
                        interval={140}
                        rooms={2}
                        heightSpaceRatio={2.4}
                        className="inline-flex"
                      />
                      <span>+ Core Services</span>
                    </span>
                    <span className="text-tagline-2 text-secondary dark:text-accent font-medium whitespace-nowrap">
                      Web, Apps &amp; Growth Marketing
                    </span>
                    <span className="badge badge-primary-light">Weekly Growth Deals</span>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={0.4} className="w-full md:w-auto">
                  <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
                    <LinkButton
                      href="/contact-us"
                      className="btn btn-lg btn-primary hover:btn-secondary dark:hover:btn-accent w-[90%] sm:w-auto">
                      <span>Book Free Consultation</span>
                    </LinkButton>
                    <LinkButton
                      href="/services"
                      className="btn btn-lg btn-white dark:btn-transparent hover:btn-secondary w-[90%] sm:w-auto">
                      <span>Explore Services</span>
                    </LinkButton>
                  </div>
                </RevealAnimation>
              </div>

              {/* Right Side: Unified Large Transparent 3-Platform Interactive Stack */}
              <div className="relative flex w-full justify-center lg:max-w-[560px] lg:justify-end xl:max-w-[620px]">
                <RevealAnimation delay={0.3}>
                  <HeroInteractiveStack />
                </RevealAnimation>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
