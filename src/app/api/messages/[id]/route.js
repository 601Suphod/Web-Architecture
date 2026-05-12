import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSessionFromCookies } from '@/lib/auth';

export async function PATCH(req, { params }) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const message = await prisma.message.update({
    where: { id: Number(params.id) },
    data: { ...(typeof body.read === 'boolean' && { read: body.read }) },
  });
  return NextResponse.json(message);
}

export async function DELETE(_, { params }) {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await prisma.message.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ ok: true });
}
