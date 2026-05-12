'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfileForm({ initial }) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setList = (k, list) => set(k, list);

  async function uploadPhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true); setErr('');
    try {
      const fd = new FormData();
      fd.append('files', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'อัปโหลดไม่สำเร็จ');
      set('photo', data.urls[0]);
    } catch (e2) { setErr(e2.message); }
    finally { setUploading(false); e.target.value = ''; }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true); setErr(''); setMsg('');
    const res = await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setErr(data.error || 'บันทึกไม่สำเร็จ');
      return;
    }
    setMsg('บันทึกเรียบร้อย');
    router.refresh();
    setTimeout(() => setMsg(''), 2500);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-12">
      {/* Section: Basic */}
      <Section title="ข้อมูลพื้นฐาน" desc="ชื่อ ตำแหน่ง และข้อมูลติดต่อพื้นฐาน">
        <div className="grid md:grid-cols-2 gap-5">
          <Field label="ชื่อ-นามสกุล">
            <input className="ainput" value={form.name} onChange={(e) => set('name', e.target.value)} />
          </Field>
          <Field label="ตำแหน่ง">
            <input className="ainput" value={form.role} onChange={(e) => set('role', e.target.value)} placeholder="Principal Architect" />
          </Field>
          <Field label="หัวเรื่องสั้น (Headline)" full>
            <input className="ainput" value={form.headline} onChange={(e) => set('headline', e.target.value)} />
          </Field>
          <Field label="Email">
            <input className="ainput" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
          </Field>
          <Field label="เบอร์โทร">
            <input className="ainput" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
          </Field>
          <Field label="ที่อยู่/เมือง">
            <input className="ainput" value={form.location} onChange={(e) => set('location', e.target.value)} />
          </Field>
          <Field label="เลขใบอนุญาตสถาปนิก">
            <input className="ainput" value={form.licenseNo} onChange={(e) => set('licenseNo', e.target.value)} />
          </Field>
        </div>
      </Section>

      {/* Photo */}
      <Section title="ภาพโปรไฟล์" desc="ภาพที่จะแสดงในหน้าเกี่ยวกับเรา">
        <div className="flex items-start gap-6">
          {form.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.photo} alt="profile" className="w-32 h-40 object-cover bg-stone-100" />
          )}
          <div>
            <input type="file" accept="image/*" onChange={uploadPhoto} className="text-sm" />
            <p className="text-xs text-stone-500 mt-2">หรือใส่ URL:</p>
            <input
              className="ainput w-96 max-w-full mt-1"
              value={form.photo}
              onChange={(e) => set('photo', e.target.value)}
              placeholder="https://..."
            />
            {uploading && <p className="text-xs text-stone-500 mt-1">กำลังอัปโหลด...</p>}
          </div>
        </div>
      </Section>

      {/* Bio */}
      <Section title="แนะนำตัว / Bio" desc="ข้อความแนะนำตัวที่แสดงในหน้าเกี่ยวกับ (เว้นบรรทัดเพื่อขึ้นย่อหน้าใหม่ได้)">
        <textarea
          className="ainput"
          rows={8}
          value={form.bio}
          onChange={(e) => set('bio', e.target.value)}
        />
      </Section>

      {/* Stats */}
      <Section title="ตัวเลขสรุป" desc="แสดงเป็น stats bar ในหน้าแรกและหน้าเกี่ยวกับ">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Field label="ปีประสบการณ์">
            <input className="ainput" type="number" value={form.yearsExperience} onChange={(e) => set('yearsExperience', e.target.value)} />
          </Field>
          <Field label="โปรเจกต์ที่แล้วเสร็จ">
            <input className="ainput" type="number" value={form.projectsCount} onChange={(e) => set('projectsCount', e.target.value)} />
          </Field>
          <Field label="รางวัล">
            <input className="ainput" type="number" value={form.awardsCount} onChange={(e) => set('awardsCount', e.target.value)} />
          </Field>
          <Field label="สมาชิกในทีม">
            <input className="ainput" type="number" value={form.teamSize} onChange={(e) => set('teamSize', e.target.value)} />
          </Field>
        </div>
      </Section>

      {/* Education */}
      <Section title="การศึกษา" desc="">
        <RepeatableList
          value={form.education}
          onChange={(v) => setList('education', v)}
          fields={[
            { key: 'year', label: 'ปี', placeholder: '2010', size: 1 },
            { key: 'degree', label: 'วุฒิ', placeholder: 'M.Arch', size: 2 },
            { key: 'school', label: 'สถาบัน', placeholder: 'Chulalongkorn University', size: 3 },
          ]}
          addLabel="เพิ่มการศึกษา"
        />
      </Section>

      {/* Experience */}
      <Section title="ประสบการณ์ทำงาน" desc="">
        <RepeatableList
          value={form.experience}
          onChange={(v) => setList('experience', v)}
          fields={[
            { key: 'period', label: 'ช่วงเวลา', placeholder: '2015 — Present', size: 1 },
            { key: 'role', label: 'ตำแหน่ง', placeholder: 'Principal Architect', size: 2 },
            { key: 'company', label: 'บริษัท', placeholder: 'Studio Atelier', size: 2 },
            { key: 'desc', label: 'รายละเอียด', placeholder: 'ดูแลทีม 8 คน...', size: 3, textarea: true },
          ]}
          addLabel="เพิ่มประสบการณ์"
        />
      </Section>

      {/* Awards */}
      <Section title="รางวัลและการยกย่อง" desc="">
        <RepeatableList
          value={form.awards}
          onChange={(v) => setList('awards', v)}
          fields={[
            { key: 'year', label: 'ปี', placeholder: '2024', size: 1 },
            { key: 'title', label: 'รางวัล', placeholder: 'ASA Emerging Practice', size: 3 },
            { key: 'body', label: 'หน่วยงาน', placeholder: 'Association of Siamese Architects', size: 2 },
          ]}
          addLabel="เพิ่มรางวัล"
        />
      </Section>

      {/* Principles */}
      <Section title="หลักการทำงาน" desc="">
        <RepeatableList
          value={form.principles}
          onChange={(v) => setList('principles', v)}
          fields={[
            { key: 'title', label: 'หัวข้อ', placeholder: 'Context-driven', size: 2 },
            { key: 'desc', label: 'คำอธิบาย', placeholder: 'ทุกโปรเจกต์เริ่มจาก...', size: 4, textarea: true },
          ]}
          addLabel="เพิ่มหลักการ"
        />
      </Section>

      {/* Pricing Calculator */}
      <Section
        title="คำนวณราคา"
        desc="ตัวคำนวณงบประมาณเบื้องต้นที่จะแสดงในหน้าแรก ลูกค้าเลือกประเภทงาน กรอกจำนวนและขนาดห้อง แล้วเห็นค่าออกแบบและค่าก่อสร้างประมาณการ"
      >
        <div className="space-y-5">
          <Field label="หัวข้อ section" full>
            <input
              className="ainput"
              value={form.pricingTitle || ''}
              onChange={(e) => set('pricingTitle', e.target.value)}
              placeholder="ประเมินงบประมาณเบื้องต้น"
            />
          </Field>
          <Field label="คำอธิบาย / disclaimer (เว้นบรรทัดได้)" full>
            <textarea
              className="ainput"
              rows={3}
              value={form.pricingNote || ''}
              onChange={(e) => set('pricingNote', e.target.value)}
              placeholder="ราคาประเมินจากพื้นที่ใช้สอย..."
            />
          </Field>

          <div>
            <h3 className="text-sm font-semibold mb-1">ประเภทงานและห้องในแต่ละประเภท</h3>
            <p className="text-xs text-stone-500 mb-4">
              กำหนดอัตราค่าบริการและรายการห้อง (พร้อมขนาดและจำนวนเริ่มต้น) สำหรับแต่ละประเภทงาน
            </p>
            <TiersEditor
              value={form.pricingTiers}
              onChange={(v) => setList('pricingTiers', v)}
            />
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section title="ทักษะ / Specialties" desc="ใส่ทีละรายการ">
        <SimpleList
          value={form.skills}
          onChange={(v) => setList('skills', v)}
          placeholder="เช่น Concept Design"
          addLabel="เพิ่มทักษะ"
        />
      </Section>

      {/* Social */}
      <Section title="โซเชียลมีเดีย" desc="ใส่เฉพาะที่มี (เว้นว่างได้)">
        <div className="grid md:grid-cols-2 gap-5">
          <Field label="Instagram URL"><input className="ainput" value={form.instagram} onChange={(e) => set('instagram', e.target.value)} /></Field>
          <Field label="Facebook URL"><input className="ainput" value={form.facebook} onChange={(e) => set('facebook', e.target.value)} /></Field>
          <Field label="LinkedIn URL"><input className="ainput" value={form.linkedin} onChange={(e) => set('linkedin', e.target.value)} /></Field>
          <Field label="LINE ID"><input className="ainput" value={form.line} onChange={(e) => set('line', e.target.value)} /></Field>
        </div>
      </Section>

      {/* Sticky save bar */}
      <div className="sticky bottom-0 -mx-6 px-6 py-4 bg-white border-t border-stone-200 flex items-center gap-4 z-10">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
          {saving ? 'กำลังบันทึก...' : 'บันทึกการเปลี่ยนแปลง'}
        </button>
        {msg && <span className="text-sm text-green-700">✓ {msg}</span>}
        {err && <span className="text-sm text-red-700">{err}</span>}
      </div>

      <style jsx global>{`
        .ainput {
          width: 100%;
          padding: 0.55rem 0.75rem;
          background: #fff;
          border: 1px solid #d6d3d1;
          color: #111;
          font-size: 0.9rem;
          transition: border-color .15s;
        }
        .ainput:focus { outline: none; border-color: #111; }
      `}</style>
    </form>
  );
}

