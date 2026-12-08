import { getLocalPopupSettings } from '@/lib/local-store';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { DEFAULT_POPUP_SETTINGS } from '@/lib/popup-defaults';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: true, settings: getLocalPopupSettings() });
  }

  try {
    const db = await getDb();
    const doc = await db.collection('popup_settings').findOne({ key: 'global_offer_popup' });
    if (!doc) {
      return NextResponse.json({ ok: true, settings: DEFAULT_POPUP_SETTINGS });
    }

    return NextResponse.json({
      ok: true,
      settings: {
        enabled: typeof doc.enabled === 'boolean' ? doc.enabled : DEFAULT_POPUP_SETTINGS.enabled,
        badgeText: (doc.badgeText as string) || DEFAULT_POPUP_SETTINGS.badgeText,
        title: (doc.title as string) || DEFAULT_POPUP_SETTINGS.title,
        subtitle: (doc.subtitle as string) || DEFAULT_POPUP_SETTINGS.subtitle,
        imageUrl: typeof doc.imageUrl === 'string' ? doc.imageUrl : DEFAULT_POPUP_SETTINGS.imageUrl,
        discountLabel: (doc.discountLabel as string) || DEFAULT_POPUP_SETTINGS.discountLabel,
        couponCode: (doc.couponCode as string) || DEFAULT_POPUP_SETTINGS.couponCode,
        ctaText: (doc.ctaText as string) || DEFAULT_POPUP_SETTINGS.ctaText,
        delaySeconds: typeof doc.delaySeconds === 'number' ? doc.delaySeconds : DEFAULT_POPUP_SETTINGS.delaySeconds,
        showOnPages: (doc.showOnPages as 'all' | 'marketing' | 'home') || DEFAULT_POPUP_SETTINGS.showOnPages,
      },
    });
  } catch {
    return NextResponse.json({ ok: true, settings: DEFAULT_POPUP_SETTINGS });
  }
}
