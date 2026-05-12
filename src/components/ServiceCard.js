import Link from 'next/link';

export default function ServiceCard({ category, index }) {
  return (
    <Link
      href={`/portfolio?cat=${category.slug}`}
      className="service-card group block bg-white border border-stone-200 p-6 md:p-7 h-full"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="service-num text-xs text-stone-400 tabular-nums">
          0{index + 1}
        </span>
        <span className="service-arrow text-stone-400">→</span>
      </div>
      <h3 className="mt-3 text-lg md:text-xl font-semibold">
        {category.label}
      </h3>
      {category.description && (
        <p className="mt-2 text-sm text-stone-600 leading-relaxed line-clamp-3">
          {category.description}
        </p>
      )}
      <div className="mt-5 text-xs font-medium text-stone-500 group-hover:text-ink transition-colors">
        ดูผลงาน
        <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span>
      </div>
    </Link>
  );
}
