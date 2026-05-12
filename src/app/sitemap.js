import { prisma } from '@/lib/prisma';

export default async function sitemap() {
  const base = process.env.SITE_URL || 'http://localhost:3000';
  const projects = await prisma.project.findMany({ select: { id: true, updatedAt: true } });
  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/portfolio`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
    ...projects.map((p) => ({
      url: `${base}/portfolio/${p.id}`,
      lastModified: p.updatedAt,
    })),
  ];
}
