import { UpArrowIcon } from '@/icons';
import salesAssetImg from '@public/velloremedia/about/velloremedia-tamil-nadu-web-development-studio.jpg';
import visionSeoImg from '@public/velloremedia/about/velloremedia-vision-seo-digital-growth-vellore.jpg';
import featureImg from '@public/velloremedia/about/velloremedia-digital-agency-vellore-team.jpg';
import badgeImg from '@public/images/ns-img-66.svg';
import Image from 'next/image';
import NumberAnimation from '../animation/NumberAnimation';
import RevealAnimation from '../animation/RevealAnimation';
import Breadcrumb from '../shared/seo/Breadcrumb';

const Feature = () => {
  return (
    <section className="overflow-hidden pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-[88px] xl:pt-[180px] xl:pb-[100px]">
      <div className="main-container space-y-14 md:space-y-[70px]">
        <div className="space-y-4 text-center">
          <div className="flex justify-center">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'About Us' },
              ]}
            />
          </div>
          <RevealAnimation delay={0.2}>
            <span className="badge badge-cyan mb-2">Design. Develop. Digital Grow.</span>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <h1 className="xl:text-heading-1 mx-auto font-medium lg:max-w-[980px]">
              Built in Vellore to Help Indian Businesses Grow Online
            </h1>
          </RevealAnimation>
          <RevealAnimation delay={0.4}>
            <p className="mx-auto lg:max-w-[840px]">
              VelloreMedia brings website development, custom business software, mobile apps, SEO, Instagram Reels
              editing, and paid ads together under one accountable agency—priced transparently for startups, local
              businesses, and expanding companies.
            </p>
          </RevealAnimation>
        </div>

        <div className="flex flex-col-reverse items-start justify-around gap-x-4 gap-y-7 md:flex-row md:items-center lg:items-end 2xl:justify-evenly">
          <article
            aria-label="Feature supporting images"
            className="flex flex-row items-center space-y-[25px] max-md:justify-between max-md:gap-2 md:hidden md:flex-col lg:block">
            <RevealAnimation delay={0.4} duration={2.8} useSpring={true} direction="left">
              <figure className="shadow-5 max-h-[250px] max-w-[254px] overflow-hidden rounded-2xl">
                <Image
                  src={salesAssetImg}
                  className="shadow-5 block size-full object-cover"
                  alt="VelloreMedia Tamil Nadu web development studio"
                  loading="lazy"
                />
              </figure>
            </RevealAnimation>

            <RevealAnimation delay={0.5} duration={2.2} useSpring={true}>
              <figure className="shadow-2 max-h-[130px] max-w-[180px] overflow-hidden rounded-2xl border border-black/5 bg-white p-1.5 dark:border-white/10 dark:bg-black/30">
                <Image
                  src={visionSeoImg}
                  className="block size-full rounded-xl object-contain"
                  alt="VelloreMedia SEO and digital marketing growth capabilities"
                />
              </figure>
            </RevealAnimation>
          </article>

          <RevealAnimation delay={0.5} direction="up">
            <figure aria-label="Main agency visualization" className="max-h-[564px] max-w-[630px]">
              <Image
                src={featureImg}
                alt="VelloreMedia digital agency team and engineering overview in Vellore"
                loading="lazy"
                className="size-full rounded-3xl object-cover"
              />
            </figure>
          </RevealAnimation>

          <article className="space-y-[37px] max-md:w-full">
            <RevealAnimation delay={0.5} useSpring={true} duration={2.2}>
              <figure>
                <Image src={badgeImg} alt="Quality engineering badge" loading="lazy" />
              </figure>
            </RevealAnimation>

            <RevealAnimation delay={0.4} direction="right">
              <div className="bg-secondary dark:bg-accent flex h-auto w-full flex-col items-start gap-1 rounded-2xl p-4 md:h-[91px] md:w-[168px]">
                <h2 className="text-tagline-2 text-accent dark:text-secondary font-normal">Core Services</h2>
                <p className="text-heading-5 text-ns-green dark:text-secondary flex items-center justify-center gap-0.5 font-normal">
                  <NumberAnimation number={11} speed={1800} interval={150} rooms={2} heightSpaceRatio={2.6}>
                    11
                  </NumberAnimation>
                  +
                </p>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.6} direction="right">
              <div className="max-w-full min-w-full rounded-2xl bg-white p-6 md:max-w-[288px] md:min-w-[288px] dark:bg-black">
                <div className="text-left">
                  <span className="text-tagline-2 text-secondary dark:text-accent font-normal">
                    Tamil Nadu District Coverage
                  </span>
                  <p className="mt-2 mb-[24px] flex items-center text-[40px] leading-[1.2] font-normal">
                    <NumberAnimation number={38} speed={1800} interval={150} rooms={2} heightSpaceRatio={2.2} />
                  </p>
                </div>

                <div className="flex gap-3">
                  <div className="bg-background-4 dark:bg-background-9 flex-1 space-y-2 rounded-xl p-4 text-left">
                    <div className="text-tagline-2 text-secondary dark:text-accent flex items-center justify-start gap-2">
                      <span className="bg-ns-green flex size-[18px] items-center justify-center rounded-full p-1">
                        <UpArrowIcon className="dark:fill-background-5 size-[9px]" />
                      </span>
                      Tamil Nadu
                    </div>
                    <div className="dark:text-accent text-tagline-2 font-medium">All 38 Districts</div>
                  </div>
                </div>
              </div>
            </RevealAnimation>
          </article>
        </div>
      </div>
    </section>
  );
};

Feature.displayName = 'Feature';
export default Feature;
