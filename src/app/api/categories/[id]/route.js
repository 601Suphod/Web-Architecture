import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionFromCookies } from '@/lib/auth';

export async function PUT(req, { params }) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { slug, label, description, order, active } = body;

  if (slug !== undefined && !/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: 'slug รูปแบบไม่ถูกต้อง' }, { status: 400 });
  }

  try {
    const cat = await prisma.category.update({
      where: { id: Number(params.id) },
      data: {
        ...(slug !== undefined && { slug }),
        ...(label !== undefined && { label }),
        ...(description !== undefined && { description: description || '' }),
        ...(order !== undefined && { order: Number(order) || 0 }),
        ...(active !== undefined && { active: !!active }),
      },
    });
    return NextResponse.json(cat);
  } catch (err) {
    if (err.code === 'P2002') {
      return NextResponse.json({ error: 'มี slug นี้อยู่แล้ว' }, { status: 409 });
    }
    return NextResponse.json({ error: 'อัปเดตไม่สำเร็จ' }, { status: 500 });
  }
}

export async function DELETE(_, { params }) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const cat = await prisma.category.findUnique({ where: { id: Number(params.id) } });
    if (!cat) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const inUse = await prisma.project.count({ where: { category: cat.slug } });
    if (inUse > 0) {
      return NextResponse.json(
        { error: `มีผลงาน ${inUse} ชิ้นที่อยู่ในหมวดหมู่นี้ ย้ายผลงานก่อนลบ` },
        { status: 409 }
      );
    }
    await prisma.category.delete({ where: { id: Number(params.id) } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'ลบไม่สำเร็จ' }, { status: 500 });
  }
}
