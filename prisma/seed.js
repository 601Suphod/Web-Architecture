const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const samples = [
  {
    title: 'Hillside Modern Residence',
    category: 'residential',
    year: 2025,
    area: '420 sqm',
    location: 'Chiang Mai, Thailand',
    description:
      'A contemporary hillside home that frames the surrounding landscape through expansive glazing and a restrained material palette of board-formed concrete, oak, and weathered steel.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
    ]),
    featured: true,
  },
  {
    title: 'Riverside Office Tower',
    category: 'commercial',
    year: 2024,
    area: '12,000 sqm',
    location: 'Bangkok, Thailand',
    description:
      'A 24-storey commercial tower with a pleated glass facade tuned to reduce solar gain while maintaining panoramic views of the Chao Phraya River.',
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80',
    ]),
    featured: true,
  },
  {
    title: 'Minimalist Penthouse Interior',
    category: 'interior',
    year: 2024,
    area: '260 sqm',
    location: 'Bangkok, Thailand',
    description:
      'An interior renovation that reorganises a duplex penthouse around a central travertine core, paired with custom oak millwork and warm linen textures.',
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1600&q=80',
    ]),
    featured: true,
  },
  {
    title: 'Coastal Resort Masterplan',
    category: 'landscape',
    year: 2023,
    area: '8 hectares',
    location: 'Phuket, Thailand',
    description:
      'A landscape masterplan blending native coastal flora with twelve guest villas, terraced pools, and a beachfront restaurant pavilion.',
    coverImage: 'https://images.unsplash.com/photo-1582610116397-edb318620f90?w=1600&q=80',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1582610116397-edb318620f90?w=1600&q=80',
    ]),
  },
  {
    title: 'Urban Courtyard House',
    category: 'residential',
    year: 2023,
    area: '280 sqm',
    location: 'Bangkok, Thailand',
    description:
      'A compact infill home arranged around a sky-lit courtyard, bringing natural light deep into a narrow city plot.',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
    ]),
  },
  {
    title: 'Boutique Restaurant Fit-out',
    category: 'interior',
    year: 2022,
    area: '180 sqm',
    location: 'Chiang Mai, Thailand',
    description:
      'A warm, materially rich dining room with hand-plastered walls, brass detailing, and bespoke ceramic lighting.',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80',
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80',
    ]),
  },
];

