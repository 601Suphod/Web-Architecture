import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { getSessionFromCookies } from '@/lib/auth';

export const runtime = 'nodejs';

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const MAX = 8 * 1024 * 1024; // 8MB

export async function POST(req) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const formData = await req.formData();
  const files = formData.getAll('files');
  if (!files.length) return NextResponse.json({ error: 'No files' }, { status: 400 });

  const dir = path.join(process.cwd(), 'public', 'uploads');
  await mkdir(dir, { recursive: true });

  const urls = [];
  for (const file of files) {
    if (typeof file === 'string') continue;
    if (!ALLOWED.has(file.type)) {
      return NextResponse.json({ error: `Unsupported type: ${file.type}` }, { status: 400 });
    }
    if (file.size > MAX) {
      return NextResponse.json({ error: `File too large: ${file.name}` }, { status: 400 });
    }
    const ext = path.extname(file.name) || '.jpg';
    const safe = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    const buf = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(dir, safe), buf);
    urls.push(`/uploads/${safe}`);
  }
  return NextResponse.json({ urls });
}
