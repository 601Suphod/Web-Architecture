'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';

const projectTypes = [
  { key: 'residential', label: 'บ้านพักอาศัย' },
  { key: 'commercial', label: 'อาคารพาณิชย์' },
  { key: 'interior', label: 'งานภายใน' },
  { key: 'landscape', label: 'ภูมิทัศน์' },
  { key: 'other', label: 'อื่นๆ' },
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name:    '',
    email:   '',
    phone:   '',
    type:    '',
    budget:  searchParams.get('budget')  || '',
    message: searchParams.get('detail')  || '',
  });
  const [status, setStatus] = useState({ state: 'idle', error: '' });

  const update  = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setOption = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: 'loading', error: '' });
    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: [
          form.type && `ประเภท: ${projectTypes.find(p => p.key === form.type)?.label}`,
          form.budget && `งบประมาณ: ${form.budget}`,
          form.message,
        ].filter(Boolean).join('\n\n'),
      };
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'ส่งข้อความไม่สำเร็จ');
      }
      setStatus({ state: 'sent', error: '' });
      setForm({ name: '', email: '', phone: '', type: '', budget: '', message: '' });
      // clear pre-filled params from URL without navigation
      if (typeof window !== 'undefined' && (searchParams.get('budget') || searchParams.get('detail'))) {
        window.history.replaceState(null, '', '/contact');
      }
    } catch (err) {
      setStatus({ state: 'error', error: err.message });
    }
  }

  if (status.state === 'sent') {
    return (
      <div className="text-center py-8">
        <div className="w-12 h-12 mx-auto bg-ink text-white rounded-full flex items-center justify-center text-2xl">✓</div>
        <h3 className="mt-4 text-h3 font-semibold">ขอบคุณครับ</h3>
        <p className="mt-2 text-stone-600">
          เราได้รับข้อความของคุณแล้ว ทีมจะติดต่อกลับภายใน 1-2 วันทำการ
        </p>
        <button
          onClick={() => setStatus({ state: 'idle', error: '' })}
          className="mt-6 text-sm font-medium underline"
        >
          ส่งข้อความใหม่
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="ชื่อ-นามสกุล *">
          <input className="input" required value={form.name} onChange={update('name')} />
        </Field>
        <Field label="อีเมล *">
          <input className="input" type="email" required value={form.email} onChange={update('email')} />
        </Field>
        <Field label="เบอร์โทร">
          <input className="input" value={form.phone} onChange={update('phone')} placeholder="08X-XXX-XXXX" />
        </Field>
        <Field label="ประเภทโปรเจกต์">
          <select
            className="input"
            value={form.type}
            onChange={(e) => setOption('type', e.target.value)}
          >
            <option value="">— เลือก —</option>
            {projectTypes.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
          </select>
        </Field>
      </div>

      <Field label="งบประมาณ (ถ้ามี)">
        <input
          className="input"
          value={form.budget}
          onChange={update('budget')}
          placeholder="เช่น 5 ล้าน, 10–20M, ยังไม่แน่ใจ..."
        />
      </Field>

      <Field label="รายละเอียดโปรเจกต์ *">
        <textarea
          className="input"
          rows={5}
          required
          value={form.message}
          onChange={update('message')}
          placeholder="เช่น ที่ดิน 200 ตร.ว. ที่หัวหิน อยากได้บ้านสไตล์โมเดิร์น 3 ห้องนอน..."
        />
      </Field>

      {status.error && (
        <p className="text-red-700 text-sm bg-red-50 border border-red-200 px-3 py-2">
          {status.error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status.state === 'loading'}
          className="btn-primary btn-arrow disabled:opacity-50"
        >
          {status.state === 'loading' ? 'กำลังส่ง...' : 'ส่งข้อความ'}
        </button>
        <p className="text-xs text-stone-500">
          ข้อมูลของคุณจะถูกใช้เพื่อตอบกลับเท่านั้น
        </p>
      </div>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
    </label>
  );
}

