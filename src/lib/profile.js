import { prisma } from './prisma';

const DEFAULT = {
  id: 1,
  name: 'ภูธาดา ชัยรัตน์',
  role: 'Principal Architect',
  headline: 'สถาปนิกผู้ก่อตั้ง Studio Atelier — ออกแบบบ้านและอาคาร เซ็นรับรองโดยสถาปนิก',
  bio:
    'สถาปนิกที่มีประสบการณ์การออกแบบมากว่า 15 ปี ทั้งในประเทศไทยและต่างประเทศ ผ่านโปรเจกต์ที่หลากหลายตั้งแต่บ้านพักอาศัยไปจนถึงอาคารพาณิชย์ขนาดกลาง\n\nเชื่อว่าสถาปัตยกรรมที่ดีต้องเริ่มจากการรับฟัง — ทั้งความต้องการของลูกค้า ลักษณะที่ดิน และเงื่อนไขทางสภาพอากาศ ทุกโปรเจกต์จึงถูกออกแบบเฉพาะตัว ไม่ใช้แบบสำเร็จรูป',
  photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',
  email: 'hello@studioatelier.co',
  phone: '+66 2 000 0000',
  location: 'Bangkok, Thailand',
  licenseNo: 'XX-XXXX',
  yearsExperience: 15,
  projectsCount: 80,
  awardsCount: 12,
  teamSize: 8,
  education: [
    { year: '2010', degree: 'M.Arch (Architecture)', school: 'Chulalongkorn University' },
    { year: '2007', degree: 'B.Arch', school: 'Chulalongkorn University' },
  ],
  experience: [
    { period: '2015 — Present', role: 'Principal Architect & Founder', company: 'Studio Atelier', desc: 'ก่อตั้งและบริหารสตูดิโอ ดูแลงานออกแบบและทีม 8 คน' },
    { period: '2011 — 2015', role: 'Senior Architect', company: 'International Practice, Singapore', desc: 'ดูแลโปรเจกต์โรงแรมและอาคารพาณิชย์ในเอเชียตะวันออกเฉียงใต้' },
    { period: '2007 — 2011', role: 'Architect', company: 'A49 Limited', desc: 'งานออกแบบบ้านพักและคอนโดมิเนียม' },
  ],
  awards: [
    { year: '2024', title: 'ASA Emerging Practice', body: 'Association of Siamese Architects' },
    { year: '2022', title: 'ASA Architectural Design Award', body: 'Association of Siamese Architects' },
    { year: '2020', title: 'Design Excellence — Residential', body: 'Thailand Property Awards' },
  ],
  skills: ['Concept Design', 'Schematic Design', 'Design Development', 'Construction Documentation', 'Site Supervision', 'Interior Design', '3D Visualization', 'Sustainable Design'],
  services: [
    { title: 'บ้านพักอาศัย', desc: 'บ้านเฉพาะตัวที่ออกแบบจากวิถีชีวิต บริบทที่ดิน และสภาพอากาศ' },
    { title: 'อาคารพาณิชย์', desc: 'ออฟฟิศ โรงแรม และอาคารพาณิชย์ที่ใส่ใจประสบการณ์ผู้ใช้' },
    { title: 'งานออกแบบภายใน', desc: 'งานภายในเชิงสถาปัตยกรรม รวมงานก่อสร้างและเฟอร์นิเจอร์' },
    { title: 'ภูมิทัศน์', desc: 'งานภูมิทัศน์ที่ทำงานร่วมกับสถาปัตยกรรมและธรรมชาติ' },
  ],
  principles: [
    { title: 'Context-driven', desc: 'ทุกโปรเจกต์เริ่มจากความเข้าใจที่ดิน วัฒนธรรม และผู้ใช้' },
    { title: 'Material-honest', desc: 'เลือกวัสดุที่จริงใจกับการใช้งานและบริบทท้องถิ่น' },
    { title: 'Light & space', desc: 'ออกแบบโดยคำนึงถึงแสงธรรมชาติและสัดส่วนพื้นที่' },
    { title: 'Detail-obsessed', desc: 'ใส่ใจรายละเอียดทุกจุดต่อ ตั้งแต่งานหลักไปถึงเฟอร์นิเจอร์' },
  ],
  // Pricing calculator
  pricingTitle: 'ประเมินงบประมาณเบื้องต้น',
  pricingNote:
    'ราคาประเมินจากพื้นที่ใช้สอย × อัตราต่อตารางเมตร เป็นเพียงตัวเลขเบื้องต้น ราคาจริงขึ้นกับสเปกวัสดุ ระยะเวลาก่อสร้าง และความซับซ้อนของแบบ — สอบถามเพิ่มเติมผ่านฟอร์มติดต่อ',
  pricingTiers: [
    {
      name: 'บ้านพักอาศัย — มาตรฐาน', designFee: 240, constructionPrice: 18000,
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
      name: 'บ้านพักอาศัย — พรีเมียม', designFee: 350, constructionPrice: 25000,
      rooms: [
        { key: 'bedroom',  name: 'ห้องนอน',           unit: 'ห้อง', defaultSqm: 20, defaultCount: 3 },
        { key: 'bathroom', name: 'ห้องน้ำ',            unit: 'ห้อง', defaultSqm: 7,  defaultCount: 3 },
        { key: 'kitchen',  name: 'ห้องครัว',           unit: 'ห้อง', defaultSqm: 15, defaultCount: 1 },
        { key: 'living',   name: 'ห้องนั่งเล่น',       unit: 'ห้อง', defaultSqm: 30, defaultCount: 1 },
        { key: 'dining',   name: 'ห้องรับประทานอาหาร', unit: 'ห้อง', defaultSqm: 18, defaultCount: 1 },
        { key: 'study',    name: 'ห้องทำงาน',          unit: 'ห้อง', defaultSqm: 15, defaultCount: 1 },
        { key: 'garage',   name: 'โรงจอดรถ',           unit: 'คัน',  defaultSqm: 20, defaultCount: 2 },
      ],
    },
    {
      name: 'อาคารพาณิชย์', designFee: 280, constructionPrice: 20000,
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
      name: 'ตกแต่งภายใน', designFee: 200, constructionPrice: 12000,
      rooms: [
        { key: 'living',   name: 'ห้องนั่งเล่น', unit: 'ห้อง', defaultSqm: 25, defaultCount: 1 },
        { key: 'bedroom',  name: 'ห้องนอน',      unit: 'ห้อง', defaultSqm: 16, defaultCount: 2 },
        { key: 'bathroom', name: 'ห้องน้ำ',      unit: 'ห้อง', defaultSqm: 6,  defaultCount: 2 },
        { key: 'kitchen',  name: 'ห้องครัว',     unit: 'ห้อง', defaultSqm: 12, defaultCount: 1 },
        { key: 'dining',   name: 'ห้องอาหาร',    unit: 'ห้อง', defaultSqm: 12, defaultCount: 1 },
      ],
    },
  ],
  instagram: '',
  facebook: '',
  linkedin: '',
  line: '',
};

