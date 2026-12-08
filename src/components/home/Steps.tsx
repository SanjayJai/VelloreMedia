'use client';
import { useProgressStepsAnimation } from '@/hooks/useProgressStepsAnimation';
import RevealAnimation from '../animation/RevealAnimation';

const stepItems = [
  {
    stepNumber: '01',
    title: 'Discovery & Transparent Scope',
    description:
      'We understand your business goals, target market in Vellore/Tamil Nadu/India, and confirm an honest milestone budget.',
    progressWidth: '25%',
  },
  {
    stepNumber: '02',
    title: 'Design, Build & Content Production',
    description:
      'Our team crafts your responsive website, custom software, mobile app, SEO structure, and Instagram Reels creatives.',
    progressWidth: '0%',
  },
  {
    stepNumber: '03',
    title: 'Launch, Campaigns & Ongoing Growth',
    description:
      'We deploy cleanly, verify Search Console & analytics tracking, and scale leads through SEO, Google Ads & Meta Ads.',
    progressWidth: '0%',
  },
];

const Steps = () => {
  const { ref } = useProgressStepsAnimation({
    delay: 0.5,
    duration: 2,
    delayBetweenSteps: 2,
    triggerOnScroll: true,
  });
  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
      <div className="main-container mb-10 space-y-3 text-center">
        <RevealAnimation delay={0.1}>
          <span className="badge badge-green">How We Work</span>
        </RevealAnimation>
        <RevealAnimation delay={0.2}>
          <h2>A Simple, Transparent Agency Process</h2>
        </RevealAnimation>
      </div>
      <div ref={ref} className="main-container progress-container grid grid-cols-1 gap-8 md:grid-cols-3">
        {stepItems.map((step, index) => (
          <RevealAnimation key={step.stepNumber} delay={0.2 + index * 0.2}>
            <div className="flex flex-col space-y-3">
              <div className="bg-stroke-2 dark:bg-stroke-6 relative h-[2px] w-full">
                <div className={`progress-line absolute w-[${step.progressWidth}] bg-ns-green top-0 left-0 h-full`} />
              </div>
              <p className="text-tagline-2 text-primary-500">{step.stepNumber}</p>
              <div className="space-y-1">
                <h3 className="text-heading-5">{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          </RevealAnimation>
        ))}
      </div>
    </section>
  );
};

export default Steps;
