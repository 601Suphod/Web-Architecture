'use client';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProjectCard from '@/components/ProjectCard';
import { findLabel } from '@/lib/projects';

export default function GalleryClient({ projects, categories }) {
  const params = useSearchParams();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [year, setYear] = useState('all');

  useEffect(() => {
    const c = params.get('cat');
    if (c && (c === 'all' || categories.some((x) => x.slug === c))) setCat(c);
  }, [params, categories]);

  const years = useMemo(
    () => Array.from(new Set(projects.map((p) => p.year))).sort((a, b) => b - a),
    [projects]
  );

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return projects.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (year !== 'all' && String(p.year) !== String(year)) return false;
      if (!term) return true;
      return (
        p.title.toLowerCase().includes(term) ||
        (p.location || '').toLowerCase().includes(term) ||
        (p.description || '').toLowerCase().includes(term)
      );
    });
  }, [projects, q, cat, year]);

  return (
    <section className="container-x pb-24">
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur border-y border-stone-200 -mx-5 md:-mx-8 lg:-mx-12 px-5 md:px-8 lg:px-12 mb-8">
        <div className="py-3 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-1 text-sm">
            <Chip active={cat === 'all'} onClick={() => setCat('all')}>ทั้งหมด</Chip>
            {categories.map((c) => (
              <Chip key={c.slug} active={cat === c.slug} onClick={() => setCat(c.slug)}>
                {c.label}
              </Chip>
            ))}
          </div>
          <div className="flex-1" />
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="text-sm bg-white border border-stone-300 px-3 py-1.5 focus:outline-none focus:border-ink"
          >
            <option value="all">ทุกปี</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ค้นหา..."
            className="text-sm bg-white border border-stone-300 px-3 py-1.5 w-44 focus:outline-none focus:border-ink"
          />
        </div>
      </div>

      <div className="text-sm text-stone-500 mb-6">
        แสดง {filtered.length} จาก {projects.length} โปรเจกต์
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-lg text-stone-500">ไม่พบผลงานที่ตรงกับเงื่อนไข</p>
          <button
            onClick={() => { setQ(''); setCat('all'); setYear('all'); }}
            className="mt-4 text-sm font-medium underline"
          >ล้างตัวกรอง</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {filtered.map((p, i) => (
            <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${(i % 6) * 60}ms` }}>
              <ProjectCard
                project={p}
                priority={i < 3}
                categoryLabel={findLabel(categories, p.category)}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm border transition-all duration-200 ${
        active
          ? 'bg-ink text-white border-ink'
          : 'bg-white border-stone-300 text-stone-700 hover:border-ink hover:scale-[1.02]'
      }`}
    >
      {children}
    </button>
  );
}
