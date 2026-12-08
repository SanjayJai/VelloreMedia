import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const Solutions = () => {
  return (
    <section className="bg-background-2 dark:bg-background-5 py-[50px] md:py-[80px] lg:py-[100px]">
      <div className="main-container">
        <div className="space-y-[35px] md:space-y-[70px]">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">Common Digital Agency · 11 Core Services</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2>Complete Digital Solutions Under One Roof</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="mx-auto max-w-[680px]">
                Affordable weekly-offer starter packages for small businesses and full-scale software, app, SEO, Reels,
                and paid media execution across Vellore and all 38 districts of Tamil Nadu.
              </p>
            </RevealAnimation>
          </div>
          <div className="space-y-14">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {SERVICE_CATALOG.map((service, index) => (
                <RevealAnimation key={service.slug} delay={0.15 + (index % 3) * 0.1}>
                  <div className="dark:bg-background-8 flex h-full w-full flex-col justify-between space-y-6 rounded-[20px] bg-white p-8">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`${service.icon} text-secondary dark:text-accent inline-block text-[48px]`} />
                        <span className="badge badge-gray-light">{service.category}</span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-heading-5">{service.title}</h3>
                        <p className="line-clamp-3 w-full">{service.summary}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <LinkButton
                        href={`/services/${service.slug}`}
                        className="btn btn-white hover:btn-primary btn-sm dark:btn-transparent">
                        Explore Service
                      </LinkButton>
                      <Link
                        href={service.velloreLandingSlug}
                        className="text-tagline-2 text-primary-500 font-medium hover:underline">
                        In Vellore →
                      </Link>
                    </div>
                  </div>
                </RevealAnimation>
              ))}
            </div>
            <RevealAnimation delay={0.5}>
              <div className="flex flex-wrap justify-center gap-4 text-center">
                <LinkButton
                  href="/services"
                  className="btn btn-primary btn-md hover:btn-secondary dark:hover:btn-accent w-[85%] md:w-auto">
                  Open Common Service Hub
                </LinkButton>
                <LinkButton
                  href="/pricing"
                  className="btn btn-white btn-md dark:btn-transparent hover:btn-secondary w-[85%] md:w-auto">
                  View Weekly Offers &amp; Packages
                </LinkButton>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
