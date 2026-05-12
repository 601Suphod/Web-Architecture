'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { categoryLabel as fallbackLabel, findLabel } from '@/lib/projects';

export default function HeroSlider({ slides, headline, subhead, categories }) {
  const labelFor = categories?.length
    ? (slug) => findLabel(categories, slug)
    : fallbackLabel;
  const [i, setI] = useState(0);
  const timer = useRef(null);
  const n = slides.length;

  useEffect(() => {
    if (n <= 1) return;
    timer.current = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(timer.current);
  }, [n]);

  if (!n) return null;

  return (
    <section className="container-x pt-8 md:pt-12">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        {/* Left: text */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <span className="chip">Studio Atelier</span>
          <h1 className="mt-5 text-h1 font-semibold tracking-tight">
            {headline || 'ออกแบบบ้านและอาคาร เซ็นรับรองโดยสถาปนิก'}
          </h1>
          <p className="mt-5 text-lead text-stone-600 max-w-xl">
            {subhead || 'สตูดิโอสถาปัตยกรรมที่ออกแบบบ้าน อาคารพาณิชย์ งานภายใน และภูมิทัศน์ — เริ่มต้นโปรเจกต์กับสถาปนิกที่ได้รับใบอนุญาต'}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/portfolio" className="btn-primary btn-arrow">ดูผลงานทั้งหมด</Link>
            <Link href="/contact" className="btn-outline">สอบถามงาน</Link>
          </div>
        </div>

        {/* Right: image slider */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-stone-100">
            {slides.map((s, idx) => (
              <div
                key={s.id}
                className={`absolute inset-0 transition-opacity duration-700 ${idx === i ? 'opacity-100' : 'opacity-0'}`}
                aria-hidden={idx !== i}
              >
                <Link href={`/portfolio/${s.id}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.coverImage} alt={s.title} className="w-full h-full object-cover" />
                </Link>
              </div>
            ))}

            {/* Project label overlay */}
            <div className="absolute left-4 bottom-4 right-4 flex items-end justify-between gap-3 pointer-events-none">
              <div className="bg-white/95 backdrop-blur px-4 py-2 pointer-events-auto">
                <p className="text-xs text-stone-500">
                  {labelFor(slides[i].category)} · {slides[i].year}
                </p>
                <Link href={`/portfolio/${slides[i].id}`} className="text-sm font-medium hover:text-stone-600">
                  {slides[i].title}
                </Link>
              </div>
              <div className="flex gap-1 pointer-events-auto">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    aria-label={`ภาพที่ ${idx + 1}`}
                    onClick={() => setI(idx)}
                    className={`w-8 h-1 transition-colors ${idx === i ? 'bg-ink' : 'bg-white/70 hover:bg-white'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
