import Link from 'next/link';
import PublicShell from '@/components/PublicShell';

export default function NotFound() {
  return (
    <PublicShell>
      <div className="min-h-[60vh] container-x flex flex-col justify-center">
        <p className="text-sm font-medium text-stone-500">404</p>
        <h1 className="mt-2 text-h1 font-semibold">ไม่พบหน้าที่คุณค้นหา</h1>
        <p className="mt-3 text-stone-600 max-w-prose2">
          หน้าที่คุณต้องการอาจถูกย้ายหรือไม่มีอยู่แล้ว ลองกลับไปหน้าหลักหรือดูผลงานทั้งหมดของเรา
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className="btn-primary btn-arrow">กลับสู่หน้าแรก</Link>
          <Link href="/portfolio" className="btn-outline">ดูผลงาน</Link>
        </div>
      </div>
    </PublicShell>
  );
}
