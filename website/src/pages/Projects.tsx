import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpLeft, Search, SlidersHorizontal, X } from 'lucide-react'
import Seo from '../components/Seo'
import { ProjectCard } from '../components/cards'
import { CtaBanner } from '../components/sections'
import { EmptyState, PageHero } from '../components/ui'
import { PROJECT_CATEGORIES } from '../data/site'
import { useProjects } from '../lib/use-projects'
import { cn, faNum } from '../lib/utils'

export default function Projects() {
  const { projects } = useProjects()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesCategory = category === 'all' || project.category === category
      const haystack = `${project.title} ${project.summary} ${project.description || ''} ${
        project.technologies?.join(' ') || ''
      }`.toLowerCase()
      return matchesCategory && (!term || haystack.includes(term))
    })
  }, [projects, category, query])

  const activeCategory = PROJECT_CATEGORIES.find((item) => item.key === category)

  return (
    <>
      <Seo
        title="پروژه‌ها"
        description="پروژه‌های منتخب اسوفراد در حوزه هوش مصنوعی، اتوماسیون، طراحی وب، سامانه‌ها و پروژه‌های آموزشی."
      />

      <PageHero
        eyebrow="نمونه کارها"
        title="پروژه‌های منتخب"
        subtitle="مجموعه‌ای از کارهایی که در اسوفراد طراحی و اجرا شده‌اند. برای دیدن جزئیات هر پروژه، روی کارت آن را باز کنید."
        breadcrumbs={[{ label: 'پروژه‌ها' }]}
        actions={
          <Link to="/start-project" className="btn btn-primary">
            پروژه شما، نفر بعدی
            <ArrowUpLeft size={16} aria-hidden />
          </Link>
        }
      />

      <section className="section">
        <div className="container-x">
          <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              <span className="me-1 hidden text-ink-mute sm:flex">
                <SlidersHorizontal size={16} aria-hidden />
              </span>
              {PROJECT_CATEGORIES.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setCategory(item.key)}
                  aria-pressed={category === item.key}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-2 text-[0.8rem] font-medium transition-all duration-300',
                    category === item.key
                      ? 'border-red bg-red text-white'
                      : 'border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-mute"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جست‌وجو در پروژه‌ها…"
                aria-label="جست‌وجو در پروژه‌ها"
                className="field-input !ps-9"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="پاک کردن جست‌وجو"
                  className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-mute hover:text-ink"
                >
                  <X size={14} aria-hidden />
                </button>
              )}
            </div>
          </div>

          <p className="mt-5 text-[0.78rem] text-ink-mute">
            {faNum(filtered.length)} پروژه
            {activeCategory && activeCategory.key !== 'all' ? ` در دسته «${activeCategory.label}»` : ''}
            {query ? ` برای «${query}»` : ''}
          </p>

          {filtered.length > 0 ? (
            <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((project) => (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.97, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-8">
              <EmptyState
                icon={<Search size={26} />}
                title="پروژه‌ای با این مشخصات پیدا نشد"
                text="فیلترها را تغییر دهید یا عبارت دیگری جست‌وجو کنید. پروژه‌های جدید به‌مرور به این بخش اضافه می‌شوند."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('all')
                      setQuery('')
                    }}
                    className="btn btn-outline"
                  >
                    نمایش همه پروژه‌ها
                  </button>
                }
              />
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        title="پروژه بعدی، می‌تواند پروژه شما باشد."
        text="ایده یا نیاز خود را با ما در میان بگذارید تا مسیر اجرای آن را بررسی کنیم."
      />
    </>
  )
}
