import { getAdminSessionFromCookies } from '@/lib/auth';
import { getLocalPopupSettings, saveLocalPopupSettings } from '@/lib/local-store';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { DEFAULT_POPUP_SETTINGS, type PopupSettings } from '@/lib/popup-defaults';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: true, settings: getLocalPopupSettings() });
  }

  const db = await getDb();
  const doc = await db.collection('popup_settings').findOne({ key: 'global_offer_popup' });
  return NextResponse.json({
    ok: true,
    settings: doc
      ? {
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
          updatedAt: (doc.updatedAt as string) || undefined,
        }
      : DEFAULT_POPUP_SETTINGS,
  });
}

export async function PUT(request: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<PopupSettings>;
    const nextSettings: PopupSettings = {
      enabled: typeof body.enabled === 'boolean' ? body.enabled : DEFAULT_POPUP_SETTINGS.enabled,
      badgeText: (body.badgeText ?? DEFAULT_POPUP_SETTINGS.badgeText).trim(),
      title: (body.title ?? DEFAULT_POPUP_SETTINGS.title).trim(),
      subtitle: (body.subtitle ?? DEFAULT_POPUP_SETTINGS.subtitle).trim(),
      imageUrl: (body.imageUrl ?? DEFAULT_POPUP_SETTINGS.imageUrl).trim(),
      discountLabel: (body.discountLabel ?? DEFAULT_POPUP_SETTINGS.discountLabel).trim(),
      couponCode: (body.couponCode ?? DEFAULT_POPUP_SETTINGS.couponCode).trim().toUpperCase(),
      ctaText: (body.ctaText ?? DEFAULT_POPUP_SETTINGS.ctaText).trim(),
      delaySeconds: Math.max(0, Math.min(60, Number(body.delaySeconds ?? DEFAULT_POPUP_SETTINGS.delaySeconds))),
      showOnPages: body.showOnPages ?? DEFAULT_POPUP_SETTINGS.showOnPages,
      updatedAt: new Date().toISOString(),
    };

    if (!isMongoConfigured()) {
      saveLocalPopupSettings(nextSettings);
      return NextResponse.json({ ok: true, settings: nextSettings });
    }

    const db = await getDb();
    await db.collection('popup_settings').updateOne(
      { key: 'global_offer_popup' },
      { $set: { key: 'global_offer_popup', ...nextSettings } },
      { upsert: true },
    );

    return NextResponse.json({ ok: true, settings: nextSettings });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Unable to save popup settings.' },
      { status: 500 },
    );
  }
}
