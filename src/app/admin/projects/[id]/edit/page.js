import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProjectForm from '@/components/ProjectForm';
import { prisma } from '@/lib/prisma';
import { getCategories } from '@/lib/projects';

export const dynamic = 'force-dynamic';

export default async function EditProjectPage({ params }) {
  const [project, categories] = await Promise.all([
    prisma.project.findUnique({ where: { id: Number(params.id) } }),
    getCategories({ activeOnly: false }),
  ]);
  if (!project) notFound();
  return (
    <main className="p-5 md:p-8 lg:p-10">
      <div className="text-sm text-stone-500 mb-2">
        <Link href="/admin" className="hover:text-ink">ภาพรวม</Link>
        <span className="mx-2">/</span>
        <span>แก้ไขผลงาน</span>
      </div>
      <h1 className="text-2xl md:text-3xl font-semibold mb-8">แก้ไข: {project.title}</h1>
      <ProjectForm mode="edit" initial={project} categories={categories} />
    </main>
  );
}
