import { notFound } from 'next/navigation';
import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import Lightbox from '@/components/Lightbox';
import { prisma } from '@/lib/prisma';
import { getCategories, findLabel, parseImages } from '@/lib/projects';

export async function generateMetadata({ params }) {
  const project = await prisma.project.findUnique({ where: { id: Number(params.id) } });
  if (!project) return { title: 'Not found' };
  return {
    title: project.title,
    description: project.description.slice(0, 160),
    openGraph: { images: [project.coverImage] },
  };
}

export default async function ProjectDetailPage({ params }) {
  const project = await prisma.project.findUnique({ where: { id: Number(params.id) } });
  if (!project) notFound();
  const images = parseImages(project.images);

  const [next, prev, categories] = await Promise.all([
    prisma.project.findFirst({ where: { id: { gt: project.id } }, orderBy: { id: 'asc' } }),
    prisma.project.findFirst({ where: { id: { lt: project.id } }, orderBy: { id: 'desc' } }),
    getCategories(),
  ]);
  const catLabel = findLabel(categories, project.category);

  const facts = [
    { k: 'ประเภท', v: catLabel },
    { k: 'ปี', v: project.year },
    project.area && { k: 'พื้นที่', v: project.area },
    project.location && { k: 'ที่ตั้ง', v: project.location },
  ].filter(Boolean);

  return (
    <PublicShell>
      <article className="pb-24">
        {/* Breadcrumb */}
        <div className="container-x pt-6 text-sm text-stone-500">
          <Link href="/" className="hover:text-ink">หน้าแรก</Link>
          <span className="mx-2">/</span>
          <Link href="/portfolio" className="hover:text-ink">ผลงาน</Link>
          <span className="mx-2">/</span>
          <span className="text-stone-700">{project.title}</span>
        </div>

        {/* Title */}
        <header className="container-x pt-8 pb-10">
          <p className="text-sm font-medium text-stone-500">
            {catLabel} · {project.year}
          </p>
          <h1 className="mt-2 text-h1 font-semibold">{project.title}</h1>
          {project.location && (
            <p className="mt-2 text-stone-600">{project.location}</p>
          )}
        </header>

        {/* Hero image */}
        <div className="container-x">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full max-h-[80vh] object-cover bg-stone-100"
          />
        </div>

        {/* Facts + description */}
        <section className="container-x grid md:grid-cols-12 gap-8 lg:gap-12 mt-12">
          <aside className="md:col-span-4">
            <dl className="border-t border-stone-200">
              {facts.map((f) => (
                <div key={f.k} className="grid grid-cols-3 gap-3 py-3 border-b border-stone-200 text-sm">
                  <dt className="text-stone-500">{f.k}</dt>
                  <dd className="col-span-2 font-medium">{f.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
          <div className="md:col-span-8">
            <h2 className="text-h3 font-semibold mb-4">เกี่ยวกับโปรเจกต์</h2>
            <div className="text-stone-700 leading-relaxed whitespace-pre-line text-base md:text-lg max-w-prose2">
              {project.description}
            </div>
          </div>
        </section>

        {/* Gallery */}
        {images.length > 0 && (
          <section className="container-x mt-16">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="text-h3 font-semibold">แกลเลอรี่</h2>
              <span className="text-sm text-stone-500">{images.length} ภาพ · คลิกเพื่อขยาย</span>
            </div>
            <Lightbox images={images} alt={project.title} />
          </section>
        )}

        {/* Prev / Next */}
        <nav className="container-x mt-20 grid md:grid-cols-2 gap-px bg-stone-200 border border-stone-200">
          {prev ? (
            <Link href={`/portfolio/${prev.id}`} className="bg-white p-6 hover:bg-stone-50 transition-colors group">
              <p className="text-xs text-stone-500">โปรเจกต์ก่อนหน้า</p>
              <p className="mt-1 font-semibold group-hover:text-stone-600">← {prev.title}</p>
            </Link>
          ) : <div className="bg-white" />}
          {next ? (
            <Link href={`/portfolio/${next.id}`} className="bg-white p-6 hover:bg-stone-50 transition-colors text-right group">
              <p className="text-xs text-stone-500">โปรเจกต์ถัดไป</p>
              <p className="mt-1 font-semibold group-hover:text-stone-600">{next.title} →</p>
            </Link>
          ) : <div className="bg-white" />}
        </nav>

        {/* Inquiry CTA */}
        <section className="container-x mt-12">
          <div className="bg-stone-50 p-8 grid md:grid-cols-2 gap-4 items-center">
            <p className="text-stone-700">สนใจผลงานลักษณะนี้? พูดคุยกับสตูดิโอเพื่อเริ่มต้นโปรเจกต์ของคุณ</p>
            <div className="md:text-right">
              <Link href="/contact" className="btn-primary btn-arrow">สอบถามงาน</Link>
            </div>
          </div>
        </section>
      </article>
    </PublicShell>
  );
}