async function main() {
  // Categories — seed defaults if empty
  const catCount = await prisma.category.count();
  if (catCount === 0) {
    const defaults = [
      { slug: 'residential', label: 'บ้านพักอาศัย', description: 'บ้านเฉพาะตัวที่ออกแบบจากวิถีชีวิต บริบทที่ดิน และสภาพอากาศ', order: 0 },
      { slug: 'commercial', label: 'อาคารพาณิชย์', description: 'ออฟฟิศ โรงแรม และอาคารพาณิชย์ที่ใส่ใจประสบการณ์ผู้ใช้', order: 1 },
      { slug: 'interior', label: 'งานออกแบบภายใน', description: 'งานภายในเชิงสถาปัตยกรรม รวมงานก่อสร้างและเฟอร์นิเจอร์', order: 2 },
      { slug: 'landscape', label: 'ภูมิทัศน์', description: 'งานภูมิทัศน์ที่ทำงานร่วมกับสถาปัตยกรรมและธรรมชาติ', order: 3 },
    ];
    for (const c of defaults) await prisma.category.create({ data: c });
    console.log(`Seeded ${defaults.length} categories`);
  }

  await prisma.project.deleteMany();
  for (const p of samples) await prisma.project.create({ data: p });
  console.log(`Seeded ${samples.length} projects`);

  // Seed default profile (singleton id=1)
  const profile = {
    name: 'ภูธาดา ชัยรัตน์',
    role: 'Principal Architect',
    headline: 'สถาปนิกผู้ก่อตั้ง Studio Atelier — ออกแบบบ้านและอาคาร เซ็นรับรองโดยสถาปนิก',
    bio: 'สถาปนิกที่มีประสบการณ์การออกแบบมากว่า 15 ปี ทั้งในประเทศไทยและต่างประเทศ ผ่านโปรเจกต์ที่หลากหลายตั้งแต่บ้านพักอาศัยไปจนถึงอาคารพาณิชย์ขนาดกลาง\n\nเชื่อว่าสถาปัตยกรรมที่ดีต้องเริ่มจากการรับฟัง — ทั้งความต้องการของลูกค้า ลักษณะที่ดิน และเงื่อนไขทางสภาพอากาศ ทุกโปรเจกต์จึงถูกออกแบบเฉพาะตัว ไม่ใช้แบบสำเร็จรูป',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80',
    email: 'hello@studioatelier.co',
    phone: '+66 2 000 0000',
    location: 'Bangkok, Thailand',
    licenseNo: 'XX-XXXX',
    yearsExperience: 15,
    projectsCount: 80,
    awardsCount: 12,
    teamSize: 8,
    education: JSON.stringify([
      { year: '2010', degree: 'M.Arch (Architecture)', school: 'Chulalongkorn University' },
      { year: '2007', degree: 'B.Arch', school: 'Chulalongkorn University' },
    ]),
    experience: JSON.stringify([
      { period: '2015 — Present', role: 'Principal Architect & Founder', company: 'Studio Atelier', desc: 'ก่อตั้งและบริหารสตูดิโอ ดูแลงานออกแบบและทีม 8 คน' },
      { period: '2011 — 2015', role: 'Senior Architect', company: 'International Practice, Singapore', desc: 'ดูแลโปรเจกต์โรงแรมและอาคารพาณิชย์ในเอเชียตะวันออกเฉียงใต้' },
      { period: '2007 — 2011', role: 'Architect', company: 'A49 Limited', desc: 'งานออกแบบบ้านพักและคอนโดมิเนียม' },
    ]),
    awards: JSON.stringify([
      { year: '2024', title: 'ASA Emerging Practice', body: 'Association of Siamese Architects' },
      { year: '2022', title: 'ASA Architectural Design Award', body: 'Association of Siamese Architects' },
      { year: '2020', title: 'Design Excellence — Residential', body: 'Thailand Property Awards' },
    ]),
    skills: JSON.stringify(['Concept Design', 'Schematic Design', 'Design Development', 'Construction Documentation', 'Site Supervision', 'Interior Design', '3D Visualization', 'Sustainable Design']),
    services: JSON.stringify([
      { title: 'บ้านพักอาศัย', desc: 'บ้านเฉพาะตัวที่ออกแบบจากวิถีชีวิต บริบทที่ดิน และสภาพอากาศ' },
      { title: 'อาคารพาณิชย์', desc: 'ออฟฟิศ โรงแรม และอาคารพาณิชย์ที่ใส่ใจประสบการณ์ผู้ใช้' },
      { title: 'งานออกแบบภายใน', desc: 'งานภายในเชิงสถาปัตยกรรม รวมงานก่อสร้างและเฟอร์นิเจอร์' },
      { title: 'ภูมิทัศน์', desc: 'งานภูมิทัศน์ที่ทำงานร่วมกับสถาปัตยกรรมและธรรมชาติ' },
    ]),
    principles: JSON.stringify([
      { title: 'Context-driven', desc: 'ทุกโปรเจกต์เริ่มจากความเข้าใจที่ดิน วัฒนธรรม และผู้ใช้' },
      { title: 'Material-honest', desc: 'เลือกวัสดุที่จริงใจกับการใช้งานและบริบทท้องถิ่น' },
      { title: 'Light & space', desc: 'ออกแบบโดยคำนึงถึงแสงธรรมชาติและสัดส่วนพื้นที่' },
      { title: 'Detail-obsessed', desc: 'ใส่ใจรายละเอียดทุกจุดต่อ ตั้งแต่งานหลักไปถึงเฟอร์นิเจอร์' },
    ]),
  };
  await prisma.profile.upsert({
    where: { id: 1 },
    update: profile,
    create: { id: 1, ...profile },
  });
  console.log('Seeded default profile');
}

main().finally(() => prisma.$disconnect());
