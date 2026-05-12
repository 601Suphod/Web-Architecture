import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import HeroSlider from '@/components/HeroSlider';
import ProjectCard from '@/components/ProjectCard';
import ServiceCard from '@/components/ServiceCard';
import PricingCalculator from '@/components/PricingCalculator';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import { prisma } from '@/lib/prisma';
import { getProfile } from '@/lib/profile';
import { getCategories, findLabel } from '@/lib/projects';

export const revalidate = 60;

export default async function HomePage() {
  const [featured, recent, profile, categories] = await Promise.all([
    prisma.project.findMany({ where: { featured: true }, orderBy: { createdAt: 'desc' }, take: 4 }),
    prisma.project.findMany({ orderBy: [{ year: 'desc' }, { createdAt: 'desc' }], take: 6 }),
    getProfile(),
    getCategories(),
  ]);
  const heroSlides = (featured.length ? featured : recent).slice(0, 4);

  const stats = [
    { n: profile.yearsExperience, suffix: '+', label: 'ปีประสบการณ์' },
    { n: profile.projectsCount, suffix: '+', label: 'โปรเจกต์' },
    { n: profile.awardsCount, label: 'รางวัล' },
    { n: profile.teamSize, label: 'สมาชิกในทีม' },
  ].filter((s) => s.n);

  return (
    <PublicShell>
      <HeroSlider
        slides={heroSlides}
        headline={profile.headline}
        subhead={profile.bio?.split('\n')[0]}
        categories={categories}
      />

      {/* Stats */}
      {stats.length > 0 && (
        <section className="container-x mt-16 md:mt-20">
          <Reveal>
            <div className="border-y border-stone-200 grid grid-cols-2 md:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`py-6 px-4 text-center md:text-left ${
                    i < stats.length - 1 ? 'md:border-r' : ''
                  } border-stone-200`}
                >
                  <div className="text-2xl md:text-3xl font-semibold tabular-nums">
                    <CountUp to={s.n} suffix={s.suffix || ''} />
                  </div>
                  <div className="text-sm text-stone-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* Services from Categories */}
      {categories.length > 0 && (
        <section className="section">
          <div className="container-x">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
              <Reveal>
                <p className="text-sm font-medium text-stone-500">บริการของเรา</p>
                <h2 className="text-h2 font-semibold mt-1">ออกแบบครบทุกประเภทงาน</h2>
              </Reveal>
              <Reveal delay={1}>
                <Link href="/portfolio" className="text-sm font-medium hover:underline">
                  ดูผลงานทั้งหมด →
                </Link>
              </Reveal>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {categories.map((c, i) => (
                <Reveal key={c.id} delay={Math.min(i + 1, 4)}>
                  <ServiceCard category={c} index={i} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing Calculator */}
      <Reveal>
        <PricingCalculator
          title={profile.pricingTitle}
          note={profile.pricingNote}
          tiers={profile.pricingTiers}
        />
      </Reveal>

      {/* Featured Works */}
      {featured.length > 0 && (
        <section className="section bg-stone-50">
          <div className="container-x">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
              <Reveal>
                <p className="text-sm font-medium text-stone-500">ผลงานคัดสรร</p>
                <h2 className="text-h2 font-semibold mt-1">โปรเจกต์ที่ภูมิใจ</h2>
              </Reveal>
              <Reveal delay={1}>
                <Link href="/portfolio" className="btn-outline btn-arrow">ดูทั้งหมด</Link>
              </Reveal>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featured.slice(0, 3).map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i + 1, 4)}>
                  <ProjectCard
                    project={p}
                    priority={i === 0}
                    categoryLabel={findLabel(categories, p.category)}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About teaser */}
      <section className="section">
        <div className="container-x grid md:grid-cols-12 gap-10 items-start">
          <Reveal className="md:col-span-5">
            {profile.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photo}
                alt={profile.name}
                className="w-full aspect-[4/5] object-cover bg-stone-100"
              />
            )}
          </Reveal>
          <Reveal className="md:col-span-7" delay={1}>
            <p className="text-sm font-medium text-stone-500">เกี่ยวกับ</p>
            <h2 className="text-h2 font-semibold mt-1">{profile.name}</h2>
            <p className="text-stone-500 mt-1">{profile.role}</p>
            <div className="mt-6 text-stone-700 leading-relaxed whitespace-pre-line">
              {profile.bio}
            </div>
            <Link
              href="/about"
              className="inline-block mt-6 font-medium border-b border-ink pb-0.5 hover:text-stone-600"
            >
              ดูข้อมูลทั้งหมด →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Recent index */}
      {recent.length > 0 && (
        <section className="section bg-stone-50">
          <div className="container-x">
            <Reveal>
              <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
                <h2 className="text-h2 font-semibold">ผลงานล่าสุด</h2>
                <Link href="/portfolio" className="text-sm font-medium hover:underline">
                  ดูทั้งหมด →
                </Link>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="bg-white border border-stone-200">
                <ul className="divide-y divide-stone-200">
                  {recent.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/portfolio/${p.id}`}
                        className="grid grid-cols-12 gap-3 items-center px-5 py-4 hover:bg-stone-50 transition-colors"
                      >
                        <span className="col-span-1 text-xs text-stone-400 tabular-nums">
                          {String(p.id).padStart(2, '0')}
                        </span>
                        <span className="col-span-7 md:col-span-5 font-medium">{p.title}</span>
                        <span className="hidden md:block md:col-span-3 text-sm text-stone-500">
                          {findLabel(categories, p.category)}
                        </span>
                        <span className="col-span-3 md:col-span-2 text-sm text-stone-500 text-right md:text-left">
                          {p.location || '—'}
                        </span>
                        <span className="col-span-1 text-sm text-stone-500 tabular-nums text-right">{p.year}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="bg-ink text-white p-10 md:p-16 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-h2 font-semibold">มีโปรเจกต์ในใจ?</h2>
                <p className="mt-3 text-stone-300 leading-relaxed">
                  เล่ารายละเอียดให้เราฟัง — ทีมยินดีประเมินขอบเขตงานและงบประมาณเบื้องต้นโดยไม่มีค่าใช้จ่าย
                </p>
              </div>
              <div className="md:text-right">
                <Link href="/contact" className="btn-on-dark btn-arrow">เริ่มต้นโปรเจกต์</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicShell>
  );
}
