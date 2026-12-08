import { resolvePartnerLogos } from '@/lib/partner-logos';
import Image from 'next/image';
import Link from 'next/link';

interface TrustedPartnersSectionProps {
  cityName?: string;
  showCtaButton?: boolean;
  className?: string;
}

const HOSPITALITY_AND_SECTOR_TRUST = [
  {
    sector: 'Hospitality & Major Hotels',
    cities: 'Chennai · Vellore · Madurai',
    focus: 'Direct Room Booking & Local Maps SEO',
  },
  {
    sector: 'Multi-Specialty Clinics',
    cities: 'Vellore · Salem · Trichy',
    focus: 'Appointment Portals & Patient Enquiries',
  },
  {
    sector: 'Retail & Silk Showrooms',
    cities: 'Kancheepuram · Coimbatore',
    focus: 'E-Commerce Storefronts & Reels Growth',
  },
  {
    sector: 'Colleges & Coaching Hubs',
    cities: 'Tirunelveli · Vellore · Chennai',
    focus: 'Admissions Funnels & Google Search Ads',
  },
  {
    sector: 'SIPCOT & MSME Enterprises',
    cities: 'Thiruvallur · Viluppuram',
    focus: 'Custom CRM, Billing & B2B Catalogs',
  },
];

const TrustedPartnersSection = ({
  cityName = 'Tamil Nadu',
  showCtaButton = true,
  className = '',
}: TrustedPartnersSectionProps) => {
  const uploadedLogos = resolvePartnerLogos(cityName);

  return (
    <section
      aria-label="Trusted Clients, Hospitality Partners and Sponsors"
      className={`py-14 md:py-20 ${className}`}>
      <div className="main-container">
        <div
          className="dark:bg-background-8 relative overflow-hidden rounded-[28px] border border-[#f1e4d1] bg-[#fdf6ee] px-6 py-12 text-center sm:px-10 md:py-16 dark:border-white/10"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-45deg, transparent, transparent 18px, rgba(134, 79, 254, 0.03) 18px, rgba(134, 79, 254, 0.03) 19px)',
          }}>
          <div className="mx-auto max-w-[660px] space-y-4">
            <h2 className="text-heading-3 text-secondary dark:text-accent">
              Trusted Clients &amp; Brand Partners
            </h2>
            <p className="text-tagline-1 text-secondary/75 dark:text-accent/75 leading-relaxed">
              VelloreMedia partners with growing businesses, hospitality groups, clinics, and commercial brands across{' '}
              {cityName}—delivering fast websites, custom software, SEO, and performance growth.
            </p>
            {showCtaButton && (
              <div className="pt-2">
                <Link
                  href="/partners"
                  className="btn btn-md btn-primary hover:btn-secondary inline-flex items-center gap-2">
                  <span>View Partner Ecosystem</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>

          <div className="mx-auto mt-10 grid max-w-[1060px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {uploadedLogos.length > 0
              ? uploadedLogos.map((logo) => (
                  <div
                    key={logo.filename}
                    className="dark:bg-background-9 flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-black/8 bg-white/90 px-5 py-4 shadow-2xs transition-transform hover:-translate-y-0.5 dark:border-white/10">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={180}
                      height={64}
                      unoptimized={logo.src.endsWith('.svg')}
                      className="max-h-14 w-auto object-contain"
                    />
                    <span className="text-tagline-3 text-secondary/70 dark:text-accent/70 mt-2 font-medium">
                      {logo.displayName}
                    </span>
                  </div>
                ))
              : HOSPITALITY_AND_SECTOR_TRUST.map((item) => (
                  <div
                    key={item.sector}
                    className="dark:bg-background-9 flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-black/8 bg-white/90 px-4 py-4 text-center shadow-2xs transition-transform hover:-translate-y-0.5 dark:border-white/10">
                    <p className="text-tagline-2 text-secondary dark:text-accent font-semibold">
                      {item.sector}
                    </p>
                    <p className="text-primary-500 mt-0.5 text-[11px] font-medium">{item.cities}</p>
                    <p className="text-[11px] text-secondary/65 dark:text-accent/65 mt-1">{item.focus}</p>
                  </div>
                ))}

            {/* "+ Your Logo Here" Partner Slot Card */}
            <Link
              href="/contact-us?subject=partner"
              className="dark:bg-background-9/50 hover:border-primary-500 flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-dashed border-black/20 bg-white/45 px-5 py-4 text-center transition-colors dark:border-white/20">
              <span className="text-tagline-2 text-secondary/75 dark:text-accent/75 font-semibold">
                + Your Brand / Hotel Here
              </span>
              <span className="text-primary-500 mt-1 text-[11px] font-medium">
                Partner with VelloreMedia →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedPartnersSection;
