import fs from 'node:fs';
import path from 'node:path';
import { getAdminSessionFromCookies } from '@/lib/auth';
import { NextResponse } from 'next/server';

const ALLOWED_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: 'No image file provided.' }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ ok: false, error: 'Image must be 5 MB or smaller.' }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase() || '.png';
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { ok: false, error: 'Unsupported format. Please upload PNG, JPG, WEBP, or GIF.' },
        { status: 400 },
      );
    }

    const uploadDir = path.join(process.cwd(), 'public', 'velloremedia', 'popup');
    fs.mkdirSync(uploadDir, { recursive: true });

    const filename = `popup-banner-${Date.now()}${ext}`;
    const targetPath = path.join(uploadDir, filename);
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(targetPath, buffer);

    return NextResponse.json({
      ok: true,
      url: `/velloremedia/popup/${filename}`,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Upload failed.' },
      { status: 500 },
    );
  }
}
