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
    return NextResponse.json({ ok: true, projects: [] });
  }

  const db = await getDb();
  const rows = await db.collection('projects_catalog').find({}).sort({ createdAt: -1 }).toArray();
  const projects = rows.map((doc) => ({
    id: doc._id.toString(),
    slug: String(doc.slug ?? ''),
    title: String(doc.title ?? ''),
    category: String(doc.category ?? ''),
    badge: String(doc.badge ?? ''),
    degreeSuitability: String(doc.degreeSuitability ?? ''),
    individualPrice: String(doc.individualPrice ?? '₹2,999'),
    groupPrice: String(doc.groupPrice ?? '₹5,999'),
    techStack: Array.isArray(doc.techStack) ? (doc.techStack as string[]) : [],
    shortSummary: String(doc.shortSummary ?? ''),
    featured: Boolean(doc.featured),
  }));

  return NextResponse.json({ ok: true, projects });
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
      title?: string;
      category?: string;
      badge?: string;
      degreeSuitability?: string;
      individualPrice?: string;
      groupPrice?: string;
      techStack?: string;
      shortSummary?: string;
      abstract?: string;
      problemStatement?: string;
      proposedSystem?: string;
      featured?: boolean;
    };

    const title = (body.title ?? '').trim();
    if (!title) {
      return NextResponse.json({ ok: false, error: 'Project title is required.' }, { status: 400 });
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const techStack = (body.techStack ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const db = await getDb();
    await db.collection('projects_catalog').insertOne({
      slug,
      title,
      category: body.category || 'AI & Machine Learning',
      badge: body.badge || 'Trending Project',
      degreeSuitability: body.degreeSuitability || 'BE / BTech / MCA / BCA',
      individualPrice: body.individualPrice || '₹2,999',
      groupPrice: body.groupPrice || '₹5,999',
      techStack,
      shortSummary: body.shortSummary || title,
      abstract: body.abstract || body.shortSummary || title,
      problemStatement: body.problemStatement || 'Addresses real-world workflow automation and accuracy challenges.',
      proposedSystem: body.proposedSystem || 'End-to-end implemented system with working source code and documentation.',
      deliverables: [
        'Complete working source code',
        'Abstract, IEEE reference & project report',
        'Review PPT + viva preparation',
        'Official Internship Offer Letter & Completion Certificate',
      ],
      documentationAvailable: true,
      internshipAvailable: true,
      status: 'published',
      indexable: true,
      featured: Boolean(body.featured),
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, slug });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Unable to add project.' },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id') ?? '';
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ ok: false, error: 'Invalid project ID.' }, { status: 400 });
    }

    const db = await getDb();
    await db.collection('projects_catalog').deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Delete failed.' },
      { status: 500 },
    );
  }
}
