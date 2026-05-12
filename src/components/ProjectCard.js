import Link from 'next/link';
import { categoryLabel as fallbackLabel } from '@/lib/projects';

export default function ProjectCard({ project, priority = false, categoryLabel }) {
  const label = categoryLabel || fallbackLabel(project.category);
  return (
    <Link href={`/portfolio/${project.id}`} className="group block">
      <div className="img-hover aspect-[4/3] relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.coverImage}
          alt={project.title}
          loading={priority ? 'eager' : 'lazy'}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="pt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold group-hover:text-stone-600 transition-colors">
            {project.title}
          </h3>
          <span className="text-xs text-stone-500 tabular-nums">{project.year}</span>
        </div>
        <p className="text-sm text-stone-500 mt-1">
          {label}
          {project.location && <span className="text-stone-400"> · {project.location}</span>}
        </p>
      </div>
    </Link>
  );
}
