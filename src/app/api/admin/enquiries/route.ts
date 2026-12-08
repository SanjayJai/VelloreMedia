import { getAdminSessionFromCookies } from '@/lib/auth';
import { listLocalEnquiries, updateLocalEnquiry } from '@/lib/local-store';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: true, enquiries: listLocalEnquiries() });
  }

  const db = await getDb();
  const rows = await db.collection('enquiries').find({}).sort({ createdAt: -1 }).limit(300).toArray();

  const enquiries = rows.map((doc) => ({
    id: doc._id.toString(),
    name: String(doc.name ?? ''),
    email: String(doc.email ?? ''),
    phone: String(doc.phone ?? ''),
    businessName: String(doc.businessName ?? ''),
    location: String(doc.location ?? ''),
    interestedServices: Array.isArray(doc.interestedServices) ? (doc.interestedServices as string[]) : [],
    packageName: String(doc.packageName ?? ''),
    message: String(doc.message ?? ''),
    sourceType: String(doc.sourceType ?? 'contact'),
    sourcePage: String(doc.sourcePage ?? '/contact-us'),
    couponCode: String(doc.couponCode ?? ''),
    status: String(doc.status ?? 'new'),
    adminNotes: String(doc.adminNotes ?? ''),
    emailSent: Boolean(doc.emailSent),
    emailNote: String(doc.emailNote ?? ''),
    createdAt: String(doc.createdAt ?? ''),
  }));

  return NextResponse.json({ ok: true, enquiries });
}

export async function PATCH(request: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: string; status?: string; adminNotes?: string };
    if (!body.id) {
      return NextResponse.json({ ok: false, error: 'Invalid enquiry ID.' }, { status: 400 });
    }

    if (!isMongoConfigured()) {
      updateLocalEnquiry(body.id, {
        status: body.status,
        adminNotes: body.adminNotes,
      });
      return NextResponse.json({ ok: true });
    }

    if (!ObjectId.isValid(body.id)) {
      return NextResponse.json({ ok: false, error: 'Invalid enquiry ID.' }, { status: 400 });
    }

    const db = await getDb();
    const updateFields: Record<string, string> = {
      updatedAt: new Date().toISOString(),
    };
    if (body.status) {
      updateFields.status = body.status;
    }
    if (typeof body.adminNotes === 'string') {
      updateFields.adminNotes = body.adminNotes;
    }

    await db.collection('enquiries').updateOne({ _id: new ObjectId(body.id) }, { $set: updateFields });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Update failed.' },
      { status: 500 },
    );
  }
}
