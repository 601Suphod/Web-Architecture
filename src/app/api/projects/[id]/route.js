import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionFromCookies } from '@/lib/auth';

export async function GET(_, { params }) {
  const project = await prisma.project.findUnique({ where: { id: Number(params.id) } });
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(project);
}

export async function PUT(req, { params }) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { title, category, year, area, location, description, coverImage, images, featured } = body;
  const project = await prisma.project.update({
    where: { id: Number(params.id) },
    data: {
      ...(title !== undefined && { title }),
      ...(category !== undefined && { category }),
      ...(year !== undefined && { year: Number(year) }),
      ...(area !== undefined && { area: area || null }),
      ...(location !== undefined && { location: location || null }),
      ...(description !== undefined && { description }),
      ...(coverImage !== undefined && { coverImage }),
      ...(images !== undefined && { images: JSON.stringify(Array.isArray(images) ? images : []) }),
      ...(featured !== undefined && { featured: !!featured }),
    },
  });
  return NextResponse.json(project);
}

export async function DELETE(_, { params }) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await prisma.project.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ ok: true });
}
