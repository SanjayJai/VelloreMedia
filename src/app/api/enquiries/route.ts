import { sendCouponConfirmationEmail } from '@/lib/email';
import { insertLocalEnquiry, getLocalPopupSettings, updateLocalEnquiry } from '@/lib/local-store';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { DEFAULT_POPUP_SETTINGS } from '@/lib/popup-defaults';
import { NextResponse } from 'next/server';

interface EnquiryBody {
  name?: string;
  email?: string;
  phone?: string;
  businessName?: string;
  location?: string;
  interestedServices?: string[];
  packageName?: string;
  message?: string;
  sourceType?: 'contact' | 'quote' | 'popup-coupon';
  sourcePage?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryBody;
    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim().toLowerCase();
    const phone = (body.phone ?? '').trim();
    const businessName = (body.businessName ?? '').trim();
    const location = (body.location ?? 'Vellore, Tamil Nadu').trim();
    const interestedServices = Array.isArray(body.interestedServices)
      ? body.interestedServices.map((s) => String(s).trim()).filter(Boolean)
      : [];
    const packageName = (body.packageName ?? '').trim();
    const message = (body.message ?? '').trim();
    const sourceType = body.sourceType ?? 'contact';
    const sourcePage = (body.sourcePage ?? '/contact-us').trim();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { ok: false, error: 'Name, email, and phone number are required.' },
        { status: 400 },
      );
    }

    const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const now = new Date().toISOString();

    if (isMongoConfigured()) {
      const db = await getDb();
      const popupDoc = await db.collection('popup_settings').findOne({ key: 'global_offer_popup' });
      const baseCode =
        (popupDoc?.couponCode as string | undefined)?.trim() || DEFAULT_POPUP_SETTINGS.couponCode;
      const couponCode = `${baseCode}-${suffix}`;

      const insertResult = await db.collection('enquiries').insertOne({
        name,
        email,
        phone,
        businessName,
        location,
        interestedServices,
        packageName,
        message,
        sourceType,
        sourcePage,
        couponCode,
        status: 'new',
        adminNotes: '',
        emailSent: false,
        emailNote: '',
        createdAt: now,
        updatedAt: now,
      });

      const emailResult = await sendCouponConfirmationEmail({
        name,
        email,
        phone,
        location,
        interestedServices: interestedServices.length > 0 ? interestedServices : ['Digital Solutions'],
        couponCode,
        sourceType,
      });

      await db.collection('enquiries').updateOne(
        { _id: insertResult.insertedId },
        {
          $set: {
            emailSent: emailResult.sent,
            emailNote: emailResult.reason ?? (emailResult.sent ? 'Delivered via SMTP' : ''),
            updatedAt: new Date().toISOString(),
          },
        },
      );

      return NextResponse.json({
        ok: true,
        enquiryId: insertResult.insertedId.toString(),
        couponCode,
        emailSent: emailResult.sent,
        message: 'Thank you! Your coupon code is ready and our team will contact you within 30 minutes.',
      });
    }

    const localPopup = getLocalPopupSettings();
    const baseCode = localPopup.couponCode?.trim() || DEFAULT_POPUP_SETTINGS.couponCode;
    const couponCode = `${baseCode}-${suffix}`;

    const created = insertLocalEnquiry({
      name,
      email,
      phone,
      businessName,
      location,
      interestedServices,
      packageName,
      message,
      sourceType,
      sourcePage,
      couponCode,
      status: 'new',
      adminNotes: '',
      emailSent: false,
      emailNote: '',
      createdAt: now,
      updatedAt: now,
    });

    const emailResult = await sendCouponConfirmationEmail({
      name,
      email,
      phone,
      location,
      interestedServices: interestedServices.length > 0 ? interestedServices : ['Digital Solutions'],
      couponCode,
      sourceType,
    });

    updateLocalEnquiry(created.id, {
      emailSent: emailResult.sent,
      emailNote: emailResult.reason ?? (emailResult.sent ? 'Delivered via SMTP' : ''),
    });

    return NextResponse.json({
      ok: true,
      enquiryId: created.id,
      couponCode,
      emailSent: emailResult.sent,
      message: 'Thank you! Your coupon code is ready and our team will contact you within 30 minutes.',
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Unable to save enquiry.' },
      { status: 500 },
    );
  }
}
