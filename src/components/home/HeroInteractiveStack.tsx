'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

type PlatformLayer = 'design' | 'develop' | 'grow';

interface LayerMeta {
  id: PlatformLayer;
  step: string;
  label: string;
  title: string;
  summary: string;
  href: string;
  tags: string[];
  image: string;
  alt: string;
  hitboxClass: string;
  calloutTopClass: string;
}

const PLATFORM_LAYERS: LayerMeta[] = [
  {
    id: 'design',
    step: '01',
    label: 'Design',
    title: 'Brand Identity & UI/UX Systems',
    summary:
      'Conversion-focused website design, brand visual systems, and creative social storytelling built to earn customer trust.',
    href: '/services/website-development',
    tags: ['UI/UX Design', 'Brand Identity'],
    image: '/images/hero/Design.png',
    alt: 'Creative UI/UX design, brand identity book, and visual studio platform by VelloreMedia',
    hitboxClass: 'top-0 h-[37%]',
    calloutTopClass: 'md:top-[6%]',
  },
  {
    id: 'develop',
    step: '02',
    label: 'Develop',
    title: 'Websites, Software & Mobile Apps',
    summary:
      'Fast Next.js & WordPress websites, custom CRMs, billing portals, and Android/iOS mobile applications engineered for scale.',
    href: '/services/custom-software-development',
    tags: ['Next.js & Laravel', 'Custom CRM', 'Apps'],
    image: '/images/hero/Develop.png',
    alt: 'Full-stack web development, database architecture, and mobile app platform by VelloreMedia',
    hitboxClass: 'top-[37%] h-[28%]',
    calloutTopClass: 'md:top-[38%]',
  },
  {
    id: 'grow',
    step: '03',
    label: 'Digital Growth',
    title: 'SEO, Reels & Performance Ads',
    summary:
      'Local & district SEO across Tamil Nadu, hook-driven Instagram Reels editing, Google Search Ads, and Meta lead funnels.',
    href: '/services/digital-marketing',
    tags: ['Local SEO', 'Reels', 'Google & Meta Ads'],
    image: '/images/hero/Grow.png',
    alt: 'SEO analytics, megaphone, and Instagram/YouTube/Google/Meta growth platform by VelloreMedia',
    hitboxClass: 'top-[65%] h-[35%]',
    calloutTopClass: 'md:top-[66%]',
  },
];

