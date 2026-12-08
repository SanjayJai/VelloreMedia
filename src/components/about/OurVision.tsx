import heroImageImg from '@public/images/ns-img-124.png';
import avatar1Img from '@public/velloremedia/about/velloremedia-vision-web-engineering-vellore.jpg';
import avatar2Img from '@public/velloremedia/about/velloremedia-vision-mobile-software-tamil-nadu.jpg';
import avatar3Img from '@public/velloremedia/about/velloremedia-vision-seo-digital-growth-vellore.jpg';
import heroImageDarkImg from '@public/images/ns-img-dark-93.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';

const OurVision = () => {
  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
      <div className="main-container space-y-16 md:space-y-[100px]">
        <div className="space-y-3 text-center">
          <RevealAnimation delay={0.2}>
            <span className="badge badge-cyan mb-5">Our vision</span>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <h2>Motivated by Intent, steered by insight</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="mx-auto max-w-[806px]">
              Every great journey begins with a clear purpose—and it&apos;s that sense of intent that drives everything
              we do. But purpose alone isn&apos;t enough. To truly make meaningful progress, we combine our motivation
              with sharp
            </p>
          </RevealAnimation>
        </div>
        {/*  */}
        <div className="grid grid-cols-12 gap-y-14 xl:gap-x-24">
          <div className="col-span-12 xl:col-span-8">
            <RevealAnimation delay={0.5}>
              <figure className="mx-auto overflow-hidden rounded-4xl lg:min-h-[424px] lg:max-w-[780px]">
                <Image src={heroImageImg} alt="hero image" className="block w-full dark:hidden" />
                <Image src={heroImageDarkImg} alt="hero image" className="hidden w-full dark:block" />
              </figure>
            </RevealAnimation>
          </div>
          <div className="col-span-12 xl:col-span-4">
            <div className="relative h-full w-full gap-4 max-[400px]:flex-wrap max-[400px]:justify-start max-lg:flex max-lg:justify-between">
              <RevealAnimation delay={0.6}>
                <figure className="size-[148px] overflow-hidden rounded-2xl border border-black/5 bg-white p-2 shadow-sm lg:absolute lg:top-0 lg:left-11 dark:border-white/10">
                  <Image
                    src={avatar1Img}
                    alt="VelloreMedia web engineering vision in Vellore"
                    className="h-full w-full object-contain"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.7}>
                <figure className="size-[148px] overflow-hidden rounded-2xl border border-black/5 bg-white p-2 shadow-sm lg:absolute lg:top-[41%] lg:right-[14%] dark:border-white/10">
                  <Image
                    src={avatar2Img}
                    alt="VelloreMedia mobile app and custom software vision in Tamil Nadu"
                    className="h-full w-full object-contain"
                  />
                </figure>
              </RevealAnimation>
              <RevealAnimation delay={0.8}>
                <figure className="size-[148px] overflow-hidden rounded-2xl border border-black/5 bg-white p-2 shadow-sm lg:absolute lg:-bottom-22 lg:left-96 xl:bottom-0 xl:left-0 dark:border-white/10">
                  <Image
                    src={avatar3Img}
                    alt="VelloreMedia SEO and digital marketing growth vision in Vellore"
                    className="h-full w-full object-contain"
                  />
                </figure>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

OurVision.displayName = 'OurVision';
export default OurVision;
