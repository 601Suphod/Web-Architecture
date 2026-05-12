'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DeleteButton({ id }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onDelete() {
    if (!confirm('ยืนยันการลบผลงานนี้?')) return;
    setLoading(true);
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    setLoading(false);
    if (res.ok) router.refresh();
    else alert('ลบไม่สำเร็จ');
  }

  return (
    <button onClick={onDelete} disabled={loading} className="text-red-600 hover:underline disabled:opacity-50">
      {loading ? 'กำลังลบ...' : 'ลบ'}
    </button>
  );
}
