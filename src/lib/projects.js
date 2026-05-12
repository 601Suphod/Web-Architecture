import { prisma } from './prisma';

const FALLBACK_CATEGORIES = [
  { id: 1, slug: 'residential', label: 'บ้านพักอาศัย', description: '', order: 0, active: true },
  { id: 2, slug: 'commercial', label: 'อาคารพาณิชย์', description: '', order: 1, active: true },
  { id: 3, slug: 'interior', label: 'งานออกแบบภายใน', description: '', order: 2, active: true },
  { id: 4, slug: 'landscape', label: 'ภูมิทัศน์', description: '', order: 3, active: true },
];

export async function getCategories({ activeOnly = true } = {}) {
  try {
    const cats = await prisma.category.findMany({
      where: activeOnly ? { active: true } : undefined,
      orderBy: [{ order: 'asc' }, { id: 'asc' }],
    });
    return cats.length ? cats : FALLBACK_CATEGORIES;
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

export function findLabel(categories, slug) {
  return categories.find((c) => c.slug === slug)?.label || slug;
}

export function parseImages(images) {
  if (!images) return [];
  if (Array.isArray(images)) return images;
  try {
    const parsed = JSON.parse(images);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Backward-compat synchronous label lookup (uses fallback only)
export const CATEGORIES = FALLBACK_CATEGORIES;
export function categoryLabel(slug) {
  return FALLBACK_CATEGORIES.find((c) => c.slug === slug)?.label || slug;
}
