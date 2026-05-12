'use client';
import { useMemo, useState } from 'react';

const fmt = (n) => new Intl.NumberFormat('th-TH', { maximumFractionDigits: 0 }).format(n);
const BUFFER_RATIO = 0.3;

/* ── Fallback rooms for tiers that have none configured ──────────────────── */
const FALLBACK_ROOMS_MAP = [
  {
    match: ['บ้านพักอาศัย'],
    rooms: [
      { key: 'bedroom',  name: 'ห้องนอน',           unit: 'ห้อง', defaultSqm: 16, defaultCount: 3 },
      { key: 'bathroom', name: 'ห้องน้ำ',            unit: 'ห้อง', defaultSqm: 5,  defaultCount: 2 },
      { key: 'kitchen',  name: 'ห้องครัว',           unit: 'ห้อง', defaultSqm: 12, defaultCount: 1 },
      { key: 'living',   name: 'ห้องนั่งเล่น',       unit: 'ห้อง', defaultSqm: 20, defaultCount: 1 },
      { key: 'dining',   name: 'ห้องรับประทานอาหาร', unit: 'ห้อง', defaultSqm: 12, defaultCount: 1 },
      { key: 'garage',   name: 'โรงจอดรถ',           unit: 'คัน',  defaultSqm: 16, defaultCount: 1 },
    ],
  },
  {
    match: ['อาคารพาณิชย์'],
    rooms: [
      { key: 'office',   name: 'พื้นที่สำนักงาน', unit: 'โซน',  defaultSqm: 50, defaultCount: 2 },
      { key: 'meeting',  name: 'ห้องประชุม',       unit: 'ห้อง', defaultSqm: 30, defaultCount: 2 },
      { key: 'lobby',    name: 'โถงต้อนรับ',       unit: 'แห่ง', defaultSqm: 25, defaultCount: 1 },
      { key: 'bathroom', name: 'ห้องน้ำ',          unit: 'ห้อง', defaultSqm: 8,  defaultCount: 2 },
      { key: 'storage',  name: 'ห้องเก็บของ',      unit: 'ห้อง', defaultSqm: 10, defaultCount: 1 },
      { key: 'parking',  name: 'ที่จอดรถ',         unit: 'คัน',  defaultSqm: 25, defaultCount: 4 },
    ],
  },
  {
    match: ['ตกแต่ง', 'ภายใน'],
    rooms: [
      { key: 'living',   name: 'ห้องนั่งเล่น', unit: 'ห้อง', defaultSqm: 25, defaultCount: 1 },
      { key: 'bedroom',  name: 'ห้องนอน',      unit: 'ห้อง', defaultSqm: 16, defaultCount: 2 },
      { key: 'bathroom', name: 'ห้องน้ำ',      unit: 'ห้อง', defaultSqm: 6,  defaultCount: 2 },
      { key: 'kitchen',  name: 'ห้องครัว',     unit: 'ห้อง', defaultSqm: 12, defaultCount: 1 },
      { key: 'dining',   name: 'ห้องอาหาร',    unit: 'ห้อง', defaultSqm: 12, defaultCount: 1 },
    ],
  },
  {
    match: ['ภูมิทัศน์'],
    rooms: [
      { key: 'garden',   name: 'สวน',             unit: 'โซน',  defaultSqm: 80, defaultCount: 1 },
      { key: 'pool',     name: 'สระว่ายน้ำ',       unit: 'แห่ง', defaultSqm: 40, defaultCount: 0 },
      { key: 'patio',    name: 'เฉลียง / Terrace', unit: 'แห่ง', defaultSqm: 20, defaultCount: 1 },
      { key: 'driveway', name: 'ทางรถเข้า',        unit: 'แห่ง', defaultSqm: 30, defaultCount: 1 },
    ],
  },
];

