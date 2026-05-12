import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getCategories } from '@/lib/projects';
import DeleteButton from './DeleteButton';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [projects, unreadCount, totalMessages, categories] = await Promise.all([
    prisma.project.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.message.count({ where: { read: false } }),
    prisma.message.count(),
    getCategories({ activeOnly: false }),
  ]);

  const cats = new Map(categories.map((c) => [c.slug, c.label]));
  const featuredCount = projects.filter((p) => p.featured).length;

  const stats = [
    { label: 'ผลงานทั้งหมด', value: projects.length, href: '/admin' },
    { label: 'ผลงานเด่น', value: featuredCount, href: '/admin' },
    { label: 'หมวดหมู่', value: categories.length, href: '/admin/categories' },
    { label: 'ข้อความใหม่', value: unreadCount, href: '/admin/messages', highlight: unreadCount > 0 },
  ];

  return (
    <main className="p-5 md:p-8 lg:p-10">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold">ภาพรวม</h1>
          <p className="text-sm text-stone-500 mt-1">จัดการเนื้อหาและผลงานของเว็บไซต์</p>
        </div>
        <Link href="/admin/projects/new" className="btn-primary btn-arrow">เพิ่มผลงานใหม่</Link>
      </header>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-10">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className={`bg-white border p-5 hover:border-ink transition-colors ${
              s.highlight ? 'border-ink' : 'border-stone-200'
            }`}
          >
            <div className="text-xs text-stone-500">{s.label}</div>
            <div className="mt-2 text-2xl md:text-3xl font-semibold tabular-nums">
              {s.value}
              {s.highlight && <span className="ml-2 inline-block w-2 h-2 bg-red-500 rounded-full align-middle" />}
            </div>
          </Link>
        ))}
      </div>

      {/* Projects table */}
      <section className="bg-white border border-stone-200">
        <header className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
          <h2 className="font-semibold">จัดการผลงาน</h2>
          <span className="text-xs text-stone-500">{projects.length} รายการ</span>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-left text-xs text-stone-500 uppercase">
              <tr>
                <th className="px-4 py-3 w-14"></th>
                <th className="px-4 py-3">ชื่อโปรเจกต์</th>
                <th className="px-4 py-3">หมวดหมู่</th>
                <th className="px-4 py-3 w-20">ปี</th>
                <th className="px-4 py-3 w-16">เด่น</th>
                <th className="px-4 py-3 text-right w-32">การจัดการ</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id} className="border-t border-stone-100 hover:bg-stone-50/50">
                  <td className="px-4 py-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.coverImage} alt="" className="w-12 h-12 object-cover bg-stone-100" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{p.title}</div>
                    {p.location && <div className="text-xs text-stone-500 mt-0.5">{p.location}</div>}
                  </td>
                  <td className="px-4 py-3 text-stone-600">{cats.get(p.category) || p.category}</td>
                  <td className="px-4 py-3 text-stone-600 tabular-nums">{p.year}</td>
                  <td className="px-4 py-3">{p.featured ? '★' : ''}</td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <Link href={`/admin/projects/${p.id}/edit`} className="text-ink hover:underline mr-4">
                      แก้ไข
                    </Link>
                    <DeleteButton id={p.id} />
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-stone-500">
                    ยังไม่มีผลงาน —{' '}
                    <Link href="/admin/projects/new" className="underline">เพิ่มผลงานแรก</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-xs text-stone-500 mt-6">
        ข้อความทั้งหมด {totalMessages} ข้อความ ·{' '}
        <Link href="/admin/messages" className="underline">ดูข้อความ →</Link>
      </p>
    </main>
  );
}
