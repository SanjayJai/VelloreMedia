import RevealAnimation from '../animation/RevealAnimation';
import Breadcrumb from '../shared/seo/Breadcrumb';

const Hero = () => {
  return (
    <section className="xl:pt-[170px] lg:pt-[140px] pt-[120px] xl:pb-20 lg:pb-16 pb-12">
      <div className="main-container">
        <div className="space-y-4 text-center">
          <div className="flex justify-center">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Why Choose Us' },
              ]}
            />
          </div>
          <RevealAnimation delay={0.1}>
            <span className="badge badge-green">Why VelloreMedia</span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h1 className="mx-auto max-w-[820px] font-medium">
              Practical engineering, transparent pricing, and honest growth.
            </h1>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <p className="mx-auto max-w-[660px]">
              Built for small businesses and growing companies that want dependable digital delivery without inflated
              retainers or empty ranking promises.
            </p>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

Hero.displayName = 'Hero';
export default Hero;
