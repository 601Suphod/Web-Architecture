'use client';
import { useState } from 'react';

export default function MessagesClient({ initial }) {
  const [messages, setMessages] = useState(initial);

  async function toggleRead(m) {
    const res = await fetch(`/api/messages/${m.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ read: !m.read }),
    });
    if (res.ok) {
      setMessages((list) => list.map((x) => (x.id === m.id ? { ...x, read: !x.read } : x)));
    }
  }

  async function remove(id) {
    if (!confirm('ลบข้อความนี้?')) return;
    const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
    if (res.ok) setMessages((list) => list.filter((x) => x.id !== id));
  }

  if (messages.length === 0) {
    return <p className="text-center text-stone-500 py-20">ยังไม่มีข้อความ</p>;
  }

  return (
    <div className="space-y-3">
      {messages.map((m) => (
        <div
          key={m.id}
          className={`bg-white border p-5 ${m.read ? 'border-stone-200' : 'border-ink'}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="font-medium">{m.name}</h3>
                {!m.read && <span className="text-xs px-2 py-0.5 bg-ink text-paper">ใหม่</span>}
              </div>
              <p className="text-sm text-stone-500 mt-0.5">
                {m.email}{m.phone ? ` · ${m.phone}` : ''} ·{' '}
                {new Date(m.createdAt).toLocaleString('th-TH')}
              </p>
            </div>
            <div className="flex gap-3 text-sm whitespace-nowrap">
              <button onClick={() => toggleRead(m)} className="text-stone-600 hover:text-ink">
                {m.read ? 'ทำเป็นยังไม่อ่าน' : 'ทำเป็นอ่านแล้ว'}
              </button>
              <button onClick={() => remove(m.id)} className="text-red-600 hover:underline">ลบ</button>
            </div>
          </div>
          <p className="mt-4 text-stone-700 whitespace-pre-line leading-relaxed">{m.message}</p>
          <a
            href={`mailto:${m.email}?subject=Re: Your inquiry`}
            className="inline-block mt-4 text-sm underline"
          >
            ตอบกลับทางอีเมล →
          </a>
        </div>
      ))}
    </div>
  );
}
