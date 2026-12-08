'use client';

import { TAMIL_NADU_DISTRICTS } from '@/data/locations/tamil-nadu-districts';
import { SERVICE_CATALOG } from '@/data/services/service-catalog';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';

const ContactForm = () => {
  const searchParams = useSearchParams();
  const [enquiryMode, setEnquiryMode] = useState<'weekly-offer' | 'individual-service' | 'account-register'>(
    'individual-service',
  );
  const [selectedService, setSelectedService] = useState<string>('website-development');
  const [selectedPackage, setSelectedPackage] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('Vellore');
  const [fullname, setFullname] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [couponCode, setCouponCode] = useState('');

  useEffect(() => {
    const nameParam = searchParams.get('name');
    const phoneParam = searchParams.get('phone');
    const emailParam = searchParams.get('email');
    const serviceParam = searchParams.get('service');
    const locationParam = searchParams.get('location');
    const planParam = searchParams.get('package') || searchParams.get('plan');
    const offerParam = searchParams.get('offer');
    const couponParam = searchParams.get('coupon');

    if (nameParam) {
      setFullname(nameParam);
    }
    if (phoneParam) {
      setPhone(phoneParam);
    }
    if (emailParam) {
      setEmail(emailParam);
    }
    if (serviceParam && SERVICE_CATALOG.some((s) => s.slug === serviceParam)) {
      setSelectedService(serviceParam);
    }
    if (locationParam) {
      setSelectedCity(locationParam);
    }
    if (planParam) {
      setSelectedPackage(planParam);
    }
    if (couponParam) {
      setCouponCode(couponParam);
      setEnquiryMode('weekly-offer');
    }
    if (offerParam === 'weekly-offer' || planParam) {
      setEnquiryMode('weekly-offer');
    }
  }, [searchParams]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!agreed) {
      return;
    }

    setSubmitError('');
    setSubmitting(true);
    try {
      const activeTitle =
        SERVICE_CATALOG.find((s) => s.slug === selectedService)?.title ?? 'Digital Solutions';
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullname,
          businessName,
          phone,
          email,
          location: `${selectedCity}, Tamil Nadu`,
          interestedServices: [activeTitle],
          packageName: selectedPackage,
          message,
          sourceType: enquiryMode === 'weekly-offer' ? 'quote' : 'contact',
          sourcePage: '/contact-us',
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        couponCode?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setSubmitError(data.error || 'Could not submit your enquiry right now.');
        return;
      }

      setCouponCode(data.couponCode || '');
      setSubmitted(true);
    } catch {
      setSubmitError('Network error while submitting your enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const activeServiceTitle =
    SERVICE_CATALOG.find((s) => s.slug === selectedService)?.title ?? 'Digital Solutions';

  if (submitted) {
    return (
      <div className="space-y-4 py-8 text-center">
        <span className="badge badge-green">
          {enquiryMode === 'weekly-offer' ? 'Weekly Offer Claim Registered' : 'Enquiry & Quote Registered'}
        </span>
        <h2 className="text-heading-4">Thank you, {fullname || 'there'}!</h2>
        <p className="mx-auto max-w-[560px]">
          Your details for <strong>{activeServiceTitle}</strong>
          {selectedPackage ? ` (${selectedPackage})` : ''} in <strong>{selectedCity}, Tamil Nadu</strong> have been
          saved. <strong>Our team will contact you within 30 minutes</strong> on <strong>{phone}</strong>.
        </p>
        {couponCode && (
          <div className="border-primary-500 bg-primary-500/10 mx-auto max-w-[300px] rounded-2xl border-2 border-dashed p-4">
            <p className="text-tagline-3 text-primary-500 font-semibold uppercase">Your Confirmation Coupon</p>
            <p className="text-heading-4 text-secondary dark:text-accent mt-1 font-bold tracking-wider">
              {couponCode}
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn btn-primary btn-md hover:btn-secondary">
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitError && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200">
          {submitError}
        </div>
      )}
      {/* Offer Claim Banner when coming from Weekly Offers */}
      {(enquiryMode === 'weekly-offer' || selectedPackage || couponCode) && (
        <div className="bg-ns-green-light dark:bg-background-8 border-stroke-2 dark:border-stroke-7 rounded-2xl border p-4">
          <p className="text-tagline-2 text-secondary dark:text-accent font-medium">
            Claiming Weekly Offer Benefits
            {selectedPackage ? `: ${selectedPackage}` : ''}
            {couponCode ? ` · Coupon Applied: ${couponCode}` : ''} — Complete registration below to lock in your quote &amp;
            starter benefits.
          </p>
        </div>
      )}

      {/* Registration / Enquiry Purpose */}
      <div className="space-y-2">
        <label className="text-tagline-2 text-secondary dark:text-accent block font-medium">
          How would you like to proceed?
        </label>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { id: 'weekly-offer', label: 'Claim Weekly Offer' },
            { id: 'individual-service', label: 'Individual Service Quote' },
            { id: 'account-register', label: 'Register Client Account' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() =>
                setEnquiryMode(mode.id as 'weekly-offer' | 'individual-service' | 'account-register')
              }
              className={`text-tagline-2 rounded-full border px-4 py-2.5 font-medium transition-colors ${
                enquiryMode === mode.id
                  ? 'border-primary-500 bg-primary-500 text-white'
                  : 'border-stroke-3 dark:border-stroke-7 text-secondary dark:text-accent'
              }`}>
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Individual Service & Location */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="service" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
            Select Individual Service
          </label>
          <select
            id="service"
            name="service"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 dark:text-accent h-[48px] w-full rounded-full border px-[18px] outline-none">
            {SERVICE_CATALOG.map((svc) => (
              <option key={svc.slug} value={svc.slug}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="city" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
            Tamil Nadu District / City
          </label>
          <select
            id="city"
            name="city"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 dark:text-accent h-[48px] w-full rounded-full border px-[18px] outline-none">
            {TAMIL_NADU_DISTRICTS.map((dist) => (
              <option key={dist.slug} value={dist.name}>
                {dist.name}
              </option>
            ))}
            <option value="Other Location">Other City / State</option>
          </select>
        </div>
      </div>

      {/* Name & Business */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="fullname" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
            Your name
          </label>
          <input
            type="text"
            id="fullname"
            name="fullname"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            placeholder="Enter your full name"
            required
            autoComplete="name"
            className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="businessName" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
            Business / Brand name
          </label>
          <input
            type="text"
            id="businessName"
            name="businessName"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Your shop, clinic, or company name"
            className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 outline-none"
          />
        </div>
      </div>

      {/* Phone & Email */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="number" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
            Phone or WhatsApp number
          </label>
          <input
            type="tel"
            id="number"
            name="number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone or WhatsApp"
            required
            autoComplete="tel"
            className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
            Email address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            autoComplete="email"
            className="dark:focus-visible:border-stroke-4/20 dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary dark:placeholder:text-accent/60 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 outline-none"
          />
        </div>
      </div>

      {selectedPackage && (
        <div className="space-y-2">
          <label htmlFor="package" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
            Selected Weekly Offer / Package
          </label>
          <input
            type="text"
            id="package"
            name="package"
            value={selectedPackage}
            onChange={(e) => setSelectedPackage(e.target.value)}
            className="dark:border-stroke-7 dark:bg-background-6 border-stroke-3 bg-background-1 text-tagline-2 dark:text-accent h-[48px] w-full rounded-full border px-[18px] py-3 outline-none"
          />
        </div>
      )}

      {/* Message */}
      <div className="space-y-2">
        <label htmlFor="message" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
          Project goals &amp; requirements
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe what you want to build or promote, target timeline, and any references"
          required
          className="dark:bg-background-6 dark:border-stroke-7 border-stroke-3 bg-background-1 text-tagline-2 placeholder:text-secondary/60 focus:border-secondary dark:placeholder:text-accent/60 dark:text-accent w-full rounded-xl border px-[18px] py-3 outline-none"
        />
      </div>

      <fieldset className="mb-4 flex items-center gap-2">
        <label className="flex items-center gap-x-3">
          <input
            id="terms"
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="peer sr-only"
            required
          />
          <span className="border-stroke-3 dark:border-stroke-7 after:bg-primary-500 peer-checked:border-primary-500 relative size-4 cursor-pointer rounded-full border after:absolute after:top-1/2 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:opacity-0 peer-checked:after:opacity-100" />
          <span className="sr-only">Agree to the terms and conditions</span>
        </label>
        <label htmlFor="terms" className="text-tagline-3 text-secondary/60 dark:text-accent/60 cursor-pointer">
          I agree with the{' '}
          <Link href="/terms-conditions" className="text-primary-500 text-tagline-3 underline">
            terms and conditions
          </Link>
        </label>
      </fieldset>

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-md btn-secondary hover:btn-primary dark:btn-accent w-full first-letter:uppercase before:content-none disabled:opacity-60">
        {submitting
          ? 'Submitting Enquiry...'
          : enquiryMode === 'weekly-offer'
            ? 'Register & Claim Weekly Offer Benefits'
            : enquiryMode === 'account-register'
              ? 'Register Account & Submit Enquiry'
              : 'Submit Individual Service Enquiry'}
      </button>
    </form>
  );
};

export default ContactForm;
