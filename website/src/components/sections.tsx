import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpLeft,
  BookOpen,
  Code2,
  Layers,
  Plus,
  Quote,
  ShieldCheck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  type LucideProps,
} from 'lucide-react'
import { PROCESS_STEPS, TRUST_ITEMS, WHY_CARDS } from '../data/site'
import type { Faq, Testimonial } from '../lib/types'
import { Reveal } from './ui'
import { cn, faNum } from '../lib/utils'

const TRUST_ICONS: Record<string, React.ComponentType<LucideProps>> = {
  code: Code2,
  layers: Layers,
  book: BookOpen,
  shield: ShieldCheck,
}

export function MarqueeStrip({ items }: { items: string[] }) {
  const list = [...items, ...items]
  return (
    <div className="marquee border-y border-line bg-white py-4" aria-hidden>
      <div className="marquee-track items-center">
        {list.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-6 px-6">
            <span className="whitespace-nowrap text-[0.85rem] font-medium text-ink-soft">{item}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-red/70" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function TrustBar() {
  return (
    <section className="border-b border-line bg-paper">
      <div className="container-x grid gap-x-8 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_ITEMS.map((item, index) => {
          const Icon = TRUST_ICONS[item.icon] || Sparkles
          return (
            <Reveal key={item.title} delay={index * 0.06} y={14}>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-red">
                  <Icon size={17} strokeWidth={1.7} aria-hidden />
                </span>
                <div>
                  <p className="text-[0.88rem] font-semibold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-[0.78rem] leading-6 text-ink-mute">{item.text}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export function StatsSection({ stats }: { stats: { value: string; label: string }[] }) {
  if (!stats.length) return null
  return (
    <section className="border-b border-line bg-white">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={`${stat.label}-${index}`} delay={index * 0.08}>
            <div className="flex flex-col gap-1 border-inline-start border-line ps-5 first:border-0 first:ps-0 lg:border-line">
              <span className="font-latin text-4xl font-extrabold tabular text-ink md:text-5xl">
                {faNum(stat.value)}
              </span>
              <span className="text-sm text-ink-soft">{stat.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function ProcessSteps() {
  return (
    <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
      <span
        className="absolute inset-x-10 top-7 hidden border-t border-dashed border-line md:block"
        aria-hidden
      />
      {PROCESS_STEPS.map((step, index) => (
        <li key={step.no} className="relative">
          <Reveal delay={index * 0.1}>
            <div className="group relative">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-white font-latin text-lg font-bold text-ink shadow-sm transition-all duration-500 group-hover:border-red group-hover:bg-red group-hover:text-white">
                {step.no}
              </span>
              <h3 className="mt-5 text-base font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.88rem] leading-7 text-ink-soft">{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

const WHY_ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  compass: Sparkles,
  gem: Layers,
  book: BookOpen,
  trend: ArrowUpLeft,
}

export function WhyGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {WHY_CARDS.map((card, index) => {
        const Icon = WHY_ICON_MAP[card.icon] || Sparkles
        return (
          <Reveal key={card.title} delay={index * 0.08}>
            <div className="group h-full rounded-card border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-red/25 hover:shadow-card">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-paper text-ink transition-colors group-hover:bg-red-50 group-hover:text-red">
                  <Icon size={18} strokeWidth={1.7} aria-hidden />
                </span>
                <span className="font-latin text-xs font-bold tabular text-ink/15">
                  {faNum(String(index + 1).padStart(2, '0'))}
                </span>
              </div>
              <h3 className="mt-5 text-[0.98rem] font-bold text-ink">{card.title}</h3>
              <p className="mt-2 text-[0.85rem] leading-7 text-ink-soft">{card.text}</p>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

export function FaqItem({ faq, index }: { faq: Faq; index: number }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-start justify-between gap-5 py-5 text-start transition-colors hover:text-red"
        >
          <span className="flex items-start gap-3">
            <span className="mt-0.5 font-latin text-[0.72rem] font-bold tabular text-red/70">
              {faNum(String(index + 1).padStart(2, '0'))}
            </span>
            <span className="text-[0.98rem] font-semibold leading-7 text-ink">{faq.question}</span>
          </span>
          <span
            className={cn(
              'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-300',
              open && 'rotate-45 border-red bg-red text-white',
            )}
          >
            <Plus size={15} aria-hidden />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pe-2 ps-9 text-[0.9rem] leading-8 text-ink-soft">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0)
  if (!testimonials.length) return null

  const safeIndex = index % testimonials.length
  const current = testimonials[safeIndex]
  const go = (direction: number) =>
    setIndex((value) => (value + direction + testimonials.length) % testimonials.length)

  return (
    <div className="relative mx-auto max-w-3xl">
      <Quote size={40} className="mx-auto mb-6 text-red/25" aria-hidden />
      <div className="min-h-[190px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={safeIndex}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <blockquote className="text-xl font-medium leading-9 text-ink md:text-2xl md:leading-[2]">
              «{current.quote}»
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-center gap-3">
              {current.avatar ? (
                <img
                  src={current.avatar}
                  alt=""
                  className="h-11 w-11 rounded-full object-cover"
                  loading="lazy"
                />
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-paper font-bold text-red">
                  {current.name.slice(0, 1)}
                </span>
              )}
              <span className="text-start">
                <span className="block text-sm font-semibold text-ink">{current.name}</span>
                <span className="block text-[0.78rem] text-ink-mute">
                  {current.role}
                  {current.company ? ` · ${current.company}` : ''}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {testimonials.length > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="نظر قبلی"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-red hover:text-red"
          >
            <ChevronRight size={17} aria-hidden />
          </button>
          <div className="flex items-center gap-1.5">
            {testimonials.map((_, dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => setIndex(dot)}
                aria-label={`نظر ${dot + 1}`}
                aria-current={dot === safeIndex}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  dot === safeIndex ? 'w-5 bg-red' : 'w-1.5 bg-ink/20',
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="نظر بعدی"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-red hover:text-red"
          >
            <ChevronLeft size={17} aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}

export function CtaBanner({
  title = 'بیایید آینده‌ای هوشمندتر بسازیم.',
  text = 'یک ایده، یک چالش یا یک پروژه جدید دارید؟ اسوفراد آماده است در مسیر تبدیل آن به یک راهکار حرفه‌ای همراه شما باشد.',
}: {
  title?: string
  text?: string
}) {
  const gradientId = useId()
  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[26px] border border-line bg-white px-6 py-10 md:px-12 md:py-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  'radial-gradient(600px circle at 12% 50%, rgba(227,6,19,0.08), transparent 60%)',
              }}
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
              <div>
                <p className="eyebrow mb-4">شروع همکاری</p>
                <h2 className="display-2 max-w-xl text-ink">{title}</h2>
                <p className="lede mt-4 max-w-xl">{text}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link to="/start-project" className="btn btn-primary">
                    شروع همکاری
                    <ArrowUpLeft size={17} aria-hidden />
                  </Link>
                  <Link to="/contact" className="btn btn-outline">
                    گفت‌وگو با ما
                  </Link>
                </div>
              </div>

              <div className="relative hidden h-52 items-center justify-center lg:flex" aria-hidden>
                <div
                  className="absolute h-44 w-44 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, #ff5a63 0%, #E30613 38%, #9d030d 78%)',
                    boxShadow: '0 40px 80px -30px rgba(227,6,19,0.55)',
                  }}
                />
                <div className="absolute h-44 w-44 rounded-full bg-gradient-to-br from-white/30 to-transparent opacity-40" />
                <svg viewBox="0 0 240 200" className="relative h-full w-full">
                  <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0A2540" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#0A2540" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  {[0, 1, 2].map((row) => (
                    <path
                      key={row}
                      d={`M-20 ${60 + row * 34} C 60 ${20 + row * 34}, 130 ${110 + row * 20}, 260 ${
                        50 + row * 34
                      }`}
                      fill="none"
                      stroke={`url(#${gradientId})`}
                      strokeWidth="1.4"
                    />
                  ))}
                  <circle cx="52" cy="52" r="4" fill="#E30613" />
                  <circle cx="196" cy="128" r="3" fill="#0A2540" />
                  <circle cx="150" cy="40" r="2.5" fill="#0A2540" opacity="0.5" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
