import Link from 'next/link';
import ProjectForm from '@/components/ProjectForm';
import { getCategories } from '@/lib/projects';

export default async function NewProjectPage() {
  const categories = await getCategories({ activeOnly: false });
  return (
    <main className="p-5 md:p-8 lg:p-10">
      <div className="text-sm text-stone-500 mb-2">
        <Link href="/admin" className="hover:text-ink">ภาพรวม</Link>
        <span className="mx-2">/</span>
        <span>เพิ่มผลงาน</span>
      </div>
      <h1 className="text-2xl md:text-3xl font-semibold mb-8">เพิ่มผลงานใหม่</h1>
      <ProjectForm mode="create" categories={categories} />
    </main>
  );
}
