'use client';

import { SERVICE_CATALOG, type ServiceCatalogItem } from '@/data/services/service-catalog';
import { DEFAULT_POPUP_SETTINGS, type PopupSettings } from '@/lib/popup-defaults';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { FormEvent, useEffect, useMemo, useState } from 'react';

function detectServiceFromPath(pathname: string): ServiceCatalogItem | null {
  const lower = pathname.toLowerCase();
  if (lower.startsWith('/services/')) {
    const slug = lower.replace('/services/', '').split('/')[0];
    return SERVICE_CATALOG.find((svc) => svc.slug === slug) ?? null;
  }

  for (const svc of SERVICE_CATALOG) {
    const landingPrefix = svc.velloreLandingSlug.replace(/-in-vellore$/, '');
    if (lower.includes(landingPrefix) || lower.includes(svc.slug)) {
      return svc;
    }
  }

  if (lower.includes('seo')) {
    return SERVICE_CATALOG.find((s) => s.slug === 'seo-services') ?? null;
  }
  if (lower.includes('software')) {
    return SERVICE_CATALOG.find((s) => s.slug === 'custom-software-development') ?? null;
  }
  if (lower.includes('mobile-app')) {
    return SERVICE_CATALOG.find((s) => s.slug === 'mobile-app-development') ?? null;
  }
  if (lower.includes('reels') || lower.includes('video')) {
    return SERVICE_CATALOG.find((s) => s.slug === 'instagram-video-editing') ?? null;
  }
  if (lower.includes('google-ads')) {
    return SERVICE_CATALOG.find((s) => s.slug === 'google-ads-management') ?? null;
  }
  if (lower.includes('meta-ads')) {
    return SERVICE_CATALOG.find((s) => s.slug === 'meta-ads-management') ?? null;
  }
  if (lower.includes('web-development') || lower.includes('website')) {
    return SERVICE_CATALOG.find((s) => s.slug === 'website-development') ?? null;
  }

  return null;
}

const DISMISS_KEY = 'vm_popup_dismissed';

