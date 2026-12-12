import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpLeft, CalendarDays, ExternalLink, Layers, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import { ProjectCard, ProjectCover } from '../components/cards'
import { CtaBanner } from '../components/sections'
import { Breadcrumbs, Reveal, SectionHeading } from '../components/ui'
import { FALLBACK_PROJECTS, PROJECT_CATEGORIES } from '../data/site'
import { api } from '../lib/api'
import { formatFaDate } from '../lib/utils'
import type { Project } from '../lib/types'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [project, setProject] = useState<Project | null>(
    () => FALLBACK_PROJECTS.find((item) => item.slug === slug) || null,
  )
  const [loading, setLoading] = useState(true)
  const [all, setAll] = useState<Project[]>(FALLBACK_PROJECTS)

  useEffect(() => {
    let alive = true
    setLoading(true)
    api<{ project: Project; related?: Project[] }>(`/projects/${slug}`)
      .then((data) => {
        if (!alive) return
        setProject(data.project)
        if (data.related?.length) setAll([data.project, ...data.related])
      })
      .catch(() => {
        /* keep the static fallback */
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [slug])

  if (!project && !loading) return <NotFound />
  if (!project) {
    return (
      <div className="container-x py-24">
        <div className="h-72 animate-pulse rounded-card bg-paper" />
      </div>
    )
  }

  const category = PROJECT_CATEGORIES.find((item) => item.key === project.category)?.label || 'پروژه'
  const related = all
    .filter((item) => item.slug !== project.slug)
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
    .slice(0, 2)

  return (
    <>
      <Seo title={`${project.title} | پروژه‌ها`} description={project.summary} />

      <section className="border-b border-line bg-paper">
        <div className="container-x pb-12 pt-8 md:pb-16">
          <Breadcrumbs
            items={[
              { label: 'پروژه‌ها', to: '/projects' },
              { label: project.title },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <span className="chip border-red/20 bg-red-50 text-red">{category}</span>
              <h1 className="display-1 mt-4 text-ink">{project.title}</h1>
              <p className="lede mt-4 max-w-2xl">{project.summary}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  مشاهده پروژه
                  <ExternalLink size={16} aria-hidden />
                </a>
              )}
              <Link to="/start-project" className="btn btn-outline">
                پروژه مشابه
                <ArrowUpLeft size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section !pt-10 md:!pt-14">
        <div className="container-x">
          <div className="overflow-hidden rounded-card border border-line bg-[#0E0E10]">
            <div className="aspect-[16/9]">
              <ProjectCover project={project} />
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
            <div>
              {project.description && (
                <div>
                  <p className="eyebrow">معرفی پروژه</p>
                  <p className="mt-4 text-[0.98rem] leading-8 text-ink-soft">{project.description}</p>
                </div>
              )}

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {project.challenge && (
                  <Reveal>
                    <div className="h-full rounded-card border border-line bg-white p-6">
                      <p className="text-[0.72rem] font-semibold text-red">چالش</p>
                      <p className="mt-2 text-[0.88rem] leading-7 text-ink-soft">{project.challenge}</p>
                    </div>
                  </Reveal>
                )}
                {project.solution && (
                  <Reveal delay={0.07}>
                    <div className="h-full rounded-card border border-line bg-white p-6">
                      <p className="text-[0.72rem] font-semibold text-blue">راهکار</p>
                      <p className="mt-2 text-[0.88rem] leading-7 text-ink-soft">{project.solution}</p>
                    </div>
                  </Reveal>
                )}
              </div>

              {project.gallery && project.gallery.length > 0 && (
                <div className="mt-10">
                  <h2 className="text-lg font-bold text-ink">گالری پروژه</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.gallery.map((image, index) => (
                      <img
                        key={image}
                        src={image}
                        alt={`تصویر ${index + 1} از پروژه ${project.title}`}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-xl border border-line object-cover"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-3 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-card border border-line bg-white p-6">
                <h2 className="text-[0.9rem] font-bold text-ink">اطلاعات پروژه</h2>
                <dl className="mt-4 space-y-3 text-[0.82rem]">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-ink-mute">
                      <Layers size={14} aria-hidden /> دسته
                    </dt>
                    <dd className="font-medium text-ink">{category}</dd>
                  </div>
                  {project.technologies && project.technologies.length > 0 && (
                    <div>
                      <dt className="mb-2 text-ink-mute">فناوری‌ها</dt>
                      <dd className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-line bg-paper px-2 py-1 font-latin text-[0.7rem] text-ink-soft"
                          >
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                  {project.created_at && (
                    <div className="flex items-center justify-between gap-3">
                      <dt className="flex items-center gap-2 text-ink-mute">
                        <CalendarDays size={14} aria-hidden /> انتشار
                      </dt>
                      <dd className="font-medium text-ink">{formatFaDate(project.created_at)}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="rounded-card border border-line bg-[#0E0E10] p-6 text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red">
                  <Sparkles size={18} aria-hidden />
                </span>
                <h2 className="mt-4 text-base font-bold">پروژه‌ای مشابه دارید؟</h2>
                <p className="mt-2 text-[0.82rem] leading-7 text-white/60">
                  درباره نیاز خود بنویسید تا مسیر اجرای آن را با هم بررسی کنیم.
                </p>
                <Link to="/start-project" className="btn btn-primary mt-5 w-full">
                  شروع پروژه
                  <ArrowUpLeft size={15} aria-hidden />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section border-t border-line bg-paper">
          <div className="container-x">
            <SectionHeading
              eyebrow="پروژه‌های مرتبط"
              title="کارهای دیگری که ممکن است ببینید"
              action={
                <Link to="/projects" className="btn btn-outline">
                  همه پروژه‌ها
                  <ArrowUpLeft size={15} aria-hidden />
                </Link>
              }
            />
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  )
}
