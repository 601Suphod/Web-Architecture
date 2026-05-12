import Link from 'next/link';
import { getProfile } from '@/lib/profile';
import ProfileForm from './ProfileForm';

export const dynamic = 'force-dynamic';

export default async function AdminProfilePage() {
  const profile = await getProfile();
  return (
    <main className="p-5 md:p-8 lg:p-10">
      <div className="text-sm text-stone-500 mb-2">
        <Link href="/admin" className="hover:text-ink">ภาพรวม</Link>
        <span className="mx-2">/</span>
        <span>โปรไฟล์ / About</span>
      </div>
      <h1 className="text-2xl md:text-3xl font-semibold">โปรไฟล์ / About</h1>
      <p className="text-stone-500 mt-1 text-sm mb-8">
        ข้อมูลทั้งหมดที่กรอกในหน้านี้จะแสดงในหน้า "เกี่ยวกับ" ของเว็บไซต์
      </p>
      <ProfileForm initial={profile} />
    </main>
  );
}
