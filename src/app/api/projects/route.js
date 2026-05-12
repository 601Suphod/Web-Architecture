import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionFromCookies } from '@/lib/auth';

export async function GET() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(projects);
}

export async function POST(req) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { title, category, year, area, location, description, coverImage, images, featured } = body;
  if (!title || !category || !year || !description || !coverImage) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }
  const project = await prisma.project.create({
    data: {
      title,
      category,
      year: Number(year),
      area: area || null,
      location: location || null,
      description,
      coverImage,
      images: JSON.stringify(Array.isArray(images) ? images : []),
      featured: !!featured,
    },
  });
  return NextResponse.json(project, { status: 201 });
}
