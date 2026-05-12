import { prisma } from '@/lib/prisma';
import CategoriesClient from './CategoriesClient';

export const dynamic = 'force-dynamic';

export default async function AdminCategoriesPage() {
  let categories = [];
  try {
    categories = await prisma.category.findMany({
      orderBy: [{ order: 'asc' }, { id: 'asc' }],
    });
  } catch (e) {
    // table may not exist yet
  }

  // Count projects per category
  const counts = {};
  try {
    const grouped = await prisma.project.groupBy({
      by: ['category'],
      _count: { _all: true },
    });
    for (const g of grouped) counts[g.category] = g._count._all;
  } catch {}

  return (
    <main className="p-5 md:p-8 lg:p-10">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold">หมวดหมู่ผลงาน</h1>
        <p className="text-sm text-stone-500 mt-1">
          เพิ่ม แก้ไข หรือลบหมวดหมู่ — ใช้เป็นตัวกรองในหน้าผลงานและการ์ดบริการในหน้าแรก
        </p>
      </header>
      <CategoriesClient initial={categories} counts={counts} />
    </main>
  );
}