function getFallbackRooms(tierName) {
  if (!tierName) return FALLBACK_ROOMS_MAP[0].rooms;
  for (const preset of FALLBACK_ROOMS_MAP) {
    if (preset.match.some((m) => tierName.includes(m))) return preset.rooms;
  }
  return FALLBACK_ROOMS_MAP[0].rooms;
}

function getTierRooms(tier) {
  if (Array.isArray(tier?.rooms) && tier.rooms.length > 0) return tier.rooms;
  return getFallbackRooms(tier?.name);
}

/* ── Main component ──────────────────────────────────────────────────────── */
export default function PricingCalculator({ title, note, tiers }) {
  const validTiers = (tiers || []).filter(
    (t) => t.name && (Number(t.designFee) > 0 || Number(t.constructionPrice) > 0)
  );

  const [tierIdx, setTierIdx] = useState(0);
  // roomInputs[tierIdx][roomKey] = { count, sqm }  — persists per-tier across tab switches
  const [roomInputs, setRoomInputs] = useState({});
  const [services, setServices] = useState({ design: true, construction: true });

  const tier = validTiers[tierIdx] ?? validTiers[0];
  const rooms = useMemo(() => (tier ? getTierRooms(tier) : []), [tier]);

  /* helpers */
  const getRV = (roomKey, field, def) =>
    roomInputs[tierIdx]?.[roomKey]?.[field] ?? def;

  const setRV = (roomKey, field, rawVal) => {
    const val = field === 'count'
      ? Math.max(0, Number(rawVal) || 0)
      : rawVal; // keep string while typing for sqm
    setRoomInputs((prev) => ({
      ...prev,
      [tierIdx]: {
        ...(prev[tierIdx] || {}),
        [roomKey]: {
          ...(prev[tierIdx]?.[roomKey] || {}),
          [field]: val,
        },
      },
    }));
  };

  const toggleService = (k) => setServices((s) => ({ ...s, [k]: !s[k] }));

  /* calculation */
  const result = useMemo(() => {
    if (!tier) return null;
    const td = roomInputs[tierIdx] || {};
    const netArea = rooms.reduce((sum, r) => {
      const count = td[r.key]?.count ?? (r.defaultCount ?? 0);
      const sqm   = td[r.key]?.sqm   ?? (r.defaultSqm   ?? 0);
      return sum + (Number(count) || 0) * (Number(sqm) || 0);
    }, 0);
    const buffer       = Math.round(netArea * BUFFER_RATIO);
    const totalArea    = netArea + buffer;
    const designFee    = services.design       ? totalArea * (Number(tier.designFee)       || 0) : 0;
    const construction = services.construction ? totalArea * (Number(tier.constructionPrice) || 0) : 0;
    return { netArea, buffer, totalArea, designFee, construction, total: designFee + construction };
  }, [roomInputs, tierIdx, tier, rooms, services]);

  /* build pre-filled URL for contact form */
  const buildContactUrl = () => {
    if (!tier) return '/contact';
    const td = roomInputs[tierIdx] || {};
    const roomLines = rooms
      .map((r) => ({
        r,
        count: Number(td[r.key]?.count ?? r.defaultCount ?? 0) || 0,
        sqm:   Number(td[r.key]?.sqm   ?? r.defaultSqm   ?? 0) || 0,
      }))
      .filter(({ count }) => count > 0)
      .map(({ r, count, sqm }) =>
        `  • ${r.name}: ${count} ${r.unit} × ${sqm} ตร.ม. = ${fmt(count * sqm)} ตร.ม.`
      )
      .join('\n');

    const lines = [
      `ประเภทงาน: ${tier.name}`,
      `\nรายการห้อง:`,
      roomLines || '  (ไม่ระบุ)',
      `\nพื้นที่ก่อสร้างรวม (รวม 30%): ${fmt(result?.totalArea || 0)} ตร.ม.`,
      services.design       && result?.designFee    ? `ค่าออกแบบ: ฿ ${fmt(result.designFee)}`          : null,
      services.construction && result?.construction ? `ค่าก่อสร้างประมาณการ: ฿ ${fmt(result.construction)}` : null,
    ].filter(Boolean).join('\n');

    const params = new URLSearchParams({
      budget: (services.design || services.construction) ? `฿ ${fmt(result?.total || 0)}` : '',
      detail: lines,
    });
    return `/contact?${params.toString()}`;
  };

  if (!validTiers.length) return null;

  return (
    <section className="section">
      <div className="container-x">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-stone-500">Pricing</p>
          <h2 className="mt-1 text-h2 font-semibold">{title || 'ประเมินงบประมาณเบื้องต้น'}</h2>
          {note && (
            <p className="mt-3 text-sm text-stone-500 leading-relaxed max-w-2xl whitespace-pre-line">{note}</p>
          )}
        </div>

        {/* Building-type tabs */}
        <div className="flex flex-wrap gap-2 pb-7 mb-8 border-b border-stone-200">
          {validTiers.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setTierIdx(i)}
              className={`px-5 py-2.5 text-sm font-medium border transition-all duration-200 ${
                i === tierIdx
                  ? 'bg-ink text-white border-ink'
                  : 'bg-white border-stone-300 text-stone-700 hover:border-ink'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* ── Room cards ───────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium text-stone-400 uppercase tracking-widest mb-4">
              กรอกจำนวนและขนาดห้องที่ต้องการ
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {rooms.map((room) => {
                const count = getRV(room.key, 'count', room.defaultCount ?? 0);
                const sqm   = getRV(room.key, 'sqm',   room.defaultSqm   ?? 0);
                const subtotal = (Number(count) || 0) * (Number(sqm) || 0);
                return (
                  <div
                    key={room.key}
                    className={`bg-white border p-4 transition-colors ${
                      Number(count) > 0 ? 'border-stone-400' : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="text-sm font-medium leading-snug">{room.name}</div>

                    {/* Count stepper */}
                    <div className="mt-3">
                      <div className="text-[10px] text-stone-400 mb-1.5 uppercase tracking-wider">
                        จำนวน ({room.unit})
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRV(room.key, 'count', (Number(count) || 0) - 1)}
                          disabled={Number(count) === 0}
                          className="w-7 h-7 border border-stone-300 flex items-center justify-center text-base hover:bg-stone-50 hover:border-ink transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          −
                        </button>
                        <span className="text-lg font-semibold tabular-nums w-6 text-center select-none">
                          {count}
                        </span>
                        <button
                          type="button"
                          onClick={() => setRV(room.key, 'count', (Number(count) || 0) + 1)}
                          className="w-7 h-7 border border-stone-300 flex items-center justify-center text-base hover:bg-stone-50 hover:border-ink transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Sqm input */}
                    <div className="mt-3">
                      <div className="text-[10px] text-stone-400 mb-1.5 uppercase tracking-wider">
                        ขนาด (ตร.ม.)
                      </div>
                      <input
                        type="number"
                        min={0}
                        value={sqm}
                        onChange={(e) => setRV(room.key, 'sqm', e.target.value)}
                        onBlur={(e) => setRV(room.key, 'sqm', Number(e.target.value) || 0)}
                        className="w-full border border-stone-200 focus:border-ink focus:outline-none px-2 py-1.5 text-sm tabular-nums"
                        placeholder="ตร.ม."
                      />
                    </div>

                    <div className="mt-3 text-[11px] text-stone-400 tabular-nums border-t border-stone-100 pt-2.5">
                      รวม {fmt(subtotal)} ตร.ม.
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Results panel ────────────────────────────────────────── */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white border border-stone-200">

              {/* Service selection */}
              <div className="p-5 md:p-6 border-b border-stone-200">
                <p className="text-[11px] font-medium text-stone-400 uppercase tracking-widest mb-4">
                  คิดรวม
                </p>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={services.design}
                      onChange={() => toggleService('design')}
                      className="mt-0.5 w-4 h-4 accent-ink cursor-pointer"
                    />
                    <div>
                      <div className="text-sm font-medium text-stone-700">ค่าออกแบบ</div>
                      <div className="text-[11px] text-stone-400 mt-0.5">
                        ฿{fmt(Number(tier?.designFee))} / ตร.ม.
                      </div>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={services.construction}
                      onChange={() => toggleService('construction')}
                      className="mt-0.5 w-4 h-4 accent-ink cursor-pointer"
                    />
                    <div>
                      <div className="text-sm font-medium text-stone-700">ค่าก่อสร้างประมาณการ</div>
                      <div className="text-[11px] text-stone-400 mt-0.5">
                        ฿{fmt(Number(tier?.constructionPrice))} / ตร.ม.
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Area breakdown */}
              <div className="p-5 md:p-6 border-b border-stone-200">
                <p className="text-[11px] font-medium text-stone-400 uppercase tracking-widest mb-4">
                  พื้นที่ก่อสร้าง
                </p>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-600">พื้นที่ใช้สอยสุทธิ</span>
                    <span className="tabular-nums font-medium">{fmt(result?.netArea || 0)} ตร.ม.</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-400">
                    <span>+ โครงสร้าง / ระเบียง / ผนัง (30%)</span>
                    <span className="tabular-nums">+{fmt(result?.buffer || 0)} ตร.ม.</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-semibold border-t border-stone-200 pt-2.5">
                    <span>พื้นที่ก่อสร้างรวม</span>
                    <span className="tabular-nums">{fmt(result?.totalArea || 0)} ตร.ม.</span>
                  </div>
                </div>
              </div>

              {/* Cost breakdown — only render rows for checked services */}
              {(services.design || services.construction) && (
                <div className="p-5 md:p-6 border-b border-stone-200">
                  <p className="text-[11px] font-medium text-stone-400 uppercase tracking-widest mb-4">
                    งบประมาณโดยประมาณ
                  </p>
                  <div className="space-y-4">
                    {services.design && (
                      <div className="flex items-start justify-between gap-3 text-sm">
                        <div>
                          <div className="text-stone-700">ค่าออกแบบ</div>
                          <div className="text-[11px] text-stone-400 mt-0.5">
                            ฿{fmt(Number(tier?.designFee))} × {fmt(result?.totalArea || 0)} ตร.ม.
                          </div>
                        </div>
                        <span className="tabular-nums font-medium whitespace-nowrap">
                          ฿ {fmt(result?.designFee || 0)}
                        </span>
                      </div>
                    )}
                    {services.construction && (
                      <div className="flex items-start justify-between gap-3 text-sm">
                        <div>
                          <div className="text-stone-700">ค่าก่อสร้างประมาณการ</div>
                          <div className="text-[11px] text-stone-400 mt-0.5">
                            ฿{fmt(Number(tier?.constructionPrice))} × {fmt(result?.totalArea || 0)} ตร.ม.
                          </div>
                        </div>
                        <span className="tabular-nums font-medium whitespace-nowrap">
                          ฿ {fmt(result?.construction || 0)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Grand total + CTA */}
              <div className="p-5 md:p-6">
                <div>
                  <div className="text-xs text-stone-500">รวมโดยประมาณ</div>
                  <div className="mt-1 text-2xl md:text-3xl font-semibold tabular-nums">
                    {(services.design || services.construction)
                      ? `฿ ${fmt(result?.total || 0)}`
                      : <span className="text-stone-400">—</span>}
                  </div>
                </div>
                <a
                  href={buildContactUrl()}
                  className="mt-5 btn-primary btn-arrow block text-center"
                >
                  ส่งรายละเอียดเพิ่มเติม
                </a>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-stone-400 leading-relaxed">
              * ราคาเป็นการประมาณการเบื้องต้นเท่านั้น ราคาจริงขึ้นอยู่กับสเปกวัสดุ สภาพพื้นที่
              และความซับซ้อนของแบบ
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
