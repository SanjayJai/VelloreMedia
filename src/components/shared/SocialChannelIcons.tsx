import { siteConfig, type SocialProfiles } from '@/config/site';
import Link from 'next/link';

export const SOCIAL_CHANNELS: { key: keyof SocialProfiles; label: string }[] = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'facebook', label: 'Facebook' },
  { key: 'x', label: 'X' },
];

const SocialIcon = ({ channel }: { channel: keyof SocialProfiles }) => {
  switch (channel) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.49 3.01 14.32 3.01C11.89 3.01 10.22 4.49 10.22 7.22V9.6H7.5V12.8H10.22V21H13.5Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
  }
};

interface SocialChannelIconsProps {
  onNavigate?: () => void;
  className?: string;
}

const SocialChannelIcons = ({ onNavigate, className = '' }: SocialChannelIconsProps) => {
  const iconBtnClass =
    'inline-flex size-9 items-center justify-center rounded-full border border-black/10 bg-background-3 text-secondary transition-colors hover:border-primary-500 hover:bg-primary-500 hover:text-white dark:border-white/15 dark:bg-background-9 dark:text-accent';

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_CHANNELS.map((item) => {
        const configuredHref = siteConfig.social[item.key];
        if (configuredHref) {
          return (
            <a
              key={item.key}
              href={configuredHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onNavigate}
              aria-label={`${siteConfig.brandName} on ${item.label}`}
              title={item.label}
              className={iconBtnClass}>
              <SocialIcon channel={item.key} />
            </a>
          );
        }

        return (
          <Link
            key={item.key}
            href={`/contact-us?channel=${item.key}`}
            onClick={onNavigate}
            aria-label={`Connect with ${siteConfig.brandName} (${item.label})`}
            title={`${item.label} — Connect via Contact Page`}
            className={iconBtnClass}>
            <SocialIcon channel={item.key} />
          </Link>
        );
      })}
    </div>
  );
};

export default SocialChannelIcons;
