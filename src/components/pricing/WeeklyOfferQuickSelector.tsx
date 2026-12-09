'use client';

import { SERVICE_PACKAGE_CATEGORIES } from '@/data/pricing/velloremedia-pricing';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import { TAMIL_NADU_DISTRICTS } from '@/data/locations/tamil-nadu-districts';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';

const allPackages = SERVICE_PACKAGE_CATEGORIES.flatMap((cat) => cat.packages);

const WeeklyOfferQuickSelector = () => {
  const router = useRouter();
  const [selectedService, setSelectedService] = useState<string>('website-development');
  const [selectedPackage, setSelectedPackage] = useState<string>(allPackages[0]?.name ?? 'Starter Business Website');
  const [selectedCity, setSelectedCity] = useState<string>('Vellore');

  const handleClaim = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams({
      offer: 'weekly-offer',
      service: selectedService,
      package: selectedPackage,
      location: selectedCity,
      coupon: 'VELLORE15',
    });
    router.push(`/contact-us?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleClaim}
      className="from-primary-600 via-primary-700 to-secondary space-y-5 rounded-[20px] bg-gradient-to-br p-6 text-white shadow-lg md:p-8">
      <div className="space-y-1">
        <span className="badge badge-blur">Quick Quote &amp; Weekly Growth Deal Selector</span>
        <h2 className="text-heading-5 text-white">Select Your Starter Package &amp; Redirect to Claim Benefits</h2>
        <p className="text-tagline-2 text-accent/80">
          Pick your service, starter deal, and Tamil Nadu city below—we will pre-fill the registration &amp; enquiry
          form for you.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="space-y-1.5">
          <label htmlFor="offer-service" className="text-tagline-3 text-accent/80 block">
            Select Service
          </label>
          <select
            id="offer-service"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="bg-background-9 border-stroke-7 text-tagline-2 h-11 w-full rounded-full border px-4 text-white outline-none">
            {SERVICE_CATALOG.map((svc) => (
              <option key={svc.slug} value={svc.slug}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="offer-package" className="text-tagline-3 text-accent/80 block">
            Select Package
          </label>
          <select
            id="offer-package"
            value={selectedPackage}
            onChange={(e) => setSelectedPackage(e.target.value)}
            className="bg-background-9 border-stroke-7 text-tagline-2 h-11 w-full rounded-full border px-4 text-white outline-none">
            {allPackages.map((pkg) => (
              <option key={pkg.id} value={pkg.name}>
                {pkg.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="offer-city" className="text-tagline-3 text-accent/80 block">
            Tamil Nadu District / City
          </label>
          <select
            id="offer-city"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-background-9 border-stroke-7 text-tagline-2 h-11 w-full rounded-full border px-4 text-white outline-none">
            {TAMIL_NADU_DISTRICTS.map((dist) => (
              <option key={dist.slug} value={dist.name}>
                {dist.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button type="submit" className="btn btn-white hover:btn-secondary h-11 w-full">
            <span>Claim Deal &amp; Register →</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default WeeklyOfferQuickSelector;
