import {
  CORE_PRICING_PLANS,
  LAUNCH_RATE_CARD,
  PAYMENT_MILESTONES,
  PRICING_COMPARISON_ROWS,
  PRICING_CONDITIONS,
  SERVICE_PACKAGE_CATEGORIES,
} from '@/data/pricing/velloremedia-pricing';
import { CheckIcon } from '@/icons';
import { cn } from '@/utils/cn';
import gradientImg from '@public/images/ns-img-496.png';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import Breadcrumb from '../shared/seo/Breadcrumb';
import WeeklyOfferQuickSelector from './WeeklyOfferQuickSelector';

const Pricing = () => {
  return (
    <RevealAnimation delay={0.1}>
      <section className="pt-32 pb-20 sm:pt-36 md:pt-42 md:pb-[100px] lg:pb-[120px] xl:pt-[180px]">
        <div className="bg-background-1 mx-auto w-full max-w-[1440px] space-y-[60px] rounded-2xl px-5 py-[70px] md:px-6 lg:px-10 xl:px-16 dark:bg-black">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex justify-center">
              <Breadcrumb
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Weekly Growth Deals & Pricing' },
                ]}
              />
            </div>
            <RevealAnimation delay={0.15}>
              <span className="badge badge-primary">Weekly Growth Deals · Transparent Launch Pricing</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h1>Weekly Growth Deals &amp; VelloreMedia Launch Pricing</h1>
            </RevealAnimation>
            <RevealAnimation delay={0.25}>
              <p>
                Transparent introductory pricing built for small businesses, startups, and expanding companies across
                Vellore and Tamil Nadu. Pick a Weekly Growth Deal or claim a coupon code below—our team will contact
                you within 30 minutes.
              </p>
            </RevealAnimation>
          </div>

          {/* Interactive Quote & Weekly Offer Selector */}
          <WeeklyOfferQuickSelector />

          {/* 3-Tier Weekly Growth Deals + Package-Specific Scope */}
          <div className="grid grid-cols-12 gap-y-8">
            <RevealAnimation delay={0.3}>
              <div className="col-span-12 md:col-span-6 xl:col-span-3">
                <div>
                  <div className="hidden h-[360px] w-[290px] xl:block" />
                  <div className="space-y-[10px]">
                    <h2 className="text-heading-6">Package-Specific Scope</h2>
                    <ul>
                      {PRICING_COMPARISON_ROWS.map((feature) => (
                        <li key={feature.id} className="border-b-stroke-4 dark:border-stroke-7 h-14 border-b px-0 py-4">
                          <p className="text-secondary/70 dark:text-accent/70 text-tagline-2 font-normal">
                            {feature.label}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </RevealAnimation>

            {CORE_PRICING_PLANS.map((plan) => {
              const isHighlight = plan.variant === 'highlight';

              return (
                <RevealAnimation key={plan.id} delay={plan.delay}>
                  <div className="col-span-12 md:col-span-6 xl:col-span-3">
                    <div>
                      {isHighlight ? (
                        <div className="relative z-10 px-3">
                          <div className="bg-secondary relative overflow-hidden rounded-[20px] px-6 py-8">
                            <div className="pointer-events-none absolute -top-28 -right-20 z-20 h-full w-full">
                              <Image src={gradientImg} alt="Decorative pricing highlight backdrop" />
                            </div>
                            <div className="relative z-30 space-y-5">
                              <div>
                                <p className="text-tagline-2 text-ns-green mb-1.5 font-medium">{plan.badge}</p>
                                <p className="text-tagline-1 text-accent/85 mb-1 font-medium">{plan.title}</p>
                                <h3 className="text-heading-5 text-accent font-semibold">{plan.priceLabel}</h3>
                                <p className="text-tagline-2 text-accent/75 mt-2">{plan.description}</p>
                                <ul className="mt-3 space-y-1 text-xs text-accent/85">
                                  {plan.includedItems.map((inc) => (
                                    <li key={inc}>• {inc}</li>
                                  ))}
                                </ul>
                                <p className="text-tagline-3 text-ns-yellow mt-3 font-medium">{plan.weeklyBenefit}</p>
                              </div>
                              <Link
                                href={plan.ctaHref}
                                className="btn btn-md btn-primary hover:btn-white dark:hover:btn-accent w-full first-letter:uppercase before:content-none">
                                {plan.ctaText}
                              </Link>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="px-3">
                          <div className="bg-background-3 dark:bg-background-8 space-y-5 rounded-[20px] px-6 py-8">
                            <div>
                              <p className="text-tagline-2 text-primary-500 mb-1.5 font-medium">{plan.badge}</p>
                              <p className="text-tagline-1 text-secondary dark:text-accent mb-1 font-medium">
                                {plan.title}
                              </p>
                              <h3 className="text-heading-5 text-secondary dark:text-accent font-semibold">
                                {plan.priceLabel}
                              </h3>
                              <p className="text-tagline-2 text-secondary/70 dark:text-accent/70 mt-2">
                                {plan.description}
                              </p>
                              <ul className="text-secondary/80 dark:text-accent/80 mt-3 space-y-1 text-xs">
                                {plan.includedItems.map((inc) => (
                                  <li key={inc}>• {inc}</li>
                                ))}
                              </ul>
                              <p className="text-tagline-3 text-primary-500 mt-3 font-medium">{plan.weeklyBenefit}</p>
                            </div>
                            <Link
                              href={plan.ctaHref}
                              className="btn btn-md btn-white hover:btn-primary dark:btn-white-dark w-full first-letter:uppercase before:content-none">
                              {plan.ctaText}
                            </Link>
                          </div>
                        </div>
                      )}

                      <div className="mt-6 px-3">
                        <ul>
                          {PRICING_COMPARISON_ROWS.map((feature) => {
                            const included = feature.availability[plan.id];
                            return (
                              <li
                                key={`${plan.id}-${feature.id}`}
                                className="border-b-stroke-4 dark:border-stroke-7 flex h-14 items-center justify-between border-b px-2 py-4 xl:justify-center">
                                <span className="text-tagline-2 text-secondary/70 dark:text-accent/70 xl:hidden">
                                  {feature.label}
                                </span>
                                {included ? (
                                  <span
                                    className={cn(
                                      'bg-secondary dark:bg-accent flex size-5 items-center justify-center rounded-full',
                                    )}>
                                    <CheckIcon className="dark:fill-secondary fill-white" />
                                  </span>
                                ) : (
                                  <span className="text-secondary/40 dark:text-accent/40 text-sm">—</span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                </RevealAnimation>
              );
            })}
          </div>

          {/* 6 Core Display Package Cards */}
          <div className="space-y-12 pt-6">
            {SERVICE_PACKAGE_CATEGORIES.map((category) => (
              <div key={category.id} className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-heading-4">{category.title}</h2>
                  <p>{category.subtitle}</p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {category.packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="bg-background-3 dark:bg-background-8 flex flex-col justify-between space-y-6 rounded-[20px] p-7">
                      <div className="space-y-3">
                        <span className="badge badge-yellow">Weekly Offer Eligible</span>
                        <h3 className="text-heading-5">{pkg.name}</h3>
                        <div>
                          <p className="text-heading-5 text-primary-500 font-semibold">{pkg.startingPrice}</p>
                          {pkg.priceNote && (
                            <p className="text-tagline-3 text-secondary/65 dark:text-accent/65 mt-0.5">
                              {pkg.priceNote}
                            </p>
                          )}
                        </div>
                        <p className="text-tagline-3 text-secondary dark:text-accent font-medium">
                          {pkg.weeklyOfferNote}
                        </p>
                        <p className="text-tagline-2">{pkg.summary}</p>
                        <ul className="space-y-2 pt-2">
                          {pkg.highlights.map((hl) => (
                            <li key={hl} className="text-tagline-2 text-secondary/80 dark:text-accent/80 flex gap-2">
                              <span className="text-primary-500 font-bold">✓</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href={`/contact-us?offer=weekly-offer&package=${encodeURIComponent(pkg.name)}&service=${pkg.serviceSlug}&coupon=VELLORE15`}
                          className="btn btn-primary btn-sm hover:btn-secondary">
                          Claim Offer &amp; Register
                        </Link>
                        <Link
                          href={`/services/${pkg.serviceSlug}`}
                          className="btn btn-white dark:btn-transparent btn-sm">
                          Service Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Complete Service Rate Card */}
          <div className="space-y-6 pt-4">
            <div className="space-y-2">
              <span className="badge badge-cyan">Complete Rate Card</span>
              <h2 className="text-heading-4">Full VelloreMedia Launch Price List</h2>
              <p className="max-w-[760px]">
                Introductory pricing designed to be accessible for local businesses across Vellore and Tamil Nadu while
                maintaining clean code and dependable support.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {LAUNCH_RATE_CARD.map((group) => (
                <div
                  key={group.id}
                  className="bg-background-3 dark:bg-background-8 flex flex-col justify-between rounded-[20px] border border-black/5 p-6 dark:border-white/10">
                  <div className="space-y-4">
                    <h3 className="text-heading-6">{group.title}</h3>
                    <ul className="divide-y divide-black/5 dark:divide-white/10">
                      {group.items.map((item) => (
                        <li key={item.service} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                          <span className="text-secondary/80 dark:text-accent/80">{item.service}</span>
                          <span className="text-primary-500 shrink-0 font-semibold">{item.price}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {group.note && (
                    <p className="text-tagline-3 text-secondary/65 dark:text-accent/65 mt-4 border-t border-black/5 pt-3 dark:border-white/10">
                      {group.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Payment Milestones & Important Pricing Conditions */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="bg-background-3 dark:bg-background-8 space-y-4 rounded-[20px] p-7 lg:col-span-5">
              <span className="badge badge-green">Suggested Payment Structure</span>
              <h2 className="text-heading-5">Clear 50 / 40 / 10 Milestone Billing</h2>
              <div className="space-y-3 pt-1">
                {PAYMENT_MILESTONES.map((m) => (
                  <div
                    key={m.step}
                    className="dark:bg-background-9 rounded-xl border border-black/5 bg-white p-4 dark:border-white/10">
                    <p className="text-tagline-1 text-primary-500 font-semibold">{m.step}</p>
                    <p className="text-tagline-2 text-secondary/75 dark:text-accent/75 mt-0.5">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-background-3 dark:bg-background-8 space-y-4 rounded-[20px] p-7 lg:col-span-7">
              <span className="badge badge-yellow">Transparency &amp; Terms</span>
              <h2 className="text-heading-5">Important Pricing Conditions</h2>
              <ol className="space-y-2.5 text-sm">
                {PRICING_CONDITIONS.map((cond, idx) => (
                  <li key={cond} className="text-secondary/80 dark:text-accent/80 flex gap-2.5">
                    <span className="text-primary-500 font-semibold">{idx + 1}.</span>
                    <span>{cond}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default Pricing;