const HeroInteractiveStack = () => {
  const [activeLayer, setActiveLayer] = useState<PlatformLayer | null>(null);

  const getLayerVisualClass = (id: PlatformLayer) => {
    if (activeLayer === null) {
      return 'opacity-100 scale-100 translate-y-0 z-10';
    }
    if (activeLayer === id) {
      return 'opacity-100 scale-[1.03] -translate-y-1.5 drop-shadow-[0_18px_32px_rgba(37,99,235,0.28)] z-20';
    }
    return 'opacity-25 saturate-50 brightness-110 scale-[0.985] z-10';
  };

  const activeMeta = PLATFORM_LAYERS.find((item) => item.id === activeLayer) ?? null;

  return (
    <div
      onMouseLeave={() => setActiveLayer(null)}
      className="relative flex w-full flex-col items-center justify-end md:flex-row">
      {/* Wrapper anchored so desktop callout aligns accurately to the stack without overlapping it on mobile */}
      <div className="relative flex flex-col items-center">
        {/* Large Transparent 3-Layer Isometric Visual Stack */}
        <div className="relative aspect-[490/576] w-[290px] shrink-0 select-none sm:w-[370px] lg:w-[420px] xl:w-[475px]">
          {PLATFORM_LAYERS.map((layer) => (
            <div
              key={layer.id}
              className={`pointer-events-none absolute inset-0 transition-all duration-300 ease-out ${getLayerVisualClass(layer.id)}`}>
              <Image
                src={layer.image}
                alt={layer.alt}
                width={490}
                height={576}
                priority
                loading="eager"
                className="size-full object-contain"
              />
            </div>
          ))}

          {/* Glowing Animated Hover / Tap Hint Cue */}
          {activeLayer === null && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-1 z-30 flex items-center gap-1.5 sm:top-2 sm:-right-4 sm:gap-2">
              <svg
                viewBox="0 0 64 40"
                fill="none"
                className="text-primary-500 h-6 w-9 shrink-0 drop-shadow-[0_2px_8px_rgba(134,79,254,0.4)] sm:h-7 sm:w-11">
                <path
                  d="M58 8C42 4 24 11 10 29"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="4 4"
                />
                <path
                  d="M19 28L9 31L11 20"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="dark:bg-background-8/95 border-primary-500/45 flex items-center gap-2 rounded-full border bg-white/95 px-3 py-1 shadow-[0_0_20px_rgba(134,79,254,0.35)] backdrop-blur-md sm:px-3.5 sm:py-1.5">
                <span className="relative flex size-2.5">
                  <span className="bg-primary-500 absolute inline-flex size-full animate-ping rounded-full opacity-75" />
                  <span className="bg-primary-500 relative inline-flex size-2.5 rounded-full" />
                </span>
                <span className="text-tagline-3 text-secondary dark:text-accent font-semibold whitespace-nowrap md:hidden">
                  Tap a layer
                </span>
                <span className="text-tagline-3 text-secondary dark:text-accent hidden font-semibold whitespace-nowrap md:inline">
                  Hover a layer
                </span>
              </div>
            </div>
          )}

          {/* Interactive Hit Zones over Top (Design), Middle (Develop), Bottom (Digital Growth) */}
          {PLATFORM_LAYERS.map((layer) => (
            <button
              key={`hitbox-${layer.id}`}
              type="button"
              aria-label={`Explore ${layer.label}: ${layer.title}`}
              onMouseEnter={() => setActiveLayer(layer.id)}
              onFocus={() => setActiveLayer(layer.id)}
              onClick={() => setActiveLayer((prev) => (prev === layer.id ? null : layer.id))}
              className={`absolute inset-x-0 z-30 cursor-pointer bg-transparent focus:outline-none ${layer.hitboxClass}`}
            />
          ))}
        </div>

        {/* Mobile Quick Layer Pills (so tapping works effortlessly without covering artwork) */}
        <div className="mt-3 flex flex-wrap justify-center gap-2 md:hidden">
          {PLATFORM_LAYERS.map((layer) => {
            const isSelected = activeLayer === layer.id;
            return (
              <button
                key={`mobile-tab-${layer.id}`}
                type="button"
                onClick={() => setActiveLayer((prev) => (prev === layer.id ? null : layer.id))}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-primary-500 bg-primary-500 text-white shadow-sm'
                    : 'border-black/10 bg-white text-secondary dark:border-white/15 dark:bg-background-8 dark:text-accent'
                }`}>
                {layer.step} · {layer.label}
              </button>
            );
          })}
        </div>

        {/* Contextual Explanation Card: Below stack on mobile (no overlap!), floating left pointer on md+ desktop */}
        {activeMeta && (
          <div
            onMouseEnter={() => setActiveLayer(activeMeta.id)}
            className={`dark:bg-background-8/95 border-primary-500/40 relative z-50 mt-4 w-full max-w-[330px] rounded-2xl border bg-white p-4 shadow-xl backdrop-blur-md transition-all duration-200 md:absolute md:right-[calc(100%-20px)] md:mt-0 md:w-[255px] xl:w-[270px] dark:border-white/15 ${activeMeta.calloutTopClass}`}>
            {/* Pointer Arrow pointing right toward the active 3D tier on desktop */}
            <span
              className="border-primary-500/40 dark:border-white/15 dark:bg-background-8 hidden size-3 rotate-45 border-t border-r bg-white md:absolute md:top-5 md:-right-1.5 md:block"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="bg-primary-500 inline-flex size-6 items-center justify-center rounded-full text-[11px] font-bold text-white">
                  {activeMeta.step}
                </span>
                <span className="text-tagline-2 text-secondary dark:text-accent font-semibold">
                  {activeMeta.label}
                </span>
              </div>
              <Link
                href={activeMeta.href}
                className="text-primary-500 text-xs font-semibold hover:underline">
                Explore →
              </Link>
            </div>
            <p className="text-tagline-3 text-secondary dark:text-accent mt-2 font-semibold">
              {activeMeta.title}
            </p>
            <p className="text-tagline-3 text-secondary/75 dark:text-accent/75 mt-1 leading-snug">
              {activeMeta.summary}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {activeMeta.tags.map((tag) => (
                <span key={tag} className="badge badge-primary-light text-[10px]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroInteractiveStack;
