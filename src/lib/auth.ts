import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { getDb, isMongoConfigured } from './mongodb';

export const ADMIN_SESSION_COOKIE = 'vm_admin_session';

const DEFAULT_DEV_SECRET = 'vm-local-dev-secret-change-in-production-env';

function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET?.trim() || DEFAULT_DEV_SECRET;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, originalHex] = storedHash.split(':');
  if (!salt || !originalHex) {
    return false;
  }
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  const originalBuf = Buffer.from(originalHex, 'hex');
  if (derivedBuf.length !== originalBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(derivedBuf, originalBuf);
}

export function createAdminSessionToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      email: email.toLowerCase(),
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
    }),
  ).toString('base64url');

  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string): { email: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);

  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      email?: string;
      exp?: number;
    };
    if (!parsed.email || !parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    return { email: parsed.email };
  } catch {
    return null;
  }
}

export async function getAdminSessionFromCookies(): Promise<{ email: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) {
    return null;
  }
  return verifyAdminSessionToken(token);
}

/**
 * Ensures the seeded admin account exists in MongoDB `admin_users` collection.
 * Reads credentials from ADMIN_SEED_EMAIL / ADMIN_SEED_PASSWORD (with safe defaults).
 */
export async function ensureSeededAdmin(): Promise<{ email: string; created: boolean }> {
  const seedEmail = (process.env.ADMIN_SEED_EMAIL || 'SANJAY.DEV0110@GMAIL.COM').trim().toLowerCase();
  const seedPassword = process.env.ADMIN_SEED_PASSWORD || 'Sanjay@0110';

  if (!isMongoConfigured()) {
    throw new Error('MONGODB_URI is not configured in .env.local');
  }

  const db = await getDb();
  const collection = db.collection('admin_users');
  const existing = await collection.findOne({ email: seedEmail });

  if (existing) {
    return { email: seedEmail, created: false };
  }

  await collection.insertOne({
    email: seedEmail,
    passwordHash: hashPassword(seedPassword),
    role: 'superadmin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  return { email: seedEmail, created: true };
}
