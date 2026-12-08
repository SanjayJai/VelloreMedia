import gradient9 from '@public/images/ns-img-501.png';
import gradient32 from '@public/images/ns-img-520.png';
import gradient33 from '@public/images/ns-img-521.png';
import gradient34 from '@public/images/ns-img-522.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';
import StackCardItem from '../ui/stack-card/StackCardItem';
import StackCardWrapper from '../ui/stack-card/StackCardWrapper';

const GetStarted = () => {
  return (
    <section className="relative py-[50px] md:py-[80px] lg:py-[100px]" aria-label="Marketing and Growth Pillars">
      <div className="main-container">
        <div className="grid grid-cols-12 items-start gap-y-12 xl:gap-[60px]">
          <div className="col-span-12 lg:sticky lg:top-28 xl:col-span-6">
            <div className="space-y-7 text-center xl:text-left">
              <div className="space-y-3">
                <RevealAnimation delay={0.1}>
                  <span className="badge badge-yellow">Marketing, Reels &amp; SEO</span>
                </RevealAnimation>
                <RevealAnimation delay={0.2}>
                  <h2 className="mx-auto w-full xl:mx-0 xl:max-w-[629px]">
                    Creative Content &amp; Performance Marketing Built for Growth
                  </h2>
                </RevealAnimation>
                <RevealAnimation delay={0.3}>
                  <p className="xl:max-w-[544px]">
                    Combine SEO, Instagram Reels video editing, social media management, and targeted Google &amp; Meta
                    Ads into one accountable growth engine.
                  </p>
                </RevealAnimation>
              </div>
              <RevealAnimation delay={0.4}>
                <div className="w-full">
                  <LinkButton
                    href="/contact-us"
                    className="btn btn-primary btn-md hover:btn-secondary dark:hover:btn-accent w-[85%] md:w-auto">
                    Book a Marketing Strategy Call
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>
          </div>
          <div className="col-span-12 xl:col-span-6">
            <StackCardWrapper
              topOffset="13vh"
              gap="24px"
              initDelay={100}
              className="mx-auto max-w-[820px] xl:mx-0 xl:max-w-full">
              {/* Card one */}
              <StackCardItem>
                <div className="relative z-20 mx-auto flex w-full max-w-full items-center justify-center overflow-hidden rounded-[20px] p-2 sm:mx-0 sm:max-w-[465px]">
                  <figure className="pointer-events-none absolute top-[-66%] left-[-52%] z-[-1] w-[600px] rotate-[-41deg] select-none md:top-[-99%] md:-left-[103%] md:w-[900px] xl:w-[1050px]">
                    <Image src={gradient32} alt="Decorative card gradient" className="h-full w-full object-cover" />
                  </figure>
                  <figure className="space-y-6 rounded-xl bg-white p-8 dark:bg-black">
                    <figcaption className="space-y-2">
                      <h3 className="text-heading-5 text-secondary dark:text-accent">SEO &amp; Local Google Search</h3>
                      <p className="max-w-[290px]">
                        Technical SEO, Google Business Profile optimization, and Vellore &amp; Tamil Nadu search growth.
                      </p>
                    </figcaption>
                    <figure className="w-full max-w-[385px] overflow-hidden rounded-2xl">
                      <Image
                        src="/velloremedia/home/velloremedia-seo-local-google-search-vellore.jpg"
                        alt="SEO and local Google search visibility in Vellore and Tamil Nadu — VelloreMedia"
                        width={800}
                        height={500}
                        className="h-auto w-full object-cover"
                      />
                    </figure>
                  </figure>
                </div>
              </StackCardItem>

              {/* Card two */}
              <StackCardItem>
                <div className="relative z-20 flex w-full max-w-full items-center justify-center overflow-hidden rounded-[20px] p-2 sm:max-w-[465px]">
                  <figure className="pointer-events-none absolute top-[-76%] left-[-62%] z-[-1] w-[600px] rotate-[-41deg] select-none md:top-[-111%] md:left-[-103%] md:w-[900px] xl:w-[1050px]">
                    <Image src={gradient33} alt="Decorative card gradient" className="h-full w-full object-cover" />
                  </figure>
                  <figure className="space-y-6 rounded-xl bg-white p-8 dark:bg-black">
                    <figcaption className="space-y-2">
                      <h3 className="text-heading-5 text-secondary dark:text-accent">Instagram Reels &amp; Video Editing</h3>
                      <p className="max-w-[290px]">
                        Hook-driven short-form videos with Tamil &amp; English captions built for reach and ad performance.
                      </p>
                    </figcaption>
                    <div className="w-full max-w-[400px] overflow-hidden rounded-2xl">
                      <Image
                        src="/velloremedia/home/velloremedia-instagram-reels-editing-vellore.jpg"
                        alt="Instagram Reels and short-form video editing in Vellore — VelloreMedia"
                        width={800}
                        height={500}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </figure>
                </div>
              </StackCardItem>

              {/* Card three */}
              <StackCardItem>
                <div className="relative z-20 flex w-full max-w-full items-center justify-center overflow-hidden rounded-[20px] p-2 sm:max-w-[465px]">
                  <figure className="pointer-events-none absolute top-[-75%] left-[-65%] z-[-1] w-[600px] rotate-[-41deg] select-none md:top-[-111%] md:left-[-103%] md:w-[900px] xl:w-[1050px]">
                    <Image src={gradient34} alt="Decorative card gradient" className="h-full w-full object-cover" />
                  </figure>
                  <figure className="space-y-6 rounded-xl bg-white p-8 dark:bg-black">
                    <figcaption className="space-y-2">
                      <h3 className="text-heading-5 text-secondary dark:text-accent">Google Ads &amp; Meta Ads</h3>
                      <p className="max-w-[290px]">
                        Disciplined Search, YouTube, Instagram, and WhatsApp lead campaigns with conversion tracking.
                      </p>
                    </figcaption>
                    <div className="w-full max-w-[400px] overflow-hidden rounded-2xl">
                      <Image
                        src="/velloremedia/home/velloremedia-google-ads-meta-ads-vellore.jpg"
                        alt="Google Ads and Meta Ads management in Vellore and Tamil Nadu — VelloreMedia"
                        width={800}
                        height={500}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </figure>
                </div>
              </StackCardItem>

              {/* Card four */}
              <StackCardItem>
                <div className="relative z-20 flex w-full max-w-full items-center justify-center overflow-hidden rounded-[20px] p-2 sm:max-w-[465px]">
                  <figure className="pointer-events-none absolute top-[-66%] left-[-30%] z-[-1] w-[600px] rotate-[245deg] select-none max-[376px]:left-[-40%] md:top-[-97%] md:left-[-60%] md:w-[900px] lg:left-[-48%] xl:w-[1050px]">
                    <Image src={gradient9} alt="Decorative card gradient" className="h-full w-full object-cover" />
                  </figure>
                  <figure className="space-y-6 rounded-xl bg-white p-8 dark:bg-black">
                    <figcaption className="space-y-2">
                      <h3 className="text-heading-5 text-secondary dark:text-accent">Social Media &amp; Content Creation</h3>
                      <p className="max-w-[290px]">
                        Consistent monthly calendars, branded carousels, and Reels scripting tailored to your market.
                      </p>
                    </figcaption>
                    <div className="w-full max-w-[400px] overflow-hidden rounded-2xl">
                      <Image
                        src="/velloremedia/home/velloremedia-content-creation-vellore.jpg"
                        alt="Social media content creation and creative production in Vellore — VelloreMedia"
                        width={1200}
                        height={900}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </figure>
                </div>
              </StackCardItem>
            </StackCardWrapper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;
