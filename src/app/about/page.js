import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import { getProfile } from '@/lib/profile';

export const metadata = { title: 'เกี่ยวกับ — About' };
export const revalidate = 60;

export default async function AboutPage() {
  const p = await getProfile();
  const stats = [
    { n: p.yearsExperience, suffix: '+', label: 'ปีประสบการณ์' },
    { n: p.projectsCount, suffix: '+', label: 'โปรเจกต์' },
    { n: p.awardsCount, label: 'รางวัล' },
    { n: p.teamSize, label: 'สมาชิกในทีม' },
  ].filter((s) => s.n);

  return (
    <PublicShell>
      <article className="section">
        <div className="container-x">
          {/* Header — resume style */}
          <header className="grid md:grid-cols-12 gap-8 lg:gap-12 mb-16">
            <div className="md:col-span-4">
              {p.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.photo}
                  alt={p.name}
                  className="w-full aspect-[4/5] object-cover bg-stone-100"
                />
              )}
            </div>
            <div className="md:col-span-8">
              <p className="text-sm font-medium text-stone-500">เกี่ยวกับ</p>
              <h1 className="mt-2 text-h1 font-semibold">{p.name}</h1>
              {p.role && <p className="mt-2 text-lg text-stone-600">{p.role}</p>}
              {p.headline && <p className="mt-4 text-lead text-stone-700 max-w-prose2">{p.headline}</p>}

              {/* Contact strip */}
              <dl className="mt-8 grid grid-cols-2 gap-y-4 gap-x-6 text-sm border-y border-stone-200 py-5">
                {p.email && (
                  <div>
                    <dt className="text-stone-500">Email</dt>
                    <dd><a href={`mailto:${p.email}`} className="hover:underline">{p.email}</a></dd>
                  </div>
                )}
                {p.phone && (
                  <div>
                    <dt className="text-stone-500">Phone</dt>
                    <dd><a href={`tel:${p.phone.replace(/\s/g, '')}`} className="hover:underline">{p.phone}</a></dd>
                  </div>
                )}
                {p.location && (
                  <div>
                    <dt className="text-stone-500">Location</dt>
                    <dd>{p.location}</dd>
                  </div>
                )}
                {p.licenseNo && (
                  <div>
                    <dt className="text-stone-500">License</dt>
                    <dd>{p.licenseNo}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary btn-arrow">ติดต่อสอบถามงาน</Link>
                <Link href="/portfolio" className="btn-outline">ดูผลงาน</Link>
              </div>
            </div>
          </header>

          {/* Stats */}
          {stats.length > 0 && (
            <section className="grid grid-cols-2 md:grid-cols-4 border-y border-stone-200 mb-16">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`py-6 px-4 ${i < stats.length - 1 ? 'md:border-r' : ''} border-stone-200`}
                >
                  <div className="text-3xl font-semibold tabular-nums">{s.n}{s.suffix || ''}</div>
                  <div className="text-sm text-stone-500 mt-1">{s.label}</div>
                </div>
              ))}
            </section>
          )}

          {/* Bio */}
          {p.bio && (
            <Section title="แนะนำตัว" id="bio">
              <div className="text-stone-700 leading-relaxed whitespace-pre-line max-w-prose2 text-base md:text-lg">
                {p.bio}
              </div>
            </Section>
          )}

          {/* Experience */}
          {p.experience?.length > 0 && (
            <Section title="ประสบการณ์ทำงาน" id="experience">
              <ol className="space-y-6">
                {p.experience.map((e, i) => (
                  <li key={i} className="grid md:grid-cols-12 gap-3 md:gap-6 pb-6 border-b border-stone-100 last:border-b-0">
                    <div className="md:col-span-3 text-sm text-stone-500">{e.period}</div>
                    <div className="md:col-span-9">
                      <h3 className="font-semibold">{e.role}</h3>
                      {e.company && <p className="text-sm text-stone-600 mt-0.5">{e.company}</p>}
                      {e.desc && <p className="text-stone-700 mt-2 leading-relaxed text-sm md:text-base">{e.desc}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {/* Education */}
          {p.education?.length > 0 && (
            <Section title="การศึกษา" id="education">
              <ol className="space-y-4">
                {p.education.map((e, i) => (
                  <li key={i} className="grid md:grid-cols-12 gap-3 md:gap-6">
                    <div className="md:col-span-3 text-sm text-stone-500">{e.year}</div>
                    <div className="md:col-span-9">
                      <p className="font-medium">{e.degree}</p>
                      {e.school && <p className="text-sm text-stone-600 mt-0.5">{e.school}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {/* Awards */}
          {p.awards?.length > 0 && (
            <Section title="รางวัลและการยกย่อง" id="awards">
              <ol className="space-y-4">
                {p.awards.map((a, i) => (
                  <li key={i} className="grid md:grid-cols-12 gap-3 md:gap-6">
                    <div className="md:col-span-3 text-sm text-stone-500">{a.year}</div>
                    <div className="md:col-span-9">
                      <p className="font-medium">{a.title}</p>
                      {a.body && <p className="text-sm text-stone-600 mt-0.5">{a.body}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {/* Skills */}
          {p.skills?.length > 0 && (
            <Section title="ทักษะ / Specialties" id="skills">
              <div className="flex flex-wrap gap-2">
                {p.skills.map((s, i) => (
                  <span key={i} className="border border-stone-300 px-3 py-1.5 text-sm">{s}</span>
                ))}
              </div>
            </Section>
          )}

          {/* Principles */}
          {p.principles?.length > 0 && (
            <Section title="หลักการทำงาน" id="principles">
              <div className="grid md:grid-cols-2 gap-6">
                {p.principles.map((pr, i) => (
                  <div key={i} className="border-l-2 border-ink pl-5">
                    <h3 className="font-semibold">{pr.title}</h3>
                    <p className="mt-2 text-stone-700 leading-relaxed text-sm md:text-base">{pr.desc}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* CTA */}
          <section className="mt-20 bg-stone-50 p-8 md:p-12 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-h3 font-semibold">สนใจทำงานร่วมกัน?</h2>
              <p className="mt-2 text-stone-600">ส่งรายละเอียดโปรเจกต์ของคุณ — ทีมจะติดต่อกลับภายใน 1-2 วันทำการ</p>
            </div>
            <div className="md:text-right">
              <Link href="/contact" className="btn-primary btn-arrow">ติดต่อสอบถามงาน</Link>
            </div>
          </section>
        </div>
      </article>
    </PublicShell>
  );
}

function Section({ title, id, children }) {
  return (
    <section id={id} className="mt-16 first:mt-0">
      <div className="grid md:grid-cols-12 gap-3 md:gap-6 mb-6">
        <h2 className="md:col-span-3 text-h3 font-semibold">{title}</h2>
        <div className="md:col-span-9 md:col-start-4">{children}</div>
      </div>
    </section>
  );
}
