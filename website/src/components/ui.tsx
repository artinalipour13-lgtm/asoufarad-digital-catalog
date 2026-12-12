import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { cn } from '../lib/utils'

export function Reveal({
  children,
  delay = 0,
  className,
  y = 22,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'start',
  tone = 'dark',
  action,
  className,
}: {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'start' | 'center'
  tone?: 'dark' | 'light'
  action?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'md:flex-col md:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
        {eyebrow && (
          <p className={cn('eyebrow mb-4', tone === 'light' && 'text-white/60')}>{eyebrow}</p>
        )}
        <h2 className={cn('display-2', tone === 'light' ? 'text-white' : 'text-ink')}>{title}</h2>
        {subtitle && (
          <p
            className={cn(
              'lede mt-4',
              tone === 'light' ? 'text-white/70' : 'text-ink-soft',
              align === 'center' && 'mx-auto',
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export function Breadcrumbs({
  items,
  tone = 'dark',
}: {
  items: { label: string; to?: string }[]
  tone?: 'dark' | 'light'
}) {
  return (
    <nav aria-label="مسیر صفحه" className="mb-8">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 text-[0.78rem]',
          tone === 'light' ? 'text-white/55' : 'text-ink-mute',
        )}
      >
        <li>
          <Link
            to="/"
            className={cn(
              'transition-colors hover:text-red',
              tone === 'light' && 'hover:text-white',
            )}
          >
            خانه
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            <ChevronLeft size={13} className="opacity-50" aria-hidden />
            {item.to ? (
              <Link
                to={item.to}
                className={cn(
                  'transition-colors hover:text-red',
                  tone === 'light' && 'hover:text-white',
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === 'light' ? 'text-white/80' : 'text-ink'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  actions,
  aside,
}: {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  breadcrumbs?: { label: string; to?: string }[]
  actions?: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div className="pointer-events-none absolute inset-0 grid-lines grid-lines-fade opacity-70" />
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(227,6,19,0.10), transparent 65%)' }}
      />
      <div className="container-x relative pt-10 pb-16 md:pt-14 md:pb-24">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="eyebrow mb-5">{eyebrow}</p>
            <h1 className="display-1 max-w-3xl text-ink">{title}</h1>
            {subtitle && <p className="lede mt-6 max-w-2xl">{subtitle}</p>}
            {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {aside && <div className="hidden justify-self-end lg:block">{aside}</div>}
        </div>
      </div>
    </section>
  )
}

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent',
        className,
      )}
    />
  )
}

export function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon?: ReactNode
  title: string
  text: string
  action?: ReactNode
}) {
  return (
    <div className="surface-soft flex flex-col items-center gap-4 px-6 py-16 text-center">
      {icon && <div className="text-ink-mute">{icon}</div>}
      <h3 className="display-3 text-ink">{title}</h3>
      <p className="max-w-md text-sm leading-7 text-ink-soft">{text}</p>
      {action}
    </div>
  )
}

export function StatNumber({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-latin text-4xl font-extrabold tabular text-ink md:text-5xl">{value}</span>
      <span className="text-sm text-ink-soft">{label}</span>
    </div>
  )
}
