import { getAdminSessionFromCookies } from '@/lib/auth';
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
    return NextResponse.json({ ok: true, studentEnquiries: [] });
  }

  const db = await getDb();
  const rows = await db.collection('student_enquiries').find({}).sort({ createdAt: -1 }).limit(300).toArray();

  const studentEnquiries = rows.map((doc) => ({
    id: doc._id.toString(),
    name: String(doc.name ?? ''),
    email: String(doc.email ?? ''),
    phone: String(doc.phone ?? ''),
    collegeName: String(doc.collegeName ?? ''),
    department: String(doc.department ?? ''),
    city: String(doc.city ?? ''),
    projectTitle: String(doc.projectTitle ?? ''),
    category: String(doc.category ?? ''),
    teamType: String(doc.teamType ?? 'individual'),
    requestType: String(doc.requestType ?? 'abstract'),
    bookingCode: String(doc.bookingCode ?? ''),
    status: String(doc.status ?? 'new'),
    emailSent: Boolean(doc.emailSent),
    createdAt: String(doc.createdAt ?? ''),
  }));

  return NextResponse.json({ ok: true, studentEnquiries });
}

export async function PATCH(request: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: string; status?: string };
    if (!body.id || !ObjectId.isValid(body.id) || !body.status) {
      return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
    }

    const db = await getDb();
    await db
      .collection('student_enquiries')
      .updateOne({ _id: new ObjectId(body.id) }, { $set: { status: body.status, updatedAt: new Date().toISOString() } });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Update failed.' },
      { status: 500 },
    );
  }
}
