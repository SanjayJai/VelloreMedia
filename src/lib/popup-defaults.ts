export interface PopupSettings {
  enabled: boolean;
  badgeText: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  discountLabel: string;
  couponCode: string;
  ctaText: string;
  delaySeconds: number;
  showOnPages: 'all' | 'marketing' | 'home';
  updatedAt?: string;
}

export const DEFAULT_POPUP_SETTINGS: PopupSettings = {
  enabled: true,
  badgeText: 'Weekly Growth Offer · Limited Slots',
  title: 'Claim Your Instant Growth Coupon',
  subtitle:
    'Select the services you need and register your details. We will email your coupon code immediately and our team will contact you within 30 minutes.',
  imageUrl: '/images/velloremedia/hero-agency.jpg',
  discountLabel: '15% OFF Starter & Growth Packages',
  couponCode: 'VELLORE15',
  ctaText: 'Claim Coupon & Get Quote',
  delaySeconds: 6,
  showOnPages: 'all',
};