const JSON_FIELDS = ['education', 'experience', 'awards', 'skills', 'services', 'principles', 'pricingTiers'];

function decode(row) {
  if (!row) return DEFAULT;
  // Merge with DEFAULT so any newly-added fields (not yet in regenerated client) fall back
  const out = { ...DEFAULT, ...row };
  for (const k of JSON_FIELDS) {
    const raw = row[k];
    if (raw === undefined) continue; // keep DEFAULT array
    try { out[k] = JSON.parse(raw || '[]'); } catch { out[k] = []; }
  }
  return out;
}

export async function getProfile() {
  try {
    const row = await prisma.profile.findUnique({ where: { id: 1 } });
    return decode(row);
  } catch (err) {
    // Table may not exist yet (run `npx prisma db push`) — fall back to defaults
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[profile] DB read failed — using defaults:', err.code || err.message);
    }
    return DEFAULT;
  }
}

export function encodeProfile(input) {
  const out = { ...input };
  for (const k of JSON_FIELDS) {
    if (Array.isArray(input[k])) out[k] = JSON.stringify(input[k]);
  }
  // Coerce numbers
  for (const k of ['yearsExperience', 'projectsCount', 'awardsCount', 'teamSize']) {
    if (input[k] !== undefined) out[k] = Number(input[k]) || 0;
  }
  return out;
}

export async function ensureProfile() {
  const existing = await prisma.profile.findUnique({ where: { id: 1 } });
  if (existing) return existing;
  return prisma.profile.create({ data: { id: 1, ...encodeProfile(DEFAULT) } });
}

export const PROFILE_DEFAULTS = DEFAULT;
