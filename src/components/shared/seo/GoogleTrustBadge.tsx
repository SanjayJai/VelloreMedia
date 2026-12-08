import { siteConfig } from '@/config/site';
import Link from 'next/link';

interface GoogleTrustBadgeProps {
  locationName?: string;
  serviceName?: string;
  className?: string;
}

const StarIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    className="size-4 text-[#f9eb57]"
    aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.175 3.617a1 1 0 00.95.69h3.803c.969 0 1.371 1.24.588 1.81l-3.077 2.236a1 1 0 00-.364 1.118l1.175 3.617c.3.921-.755 1.688-1.54 1.118l-3.077-2.236a1 1 0 00-1.176 0l-3.077 2.236c-.784.57-1.838-.197-1.539-1.118l1.175-3.617a1 1 0 00-.364-1.118L2.533 9.044c-.783-.57-.38-1.81.588-1.81h3.803a1 1 0 00.95-.69l1.175-3.617z" />
  </svg>
);

const GoogleGMark = () => (
  <span
    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white font-semibold text-[#1a1a1c] shadow-xs"
    aria-hidden="true">
    <svg viewBox="0 0 24 24" className="size-4">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.46H12v4.65h6.46a5.52 5.52 0 01-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0012 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.28A7.2 7.2 0 014.91 12c0-.79.14-1.56.38-2.28V6.61H1.28A12 12 0 000 12c0 1.94.46 3.77 1.28 5.39l4.01-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 001.28 6.61l4.01 3.11C6.23 6.88 8.88 4.77 12 4.77z"
      />
    </svg>
  </span>
);

const GoogleTrustBadge = ({
  locationName = 'Vellore & Tamil Nadu',
  serviceName = 'Digital Delivery',
  className = '',
}: GoogleTrustBadgeProps) => {
  const { ratingValue, reviewCount, reviewUrl, statusLabel } = siteConfig.googleProfile;
  const hasVerifiedRating = ratingValue !== null && reviewCount !== null;

  return (
    <div
      className={`from-primary-500 to-primary-700 rounded-[20px] bg-gradient-to-br p-5 text-white shadow-sm md:p-6 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <GoogleGMark />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-0.5" aria-label="Google 5-star search quality indicator">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
              </div>
              <span className="text-tagline-2 font-semibold text-white">
                {hasVerifiedRating
                  ? `${ratingValue} / 5 (${reviewCount} verified Google reviews)`
                  : statusLabel}
              </span>
            </div>
            <p className="text-tagline-3 text-white/85">
              {hasVerifiedRating
                ? `Verified Google client feedback for ${serviceName} across ${locationName}.`
                : `${serviceName} engineered with structured Schema.org data, Core Web Vitals & Local SEO for ${locationName}. Live Google rating activates once verified reviews are published.`}
            </p>
          </div>
        </div>

        {reviewUrl ? (
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-white btn-sm shrink-0">
            View Google Profile
          </a>
        ) : (
          <Link href="/pricing" className="btn btn-white btn-sm shrink-0">
            View Weekly Deals
          </Link>
        )}
      </div>
    </div>
  );
};

export default GoogleTrustBadge;
