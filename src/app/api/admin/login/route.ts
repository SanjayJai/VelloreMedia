import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  ensureSeededAdmin,
  verifyPassword,
} from '@/lib/auth';
import { getDb, isMongoConfigured } from '@/lib/mongodb';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = (body.email ?? '').trim().toLowerCase();
    const password = body.password ?? '';

    if (!email || !password) {
      return NextResponse.json({ ok: false, error: 'Email and password are required.' }, { status: 400 });
    }

    if (isMongoConfigured()) {
      await ensureSeededAdmin();
      const db = await getDb();
      const adminUser = await db.collection('admin_users').findOne({ email });

      if (
        !adminUser ||
        typeof adminUser.passwordHash !== 'string' ||
        !verifyPassword(password, adminUser.passwordHash)
      ) {
        return NextResponse.json({ ok: false, error: 'Invalid admin email or password.' }, { status: 401 });
      }
    } else {
      const seedEmail = (process.env.ADMIN_SEED_EMAIL || 'SANJAY.DEV0110@GMAIL.COM').trim().toLowerCase();
      const seedPassword = process.env.ADMIN_SEED_PASSWORD || 'Sanjay@0110';
      if (email !== seedEmail || password !== seedPassword) {
        return NextResponse.json({ ok: false, error: 'Invalid admin email or password.' }, { status: 401 });
      }
    }

    const token = createAdminSessionToken(email);
    const response = NextResponse.json({ ok: true, email, mode: isMongoConfigured() ? 'mongodb' : 'local' });
    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Login failed.' },
      { status: 500 },
    );
  }
}
