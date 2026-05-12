'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CATEGORIES as FALLBACK_CATEGORIES } from '@/lib/projects';

export default function ProjectForm({ initial, mode = 'create', categories }) {
  const cats = categories?.length ? categories : FALLBACK_CATEGORIES;
  const router = useRouter();
  const [form, setForm] = useState({
    title: initial?.title || '',
    category: initial?.category || cats[0]?.slug || 'residential',
    year: initial?.year || new Date().getFullYear(),
    area: initial?.area || '',
    location: initial?.location || '',
    description: initial?.description || '',
    coverImage: initial?.coverImage || '',
    images: initial?.images ? (typeof initial.images === 'string' ? JSON.parse(initial.images) : initial.images) : [],
    featured: !!initial?.featured,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })); }

  async function uploadFiles(e, target) {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true); setError('');
    try {
      const fd = new FormData();
      for (const f of files) fd.append('files', f);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'อัปโหลดไม่สำเร็จ');
      if (target === 'cover') update('coverImage', data.urls[0]);
      else update('images', [...form.images, ...data.urls]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  function removeImage(idx) {
    update('images', form.images.filter((_, i) => i !== idx));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true); setError('');
    try {
      const url = mode === 'edit' ? `/api/projects/${initial.id}` : '/api/projects';
      const method = mode === 'edit' ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'บันทึกไม่สำเร็จ');
      }
      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 max-w-3xl">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="label">ชื่อโปรเจกต์ *</label>
          <input className="input" required value={form.title} onChange={(e) => update('title', e.target.value)} />
        </div>
        <div>
          <label className="label">ประเภท *</label>
          <select className="input" value={form.category} onChange={(e) => update('category', e.target.value)}>
            {cats.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label">ปี *</label>
          <input className="input" type="number" required value={form.year} onChange={(e) => update('year', e.target.value)} />
        </div>
        <div>
          <label className="label">พื้นที่</label>
          <input className="input" value={form.area} onChange={(e) => update('area', e.target.value)} placeholder="320 sqm" />
        </div>
        <div className="md:col-span-2">
          <label className="label">ที่ตั้ง</label>
          <input className="input" value={form.location} onChange={(e) => update('location', e.target.value)} />
        </div>
      </div>

      <div>
        <label className="label">รายละเอียด *</label>
        <textarea className="input" rows={6} required value={form.description} onChange={(e) => update('description', e.target.value)} />
      </div>

      <div>
        <label className="label">ภาพปก *</label>
        {form.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={form.coverImage} alt="cover" className="w-48 h-32 object-cover mb-3" />
        )}
        <input type="file" accept="image/*" onChange={(e) => uploadFiles(e, 'cover')} />
      </div>

      <div>
        <label className="label">ภาพแกลเลอรี่ (อัปโหลดหลายรูปพร้อมกัน)</label>
        <input type="file" accept="image/*" multiple onChange={(e) => uploadFiles(e, 'gallery')} />
        {form.images.length > 0 && (
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mt-3">
            {form.images.map((src, i) => (
              <div key={i} className="relative group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="w-full h-24 object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 bg-black/70 text-white text-xs w-6 h-6 opacity-0 group-hover:opacity-100"
                >×</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.featured}
          onChange={(e) => update('featured', e.target.checked)}
        />
        แสดงเป็นผลงานเด่น (Featured) บนหน้าแรก
      </label>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex gap-3 pt-4">
        <button type="submit" disabled={saving || uploading} className="btn-primary disabled:opacity-50">
          {saving ? 'กำลังบันทึก...' : mode === 'edit' ? 'บันทึกการแก้ไข' : 'เพิ่มผลงาน'}
        </button>
        <button type="button" onClick={() => router.push('/admin')} className="btn-outline">
          ยกเลิก
        </button>
        {uploading && <span className="text-sm text-stone-500 self-center">กำลังอัปโหลด...</span>}
      </div>
    </form>
  );
}