function Section({ title, desc, children }) {
  return (
    <section className="grid md:grid-cols-12 gap-6 pb-10 border-b border-stone-200">
      <div className="md:col-span-3">
        <h2 className="font-semibold">{title}</h2>
        {desc && <p className="text-xs text-stone-500 mt-1 leading-relaxed">{desc}</p>}
      </div>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

function Field({ label, children, full }) {
  return (
    <label className={`block ${full ? 'md:col-span-2' : ''}`}>
      <span className="block text-xs font-medium text-stone-600 mb-1.5">{label}</span>
      {children}
    </label>
  );
}

function RepeatableList({ value, onChange, fields, addLabel }) {
  const items = Array.isArray(value) ? value : [];
  const update = (idx, key, v) => {
    const next = [...items];
    next[idx] = { ...next[idx], [key]: v };
    onChange(next);
  };
  const add = () => onChange([...items, Object.fromEntries(fields.map((f) => [f.key, '']))]);
  const remove = (idx) => onChange(items.filter((_, i) => i !== idx));
  const move = (idx, dir) => {
    const j = idx + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[idx], next[j]] = [next[j], next[idx]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="bg-stone-50 border border-stone-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-stone-500">#{idx + 1}</span>
            <div className="flex gap-2 text-xs">
              <button type="button" onClick={() => move(idx, -1)} disabled={idx === 0} className="text-stone-500 hover:text-ink disabled:opacity-30">↑</button>
              <button type="button" onClick={() => move(idx, 1)} disabled={idx === items.length - 1} className="text-stone-500 hover:text-ink disabled:opacity-30">↓</button>
              <button type="button" onClick={() => remove(idx)} className="text-red-600 hover:underline">ลบ</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
            {fields.map((f) => (
              <div key={f.key} className={`md:col-span-${f.size || 2}`}>
                <span className="block text-xs text-stone-500 mb-1">{f.label}</span>
                {f.textarea ? (
                  <textarea
                    className="ainput"
                    rows={2}
                    placeholder={f.placeholder}
                    value={item[f.key] || ''}
                    onChange={(e) => update(idx, f.key, e.target.value)}
                  />
                ) : (
                  <input
                    className="ainput"
                    type={f.type || 'text'}
                    placeholder={f.placeholder}
                    value={item[f.key] ?? ''}
                    onChange={(e) =>
                      update(idx, f.key, f.type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)
                    }
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      <button type="button" onClick={add} className="text-sm border border-dashed border-stone-300 px-4 py-2 hover:bg-stone-50">
        + {addLabel}
      </button>
    </div>
  );
}

/* ── TiersEditor — pricing tiers with nested room config ─────────────────── */
function TiersEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];

  const updateTier = (idx, key, val) => {
    const next = [...items];
    next[idx] = { ...next[idx], [key]: val };
    onChange(next);
  };
  const addTier = () =>
    onChange([...items, { name: '', designFee: 0, constructionPrice: 0, rooms: [] }]);
  const removeTier = (idx) => onChange(items.filter((_, i) => i !== idx));
  const moveTier = (idx, dir) => {
    const j = idx + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[idx], next[j]] = [next[j], next[idx]];
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {items.map((tier, idx) => (
        <TierCard
          key={idx}
          tier={tier}
          idx={idx}
          total={items.length}
          onField={(key, val) => updateTier(idx, key, val)}
          onRemove={() => removeTier(idx)}
          onMove={(dir) => moveTier(idx, dir)}
          onRooms={(rooms) => updateTier(idx, 'rooms', rooms)}
        />
      ))}
      <button
        type="button"
        onClick={addTier}
        className="text-sm border border-dashed border-stone-300 px-4 py-2 hover:bg-stone-50"
      >
        + เพิ่มประเภทงาน
      </button>
    </div>
  );
}

function TierCard({ tier, idx, total, onField, onRemove, onMove, onRooms }) {
  const [roomsOpen, setRoomsOpen] = useState(false);
  const rooms = Array.isArray(tier.rooms) ? tier.rooms : [];

  return (
    <div className="border border-stone-200 bg-stone-50">
      {/* Tier header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-stone-200 bg-white">
        <span className="text-xs text-stone-500 font-medium">#{idx + 1}</span>
        <div className="flex gap-2 text-xs">
          <button type="button" onClick={() => onMove(-1)} disabled={idx === 0}
            className="text-stone-500 hover:text-ink disabled:opacity-30">↑</button>
          <button type="button" onClick={() => onMove(1)} disabled={idx === total - 1}
            className="text-stone-500 hover:text-ink disabled:opacity-30">↓</button>
          <button type="button" onClick={onRemove} className="text-red-600 hover:underline">ลบ</button>
        </div>
      </div>

      {/* Rate fields */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-6 gap-3">
        <div className="md:col-span-3">
          <span className="block text-xs text-stone-500 mb-1">ชื่อประเภทงาน</span>
          <input
            className="ainput"
            value={tier.name || ''}
            onChange={(e) => onField('name', e.target.value)}
            placeholder="บ้านพักอาศัย — มาตรฐาน"
          />
        </div>
        <div className="md:col-span-1">
          <span className="block text-xs text-stone-500 mb-1">ค่าออกแบบ (฿/ตร.ม.)</span>
          <input
            className="ainput"
            type="number"
            value={tier.designFee ?? ''}
            onChange={(e) => onField('designFee', e.target.value === '' ? 0 : Number(e.target.value))}
            placeholder="240"
          />
        </div>
        <div className="md:col-span-2">
          <span className="block text-xs text-stone-500 mb-1">ค่าก่อสร้างประมาณ (฿/ตร.ม.)</span>
          <input
            className="ainput"
            type="number"
            value={tier.constructionPrice ?? ''}
            onChange={(e) => onField('constructionPrice', e.target.value === '' ? 0 : Number(e.target.value))}
            placeholder="18000"
          />
        </div>
      </div>

      {/* Rooms collapsible */}
      <div className="border-t border-stone-200">
        <button
          type="button"
          onClick={() => setRoomsOpen((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-3 text-xs font-medium text-stone-600 hover:bg-stone-100 transition-colors"
        >
          <span>
            รายการห้อง
            <span className="ml-2 text-stone-400">({rooms.length} รายการ)</span>
          </span>
          <span className="text-stone-400">{roomsOpen ? '▲' : '▼'}</span>
        </button>
        {roomsOpen && (
          <div className="px-4 pb-4">
            <p className="text-[11px] text-stone-400 mb-3">
              กำหนดรายการห้อง ขนาดเริ่มต้น และจำนวนเริ่มต้นที่จะแสดงในตัวคำนวณ ลูกค้าสามารถแก้ไขได้เอง
            </p>
            <RoomEditor value={rooms} onChange={onRooms} />
          </div>
        )}
      </div>
    </div>
  );
}

function RoomEditor({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];

  const update = (idx, key, val) => {
    const next = [...items];
    next[idx] = { ...next[idx], [key]: val };
    onChange(next);
  };
  const add = () =>
    onChange([
      ...items,
      { key: `r${Date.now().toString(36)}`, name: '', unit: 'ห้อง', defaultSqm: 16, defaultCount: 1 },
    ]);
  const remove = (idx) => onChange(items.filter((_, i) => i !== idx));
  const move = (idx, dir) => {
    const j = idx + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[idx], next[j]] = [next[j], next[idx]];
    onChange(next);
  };

  return (
    <div className="space-y-2">
      {items.length > 0 && (
        <div className="grid grid-cols-12 gap-2 px-1 mb-1">
          <span className="col-span-3 text-[10px] text-stone-400">ชื่อห้อง</span>
          <span className="col-span-2 text-[10px] text-stone-400">หน่วย</span>
          <span className="col-span-2 text-[10px] text-stone-400">ตร.ม. เริ่มต้น</span>
          <span className="col-span-2 text-[10px] text-stone-400">จำนวนเริ่มต้น</span>
        </div>
      )}
      {items.map((room, idx) => (
        <div key={idx} className="bg-white border border-stone-200 p-2.5 grid grid-cols-12 gap-2 items-center">
          <div className="col-span-3">
            <input
              className="ainput text-sm"
              value={room.name || ''}
              onChange={(e) => update(idx, 'name', e.target.value)}
              placeholder="ห้องนอน"
            />
          </div>
          <div className="col-span-2">
            <input
              className="ainput text-sm"
              value={room.unit || ''}
              onChange={(e) => update(idx, 'unit', e.target.value)}
              placeholder="ห้อง"
            />
          </div>
          <div className="col-span-2">
            <input
              className="ainput text-sm"
              type="number"
              min={0}
              value={room.defaultSqm ?? ''}
              onChange={(e) => update(idx, 'defaultSqm', Number(e.target.value) || 0)}
              placeholder="16"
            />
          </div>
          <div className="col-span-2">
            <input
              className="ainput text-sm"
              type="number"
              min={0}
              value={room.defaultCount ?? ''}
              onChange={(e) => update(idx, 'defaultCount', Number(e.target.value) || 0)}
              placeholder="1"
            />
          </div>
          <div className="col-span-3 flex items-center gap-1.5 justify-end">
            <button type="button" onClick={() => move(idx, -1)} disabled={idx === 0}
              className="text-stone-400 hover:text-ink disabled:opacity-20 text-xs px-1">↑</button>
            <button type="button" onClick={() => move(idx, 1)} disabled={idx === items.length - 1}
              className="text-stone-400 hover:text-ink disabled:opacity-20 text-xs px-1">↓</button>
            <button type="button" onClick={() => remove(idx)}
              className="text-red-500 hover:text-red-700 text-xs px-1">ลบ</button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="text-xs border border-dashed border-stone-300 px-3 py-1.5 hover:bg-stone-50 mt-1"
      >
        + เพิ่มห้อง
      </button>
    </div>
  );
}

function SimpleList({ value, onChange, placeholder, addLabel }) {
  const items = Array.isArray(value) ? value : [];
  const update = (idx, v) => {
    const next = [...items];
    next[idx] = v;
    onChange(next);
  };
  const add = () => onChange([...items, '']);
  const remove = (idx) => onChange(items.filter((_, i) => i !== idx));

  return (
    <div className="space-y-2">
      {items.map((it, idx) => (
        <div key={idx} className="flex gap-2">
          <input className="ainput flex-1" placeholder={placeholder} value={it} onChange={(e) => update(idx, e.target.value)} />
          <button type="button" onClick={() => remove(idx)} className="text-red-600 text-sm px-2">ลบ</button>
        </div>
      ))}
      <button type="button" onClick={add} className="text-sm border border-dashed border-stone-300 px-4 py-2 hover:bg-stone-50">
        + {addLabel}
      </button>
    </div>
  );
}
