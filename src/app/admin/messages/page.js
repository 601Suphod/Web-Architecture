import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import MessagesClient from './MessagesClient';

export const dynamic = 'force-dynamic';

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({ orderBy: { createdAt: 'desc' } });
  const unread = messages.filter((m) => !m.read).length;
  return (
    <main className="p-5 md:p-8 lg:p-10">
      <div className="text-sm text-stone-500 mb-2">
        <Link href="/admin" className="hover:text-ink">ภาพรวม</Link>
        <span className="mx-2">/</span>
        <span>ข้อความ</span>
      </div>
      <h1 className="text-2xl md:text-3xl font-semibold">ข้อความจากลูกค้า</h1>
      <p className="text-stone-500 mt-1 text-sm mb-8">
        ทั้งหมด {messages.length} ข้อความ {unread > 0 && `· ใหม่ ${unread} รายการ`}
      </p>
      <MessagesClient initial={messages} />
    </main>
  );
}
