import { getAdminSessionFromCookies } from '@/lib/auth';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: true, certificates: [] });
  }

  const db = await getDb();
  const rows = await db.collection('student_certificates').find({}).sort({ createdAt: -1 }).limit(200).toArray();
  const certificates = rows.map((doc) => ({
    id: doc._id.toString(),
    certificateCode: String(doc.certificateCode ?? ''),
    studentName: String(doc.studentName ?? ''),
    collegeName: String(doc.collegeName ?? ''),
    projectTitle: String(doc.projectTitle ?? ''),
    type: String(doc.type ?? ''),
    issuedDate: String(doc.issuedDate ?? ''),
  }));

  return NextResponse.json({ ok: true, certificates });
}

export async function POST(request: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: false, error: 'MONGODB_URI is required.' }, { status: 503 });
  }

  try {
    const body = (await request.json()) as {
      studentName?: string;
      collegeName?: string;
      projectTitle?: string;
      type?: string;
      issuedDate?: string;
    };

    const studentName = (body.studentName ?? '').trim();
    const collegeName = (body.collegeName ?? '').trim();
    const projectTitle = (body.projectTitle ?? '').trim();
    if (!studentName || !collegeName || !projectTitle) {
      return NextResponse.json(
        { ok: false, error: 'Student name, college name, and project title are required.' },
        { status: 400 },
      );
    }

    const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const certificateCode = `VMCERT-${new Date().getFullYear()}-${suffix}`;

    const db = await getDb();
    await db.collection('student_certificates').insertOne({
      certificateCode,
      studentName,
      collegeName,
      projectTitle,
      type: body.type || 'Internship Offer Letter & Completion Certificate',
      issuedDate: body.issuedDate || new Date().toISOString().slice(0, 10),
      status: 'verified',
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, certificateCode });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Unable to issue certificate.' },
      { status: 500 },
    );
  }
}
