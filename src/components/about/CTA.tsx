import gradientImg from '@public/images/ns-img-499.png';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const CTA = () => {
  return (
    <section className="mx-auto max-w-[320px] py-[80px] min-[425px]:max-w-[350px] min-[475px]:max-w-[450px] sm:max-w-[600px] md:max-w-[700px] md:py-[100px] lg:max-w-[980px] xl:max-w-[1240px] 2xl:max-w-[1440px]">
      <RevealAnimation delay={0.1}>
        <div className="bg-secondary dark:bg-background-6 relative overflow-hidden rounded-[20px] sm:rounded-[32px]">
          <RevealAnimation delay={0.1} offset={200} direction="left">
            <figure className="pointer-events-none absolute -top-[100%] -left-[7%] size-[850px] rotate-[275deg] select-none sm:-top-[35%]">
              <Image src={gradientImg} alt="Decorative CTA gradient" className="w-[50%] sm:w-full" />
            </figure>
          </RevealAnimation>

          <RevealAnimation delay={0.1}>
            <div className={cn('relative z-10 p-10 min-[475px]:p-14 sm:p-20 lg:p-[100px]')}>
              <div className="mb-10 space-y-5 text-center sm:mb-14">
                <RevealAnimation delay={0.1}>
                  <span className={cn('badge', 'badge-yellow text-ns-yellow')}>Work With Us</span>
                </RevealAnimation>
                <div className="space-y-3">
                  <RevealAnimation delay={0.2}>
                    <h2 className={cn('font-normal text-white')}>
                      Ready to build a stronger digital foundation for your business?
                    </h2>
                  </RevealAnimation>
                  <RevealAnimation delay={0.3}>
                    <p className={cn('text-accent/70 mx-auto max-w-[600px]')}>
                      Transparent milestone pricing, clean modern engineering, and dependable support from VelloreMedia.
                    </p>
                  </RevealAnimation>
                </div>
              </div>

              <RevealAnimation delay={0.4}>
                <div className="flex flex-wrap justify-center gap-4">
                  <LinkButton
                    href="/contact-us"
                    className="btn btn-primary hover:btn-accent btn-md w-full border-0 md:w-auto">
                    <span>Book Free Consultation</span>
                  </LinkButton>
                  <LinkButton
                    href="/pricing"
                    className="btn btn-white hover:btn-primary btn-md w-full border-0 md:w-auto">
                    <span>View Starting Packages</span>
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>
          </RevealAnimation>
        </div>
      </RevealAnimation>
    </section>
  );
};

CTA.displayName = 'CTA';
export default CTA;
