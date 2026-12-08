import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const UseCases = () => {
  const featuredGrowthServices = SERVICE_CATALOG.filter(
    (s) =>
      s.slug === 'seo-services' ||
      s.slug === 'instagram-video-editing' ||
      s.slug === 'google-ads-management',
  );

  return (
    <section className="bg-background-2 dark:bg-background-5 pt-[100px] pb-[100px] xl:pb-[160px]">
      <div className="main-container">
        <div className="mb-[70px] flex flex-col items-center justify-between gap-4 lg:flex-row lg:items-end lg:gap-0">
          <div className="flex-1 text-center lg:text-left">
            <div className="space-y-3">
              <RevealAnimation delay={0.1}>
                <span className="badge badge-green">Tamil Nadu Focus</span>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <h2 className="max-w-[560px]">Focused on Vellore &amp; Every District in Tamil Nadu</h2>
              </RevealAnimation>
            </div>
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div>
              <RevealAnimation delay={0.3}>
                <p className="mx-auto max-w-[540px] lg:mx-0">
                  From local storefront visibility in Vellore to multi-district Tamil Nadu campaigns, our services work
                  together as one affordable, transparent growth engine.
                </p>
              </RevealAnimation>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-y-14 lg:gap-8">
          {featuredGrowthServices.map((item, index) => (
            <RevealAnimation key={item.slug} delay={0.4 + index * 0.1}>
              <div className="col-span-12 lg:col-span-4">
                <div className="dark:bg-background-8 h-full space-y-6 rounded-[20px] bg-white p-8">
                  <div className="max-lg:text-center">
                    <span className={`${item.icon} text-secondary dark:text-accent text-[52px]`} />
                  </div>
                  <div className="space-y-2 text-center lg:text-left">
                    <h3 className="text-heading-5">{item.title}</h3>
                    <p className="mx-auto line-clamp-3 max-w-[337px] lg:mx-0">{item.summary}</p>
                  </div>
                  <div className="text-center lg:text-left">
                    <LinkButton
                      href={item.velloreLandingSlug}
                      className="btn btn-md btn-white hover:btn-primary dark:btn-transparent">
                      View Vellore Service
                    </LinkButton>
                  </div>
                </div>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

UseCases.displayName = 'UseCases';
export default UseCases;
