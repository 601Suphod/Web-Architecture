'use client';
import { useState } from 'react';

export default function CategoriesClient({ initial, counts }) {
  const [items, setItems] = useState(initial);
  const [adding, setAdding] = useState(false);
  const [newCat, setNewCat] = useState({ slug: '', label: '', description: '' });
  const [busy, setBusy] = useState(null); // id or 'new'
  const [toast, setToast] = useState(null);

  function showToast(text, type = 'success') {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function addCategory(e) {
    e.preventDefault();
    if (!newCat.slug || !newCat.label) return;
    setBusy('new');
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newCat, order: items.length }),
    });
    setBusy(null);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || 'เพิ่มไม่สำเร็จ', 'error');
      return;
    }
    setItems([...items, data]);
    setNewCat({ slug: '', label: '', description: '' });
    setAdding(false);
    showToast('เพิ่มหมวดหมู่เรียบร้อย');
  }

  async function saveItem(item) {
    setBusy(item.id);
    const res = await fetch(`/api/categories/${item.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    setBusy(null);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || 'บันทึกไม่สำเร็จ', 'error');
      return;
    }
    setItems(items.map((x) => (x.id === item.id ? data : x)));
    showToast('บันทึกเรียบร้อย');
  }

  async function deleteItem(item) {
    const projectCount = counts[item.slug] || 0;
    if (projectCount > 0) {
      alert(`ไม่สามารถลบได้ — มีผลงาน ${projectCount} ชิ้นที่อยู่ในหมวดหมู่นี้`);
      return;
    }
    if (!confirm(`ลบหมวดหมู่ "${item.label}"?`)) return;
    setBusy(item.id);
    const res = await fetch(`/api/categories/${item.id}`, { method: 'DELETE' });
    setBusy(null);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      showToast(data.error || 'ลบไม่สำเร็จ', 'error');
      return;
    }
    setItems(items.filter((x) => x.id !== item.id));
    showToast('ลบเรียบร้อย');
  }

  async function move(idx, dir) {
    const j = idx + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[idx], next[j]] = [next[j], next[idx]];
    // Update order field
    const updated = next.map((x, i) => ({ ...x, order: i }));
    setItems(updated);
    // Persist
    await Promise.all([
      fetch(`/api/categories/${updated[idx].id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: updated[idx].order }),
      }),
      fetch(`/api/categories/${updated[j].id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: updated[j].order }),
      }),
    ]);
  }

  function updateField(id, key, value) {
    setItems(items.map((x) => (x.id === id ? { ...x, [key]: value } : x)));
  }

  return (
    <>
      {/* Add new */}
      <div className="bg-white border border-stone-200 mb-6">
        {!adding ? (
          <button
            onClick={() => setAdding(true)}
            className="w-full px-5 py-4 text-left text-sm font-medium hover:bg-stone-50 flex items-center gap-2"
          >
            <span className="w-6 h-6 inline-flex items-center justify-center bg-ink text-white text-sm">+</span>
            เพิ่มหมวดหมู่ใหม่
          </button>
        ) : (
          <form onSubmit={addCategory} className="p-5">
            <div className="grid md:grid-cols-12 gap-3">
              <div className="md:col-span-3">
                <label className="block text-xs text-stone-500 mb-1">Slug (URL)</label>
                <input
                  className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-ink"
                  placeholder="residential"
                  value={newCat.slug}
                  onChange={(e) => setNewCat({ ...newCat, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                  required
                />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs text-stone-500 mb-1">ชื่อ (ภาษาไทย)</label>
                <input
                  className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-ink"
                  placeholder="บ้านพักอาศัย"
                  value={newCat.label}
                  onChange={(e) => setNewCat({ ...newCat, label: e.target.value })}
                  required
                />
              </div>
              <div className="md:col-span-6">
                <label className="block text-xs text-stone-500 mb-1">คำอธิบาย</label>
                <input
                  className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-ink"
                  placeholder="คำอธิบายสั้น ๆ ที่จะแสดงในการ์ดบริการ"
                  value={newCat.description}
                  onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="submit" disabled={busy === 'new'} className="btn-primary disabled:opacity-50">
                {busy === 'new' ? 'กำลังเพิ่ม...' : 'เพิ่ม'}
              </button>
              <button
                type="button"
                onClick={() => { setAdding(false); setNewCat({ slug: '', label: '', description: '' }); }}
                className="btn-ghost"
              >ยกเลิก</button>
            </div>
          </form>
        )}
      </div>

      {/* List */}
      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="bg-white border border-stone-200 p-12 text-center text-stone-500">
            ยังไม่มีหมวดหมู่ — กดปุ่มด้านบนเพื่อเพิ่ม
          </div>
        ) : items.map((item, idx) => (
          <div key={item.id} className="bg-white border border-stone-200 p-5">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <button
                    onClick={() => move(idx, -1)}
                    disabled={idx === 0}
                    className="text-stone-400 hover:text-ink disabled:opacity-30 leading-none p-0.5"
                  >▲</button>
                  <button
                    onClick={() => move(idx, 1)}
                    disabled={idx === items.length - 1}
                    className="text-stone-400 hover:text-ink disabled:opacity-30 leading-none p-0.5"
                  >▼</button>
                </div>
                <span className="text-xs text-stone-400 tabular-nums">#{idx + 1}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-stone-500">
                  {counts[item.slug] || 0} ผลงาน
                </span>
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.active}
                    onChange={(e) => updateField(item.id, 'active', e.target.checked)}
                  />
                  Active
                </label>
                <button
                  onClick={() => saveItem(item)}
                  disabled={busy === item.id}
                  className="text-sm font-medium text-ink hover:underline disabled:opacity-50"
                >
                  {busy === item.id ? 'กำลังบันทึก...' : 'บันทึก'}
                </button>
                <button
                  onClick={() => deleteItem(item)}
                  className="text-sm text-red-600 hover:underline"
                >ลบ</button>
              </div>
            </div>
            <div className="grid md:grid-cols-12 gap-3">
              <div className="md:col-span-3">
                <label className="block text-xs text-stone-500 mb-1">Slug (URL)</label>
                <input
                  className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-ink font-mono"
                  value={item.slug}
                  onChange={(e) => updateField(item.id, 'slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                />
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs text-stone-500 mb-1">ชื่อ</label>
                <input
                  className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-ink"
                  value={item.label}
                  onChange={(e) => updateField(item.id, 'label', e.target.value)}
                />
              </div>
              <div className="md:col-span-6">
                <label className="block text-xs text-stone-500 mb-1">คำอธิบาย</label>
                <textarea
                  rows={2}
                  className="w-full px-3 py-2 border border-stone-300 text-sm focus:outline-none focus:border-ink"
                  value={item.description || ''}
                  onChange={(e) => updateField(item.id, 'description', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 text-sm shadow-lg animate-fade-up ${
            toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-ink text-white'
          }`}
        >
          {toast.text}
        </div>
      )}
    </>
  );
}
