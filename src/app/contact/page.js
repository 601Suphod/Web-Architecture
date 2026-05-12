import { Suspense } from 'react';
import PublicShell from '@/components/PublicShell';
import ContactForm from './ContactForm';
import { getProfile } from '@/lib/profile';

export const metadata = { title: 'ติดต่อสอบถาม — Contact' };
export const revalidate = 60;

const faqs = [
  { q: 'ขอประเมินงานเบื้องต้นได้ไหม?', a: 'ได้ครับ ทีมยินดีประเมินขอบเขตงานและงบประมาณเบื้องต้นโดยไม่มีค่าใช้จ่าย หลังจากที่เราเข้าใจโปรเจกต์ของคุณ' },
  { q: 'ระยะเวลาออกแบบประมาณเท่าไหร่?', a: 'บ้านพักทั่วไปใช้เวลาออกแบบ 2-4 เดือน อาคารพาณิชย์ขนาดกลาง 4-8 เดือน ขึ้นกับความซับซ้อนและการแก้ไขแบบ' },
  { q: 'ทีมเซ็นรับรองแบบให้ด้วยไหม?', a: 'ใช่ครับ ทุกแบบที่ส่งมอบเซ็นรับรองโดยสถาปนิกที่ได้รับใบอนุญาตจากสภาสถาปนิก' },
  { q: 'ทำงานนอกกรุงเทพได้ไหม?', a: 'ทำงานทั่วประเทศ และมีประสบการณ์โปรเจกต์ในเชียงใหม่ ภูเก็ต และต่างประเทศ' },
];

export default async function ContactPage() {
  const p = await getProfile();
  const blocks = [
    p.email && { label: 'Email', value: p.email, href: `mailto:${p.email}` },
    p.phone && { label: 'Phone', value: p.phone, href: `tel:${p.phone.replace(/\s/g, '')}` },
    p.location && { label: 'Studio', value: p.location },
    { label: 'Hours', value: 'จันทร์ – ศุกร์, 09:00 – 18:00' },
    p.licenseNo && { label: 'License', value: p.licenseNo },
  ].filter(Boolean);

  return (
    <PublicShell>
      <section className="container-x section">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="text-sm font-medium text-stone-500">ติดต่อสอบถาม</p>
            <h1 className="mt-2 text-h1 font-semibold">คุยกันเรื่องโปรเจกต์ของคุณ</h1>
            <p className="mt-4 text-stone-600 leading-relaxed">
              เล่าให้เราฟังเกี่ยวกับโปรเจกต์ของคุณ — ทั้งสิ่งที่อยากได้ ที่ดิน
              งบประมาณคร่าว ๆ และระยะเวลา ทีมจะติดต่อกลับภายใน 1-2 วันทำการ
            </p>

            <dl className="mt-8 space-y-3">
              {blocks.map((b) => (
                <div key={b.label} className="grid grid-cols-3 gap-3 py-3 border-b border-stone-200 text-sm">
                  <dt className="text-stone-500">{b.label}</dt>
                  <dd className="col-span-2 font-medium">
                    {b.href ? <a href={b.href} className="hover:underline">{b.value}</a> : b.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-7">
            <div className="bg-stone-50 border border-stone-200 p-6 md:p-10">
              <Suspense fallback={<div className="h-64 flex items-center justify-center text-stone-400 text-sm">กำลังโหลด...</div>}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x pb-20">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <h2 className="text-h2 font-semibold">คำถามที่พบบ่อย</h2>
            <p className="mt-3 text-stone-600">หากไม่พบคำตอบที่ต้องการ สามารถส่งคำถามผ่านฟอร์มได้</p>
          </div>
          <div className="md:col-span-8">
            <div className="border-t border-stone-200">
              {faqs.map((f, i) => (
                <details key={i} className="border-b border-stone-200 group">
                  <summary className="flex justify-between items-center cursor-pointer py-5 list-none">
                    <span className="font-medium pr-4">{f.q}</span>
                    <span className="text-2xl text-stone-400 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="pb-5 text-stone-600 leading-relaxed">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
