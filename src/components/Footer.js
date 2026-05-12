import Link from 'next/link';
import { getProfile } from '@/lib/profile';

export default async function Footer() {
  const p = await getProfile();
  return (
    <footer className="bg-stone-900 text-stone-200 mt-24">
      <div className="container-x py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-white text-lg font-semibold">Studio Atelier</h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-400 max-w-sm">
              {p.headline || 'พอร์ตโฟลิโอสถาปนิก ออกแบบและเซ็นรับรองโดยสถาปนิก'}
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">เมนู</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">หน้าแรก</Link></li>
              <li><Link href="/portfolio" className="hover:text-white">ผลงาน</Link></li>
              <li><Link href="/about" className="hover:text-white">เกี่ยวกับ</Link></li>
              <li><Link href="/contact" className="hover:text-white">ติดต่อ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">ติดต่อ</h4>
            <ul className="space-y-2 text-sm">
              {p.email && <li><a href={`mailto:${p.email}`} className="hover:text-white">{p.email}</a></li>}
              {p.phone && <li><a href={`tel:${p.phone.replace(/\s/g, '')}`} className="hover:text-white">{p.phone}</a></li>}
              {p.location && <li className="text-stone-400">{p.location}</li>}
            </ul>
            {(p.instagram || p.facebook || p.linkedin || p.line) && (
              <div className="flex gap-3 mt-4 text-sm">
                {p.instagram && <a href={p.instagram} className="hover:text-white" target="_blank" rel="noopener">Instagram</a>}
                {p.facebook && <a href={p.facebook} className="hover:text-white" target="_blank" rel="noopener">Facebook</a>}
                {p.linkedin && <a href={p.linkedin} className="hover:text-white" target="_blank" rel="noopener">LinkedIn</a>}
                {p.line && <span className="text-stone-400">LINE: {p.line}</span>}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="container-x py-5 flex flex-col md:flex-row justify-between gap-2 text-xs text-stone-500">
          <span>© {new Date().getFullYear()} Studio Atelier. All rights reserved.</span>
          {p.licenseNo && <span>เซ็นรับรองโดยสถาปนิก ใบอนุญาตเลขที่ {p.licenseNo}</span>}
        </div>
      </div>
    </footer>
  );
}
