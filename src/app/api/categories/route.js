import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionFromCookies } from '@/lib/auth';

export async function GET() {
  try {
    const cats = await prisma.category.findMany({
      orderBy: [{ order: 'asc' }, { id: 'asc' }],
    });
    return NextResponse.json(cats);
  } catch (e) {
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { slug, label, description, order, active } = body;
  if (!slug || !label) {
    return NextResponse.json({ error: 'slug และ label จำเป็นต้องกรอก' }, { status: 400 });
  }
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: 'slug ต้องเป็นตัวอักษรพิมพ์เล็ก ตัวเลข และ - เท่านั้น' }, { status: 400 });
  }
  try {
    const cat = await prisma.category.create({
      data: {
        slug,
        label,
        description: description || '',
        order: Number.isFinite(Number(order)) ? Number(order) : 0,
        active: active !== false,
      },
    });
    return NextResponse.json(cat, { status: 201 });
  } catch (err) {
    if (err.code === 'P2002') {
      return NextResponse.json({ error: 'มี slug นี้อยู่แล้ว' }, { status: 409 });
    }
    return NextResponse.json({ error: 'สร้างหมวดหมู่ไม่สำเร็จ' }, { status: 500 });
  }
}
