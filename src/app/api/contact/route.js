import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendContactNotification } from '@/lib/mailer';

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const { name, email, phone, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  const stored = await prisma.message.create({
    data: { name, email, phone: phone || null, message },
  });

  try {
    await sendContactNotification({ name, email, phone, message });
  } catch (err) {
    console.error('[contact] mail failed', err);
  }

  return NextResponse.json({ ok: true, id: stored.id });
}
