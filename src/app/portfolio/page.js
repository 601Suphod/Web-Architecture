import PublicShell from '@/components/PublicShell';
import { prisma } from '@/lib/prisma';
import { getCategories } from '@/lib/projects';
import GalleryClient from './GalleryClient';

export const metadata = { title: 'ผลงาน — Portfolio' };
export const revalidate = 30;

export default async function PortfolioPage() {
  const [projects, categories] = await Promise.all([
    prisma.project.findMany({ orderBy: [{ year: 'desc' }, { createdAt: 'desc' }] }),
    getCategories(),
  ]);
  return (
    <PublicShell>
      <section className="container-x pt-10 md:pt-14 pb-8">
        <p className="text-sm font-medium text-stone-500">Portfolio</p>
        <h1 className="mt-2 text-h1 font-semibold">ผลงานทั้งหมด</h1>
        <p className="mt-4 text-stone-600 max-w-prose2">
          คัดสรรผลงานสถาปัตยกรรม งานออกแบบภายใน และภูมิสถาปัตยกรรม
          ตั้งแต่แนวคิดจนถึงงานก่อสร้างจริง
        </p>
      </section>
      <GalleryClient projects={projects} categories={categories} />
    </PublicShell>
  );
}