const GlobalOfferPopup = () => {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const isAdminRoute = pathname.toLowerCase().startsWith('/vm-admin');

  const detectedService = useMemo(() => detectServiceFromPath(pathname), [pathname]);

  const [settings, setSettings] = useState<PopupSettings>(DEFAULT_POPUP_SETTINGS);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Vellore');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    detectedService?.title ?? SERVICE_CATALOG[0]?.title ?? 'Website Development',
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (detectedService) {
      setSelectedServices([detectedService.title]);
    }
  }, [detectedService]);

  useEffect(() => {
    if (isAdminRoute) {
      return;
    }

    let cancelled = false;
    fetch('/api/popup-settings')
      .then((res) => res.json())
      .then((data: { ok?: boolean; settings?: PopupSettings }) => {
        if (!cancelled && data.ok && data.settings) {
          setSettings(data.settings);
        }
      })
      .catch(() => {
        // Use default settings silently if network/DB unavailable
      })
      .finally(() => {
        if (!cancelled) {
          setSettingsLoaded(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute || !settingsLoaded || !settings.enabled) {
      return;
    }

    const matchesPage =
      settings.showOnPages === 'all' ||
      (settings.showOnPages === 'home' && pathname === '/') ||
      (settings.showOnPages === 'marketing' &&
        (pathname === '/' ||
          pathname.startsWith('/services') ||
          pathname.startsWith('/pricing') ||
          pathname.includes('-in-')));

    if (!matchesPage) {
      return;
    }

    const alreadyDismissed =
      typeof window !== 'undefined' &&
      (localStorage.getItem(DISMISS_KEY) === '1' || sessionStorage.getItem(DISMISS_KEY) === '1');
    if (alreadyDismissed) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, Math.max(1, settings.delaySeconds) * 1000);

    return () => window.clearTimeout(timer);
  }, [isAdminRoute, pathname, settings, settingsLoaded]);

  if (isAdminRoute) {
    return null;
  }

  const markDismissed = () => {
    setIsOpen(false);
    if (typeof window !== 'undefined') {
      localStorage.setItem(DISMISS_KEY, '1');
      sessionStorage.setItem(DISMISS_KEY, '1');
    }
  };

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title],
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          location,
          interestedServices: selectedServices,
          sourceType: 'popup-coupon',
          sourcePage: pathname,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        couponCode?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not submit right now. Please try again.');
        return;
      }

      const finalCoupon = data.couponCode || settings.couponCode;
      const primaryServiceSlug = detectedService?.slug ?? SERVICE_CATALOG[0]?.slug ?? 'website-development';
      markDismissed();
      router.push(
        `/contact-us?offer=weekly-offer&service=${encodeURIComponent(primaryServiceSlug)}&coupon=${encodeURIComponent(finalCoupon)}&name=${encodeURIComponent(name)}&phone=${encodeURIComponent(phone)}&email=${encodeURIComponent(email)}&location=${encodeURIComponent(location)}`,
      );
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {settings.enabled && !isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="bg-primary-500 hover:bg-secondary fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105">
          <span>🎁</span>
          <span>
            {detectedService
              ? `Claim ${detectedService.shortTitle} Offer`
              : settings.discountLabel || 'Claim Offer Coupon'}
          </span>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vm-offer-popup-title">
          <div className="dark:bg-background-8 relative max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-[24px] border border-black/10 bg-white shadow-2xl dark:border-white/15">
            <button
              type="button"
              onClick={markDismissed}
              aria-label="Close offer popup"
              className="bg-background-3 dark:bg-background-9 text-secondary dark:text-accent hover:bg-primary-500 absolute top-4 right-4 z-20 flex size-9 items-center justify-center rounded-full text-sm font-bold shadow-xs transition-colors hover:text-white">
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Side: Image Panel */}
              <div className="from-primary-500 to-secondary relative overflow-hidden bg-gradient-to-br md:col-span-5">
                {settings.imageUrl ? (
                  <Image
                    src={settings.imageUrl}
                    alt={
                      detectedService
                        ? `${detectedService.title} offer by VelloreMedia`
                        : 'VelloreMedia Digital Solutions Offer'
                    }
                    width={640}
                    height={760}
                    unoptimized={settings.imageUrl.endsWith('.gif')}
                    className="h-52 w-full object-cover md:h-full"
                  />
                ) : (
                  <div className="flex h-52 items-center justify-center p-6 text-white md:h-full">
                    <p className="text-heading-5 text-center font-semibold">VelloreMedia Digital Solutions</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white">
                  <span className="bg-primary-500 inline-block rounded-full px-3 py-1 text-[11px] font-semibold">
                    {settings.discountLabel || 'Special Offer'}
                  </span>
                  <p className="mt-2 text-xs text-white/90">
                    Register now to receive your coupon code by email. Our team contacts you within 30 minutes.
                  </p>
                </div>
              </div>

              {/* Right Side: Content & Claim Form */}
              <div className="p-6 sm:p-7 md:col-span-7">
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="space-y-1.5 pr-8">
                    <span className="badge badge-primary-light">
                      {detectedService ? `${detectedService.shortTitle} · Special Offer` : settings.badgeText}
                    </span>
                    <h3 id="vm-offer-popup-title" className="text-heading-4">
                      {detectedService ? `Claim Offer for ${detectedService.title}` : settings.title}
                    </h3>
                    <p className="text-tagline-2 text-secondary/75 dark:text-accent/75">{settings.subtitle}</p>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Full Name *"
                      className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 text-tagline-2 dark:text-accent h-11 rounded-full border px-4 outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp *"
                      className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 text-tagline-2 dark:text-accent h-11 rounded-full border px-4 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 text-tagline-2 dark:text-accent h-11 rounded-full border px-4 outline-none"
                    />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City / District (e.g. Vellore)"
                      className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 text-tagline-2 dark:text-accent h-11 rounded-full border px-4 outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-tagline-3 text-secondary dark:text-accent font-semibold">
                      Interested Services:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {SERVICE_CATALOG.map((svc) => {
                        const active = selectedServices.includes(svc.title);
                        return (
                          <button
                            key={svc.slug}
                            type="button"
                            onClick={() => toggleService(svc.title)}
                            className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                              active
                                ? 'border-primary-500 bg-primary-500 text-white'
                                : 'border-stroke-3 dark:border-stroke-7 text-secondary/80 dark:text-accent/80'
                            }`}>
                            {svc.shortTitle}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary btn-md hover:btn-secondary w-full disabled:opacity-60">
                    {submitting ? 'Claiming Coupon & Continuing...' : settings.ctaText}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GlobalOfferPopup;
