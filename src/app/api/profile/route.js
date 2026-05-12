import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionFromCookies } from '@/lib/auth';
import { encodeProfile, getProfile, PROFILE_DEFAULTS } from '@/lib/profile';

export async function GET() {
  const profile = await getProfile();
  return NextResponse.json(profile);
}

export async function PUT(req) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const data = encodeProfile({ ...PROFILE_DEFAULTS, ...body });
  delete data.id;

  try {
    const saved = await prisma.profile.upsert({
      where: { id: 1 },
      update: data,
      create: { id: 1, ...data },
    });
    return NextResponse.json(saved);
  } catch (err) {
    if (err?.message?.includes('Unknown argument')) {
      return NextResponse.json(
        { error: 'Prisma Client ยังไม่อัปเดต — รัน `npx prisma generate` แล้วรีสตาร์ท dev server' },
        { status: 500 }
      );
    }
    return NextResponse.json({ error: 'บันทึกไม่สำเร็จ' }, { status: 500 });
  }
}
