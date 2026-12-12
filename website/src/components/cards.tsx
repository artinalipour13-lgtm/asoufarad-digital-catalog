import { Link } from 'react-router-dom'
import { ArrowUpLeft } from 'lucide-react'
import type { Project, Service } from '../lib/types'
import { PROJECT_CATEGORIES } from '../data/site'
import ServiceIcon from './ServiceIcon'
import { cn } from '../lib/utils'

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white p-6 transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:border-red/30 hover:shadow-lift focus-visible:-translate-y-1.5 md:p-7"
    >
      <span className="absolute inset-x-0 top-0 h-[3px] origin-right scale-x-0 bg-red transition-transform duration-500 ease-premium group-hover:scale-x-100" />
      <div className="mb-6 flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red transition-all duration-500 group-hover:bg-red group-hover:text-white">
          <ServiceIcon slug={service.slug} size={22} />
        </span>
        <span className="font-latin text-sm font-bold tabular text-ink/20 transition-colors group-hover:text-red/50">
          {service.no}
        </span>
      </div>
      <h3 className="display-3 text-ink">{service.title}</h3>
      <p className="mt-3 flex-1 text-[0.93rem] leading-7 text-ink-soft">{service.short}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-ink transition-colors group-hover:text-red">
        مشاهده جزئیات
        <ArrowUpLeft
          size={16}
          className="transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </Link>
  )
}

export function ProjectCover({
  project,
  className,
}: {
  project: Project
  className?: string
}) {
  if (project.cover_image) {
    return (
      <img
        src={project.cover_image}
        alt={`تصویر پروژه ${project.title}`}
        loading="lazy"
        decoding="async"
        className={cn('h-full w-full object-cover', className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'relative flex h-full w-full items-center justify-center overflow-hidden bg-[#101014]',
        className,
      )}
      aria-hidden
    >
      <div className="absolute inset-0 grid-lines opacity-[0.12]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(227,6,19,0.35), transparent 55%), radial-gradient(circle at 80% 90%, rgba(10,37,64,0.6), transparent 60%)',
        }}
      />
      <span className="watermark relative text-3xl text-white/20">ASOUFARAD</span>
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const category =
    PROJECT_CATEGORIES.find((item) => item.key === project.category)?.label || 'پروژه'

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-card border border-line bg-white transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:border-red/25 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-paper">
        <ProjectCover
          project={project}
          className="transition-transform duration-[900ms] ease-premium group-hover:scale-[1.045]"
        />
        <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[0.72rem] font-semibold text-ink backdrop-blur">
          {category}
        </span>
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/55 via-black/0 to-black/0 p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-[0.78rem] font-semibold text-ink">
            مشاهده پروژه
            <ArrowUpLeft size={14} aria-hidden />
          </span>
        </div>
      </div>
      <div className="p-5 md:p-6">
        <h3 className="text-lg font-bold text-ink transition-colors group-hover:text-red">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.9rem] leading-7 text-ink-soft">{project.summary}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <span className="text-[0.75rem] text-ink-mute">
            {project.technologies?.slice(0, 3).join(' · ') || category}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink transition-colors group-hover:border-red group-hover:bg-red group-hover:text-white">
            <ArrowUpLeft size={15} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  )
}
