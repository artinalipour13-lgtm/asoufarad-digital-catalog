import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpLeft, ChevronDown, Menu, Phone, X } from 'lucide-react'
import { NAV_LINKS } from '../data/site'
import { useSite } from '../lib/site-context'
import { cn, faNum, telHref } from '../lib/utils'
import ServiceIcon from './ServiceIcon'

const CTA_TO = '/start-project?type=consultation'

function useActive() {
  const { pathname } = useLocation()
  return (to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`))
}

export default function Header() {
  const { services, settings } = useSite()
  const isActive = useActive()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false)
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false)
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-white via-white/80 to-transparent pb-2">
        <div className="container-x pointer-events-auto">
          <div
            className={cn(
              'mt-3 flex h-[66px] items-center justify-between gap-3 rounded-2xl border border-line bg-white/90 px-3 backdrop-blur-xl transition-all duration-500 md:px-5',
              scrolled ? 'shadow-nav' : 'shadow-none',
            )}
          >
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 rounded-lg px-1 py-1"
              aria-label="اسوفراد — صفحه اصلی"
            >
              <img
                src="/brand/asoufarad-logo.png"
                alt="لوگوی اسوفراد"
                className="h-9 w-auto object-contain md:h-10"
              />
            </Link>

            <nav aria-label="ناوبری اصلی" className="hidden items-center gap-0.5 lg:flex">
              {NAV_LINKS.map((item) =>
                item.children ? (
                  <div
                    key={item.to}
                    ref={servicesRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((value) => !value)}
                      className={cn(
                        'relative flex items-center gap-1 rounded-lg px-3 py-2 text-[0.92rem] font-medium transition-colors',
                        isActive(item.to) ? 'text-red' : 'text-ink hover:text-red',
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={cn('transition-transform duration-300', servicesOpen && 'rotate-180')}
                        aria-hidden
                      />
                      <span
                        className={cn(
                          'absolute -bottom-0.5 right-1/2 h-[2px] translate-x-1/2 rounded-full bg-red transition-all duration-300',
                          isActive(item.to) ? 'w-4' : 'w-0',
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute right-1/2 top-[calc(100%+10px)] w-[340px] translate-x-1/2 overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-lift"
                        >
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-paper"
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red">
                                <ServiceIcon slug={service.slug} size={15} />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[0.88rem] font-semibold leading-6 text-ink">
                                  {service.title}
                                </span>
                                <span className="mt-0.5 block text-[0.72rem] leading-5 text-ink-mute">
                                  {service.keywords.slice(0, 2).join(' · ')}
                                </span>
                              </span>
                            </Link>
                          ))}
                          <Link
                            to="/services"
                            className="mt-1 flex items-center justify-between rounded-xl bg-paper px-3 py-2.5 text-[0.82rem] font-semibold text-ink transition-colors hover:text-red"
                          >
                            مشاهده همه خدمات
                            <ArrowUpLeft size={15} aria-hidden />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      'relative rounded-lg px-3 py-2 text-[0.92rem] font-medium transition-colors',
                      isActive(item.to) ? 'text-red' : 'text-ink hover:text-red',
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        'absolute -bottom-0.5 right-1/2 h-[2px] translate-x-1/2 rounded-full bg-red transition-all duration-300',
                        isActive(item.to) ? 'w-4' : 'w-0',
                      )}
                    />
                  </Link>
                ),
              )}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              {settings.contact_phone && (
                <a
                  href={telHref(settings.contact_phone)}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[0.82rem] font-medium text-ink-soft transition-colors hover:text-red"
                  aria-label={`تماس با اسوفراد: ${faNum(settings.contact_phone)}`}
                >
                  <Phone size={15} aria-hidden />
                  <span className="font-latin tabular" dir="ltr">
                    {faNum(settings.contact_phone)}
                  </span>
                </a>
              )}
              <Link to={CTA_TO} className="btn btn-primary !px-4 !py-2.5 !text-[0.85rem]">
                درخواست مشاوره
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink lg:hidden"
              aria-label="باز کردن منو"
              aria-expanded={open}
            >
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="منوی موبایل"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col overflow-y-auto bg-[#0E0E10] text-white"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-70"
                style={{
                  background:
                    'radial-gradient(420px circle at 70% 0%, rgba(227,6,19,0.45), transparent 65%)',
                }}
              />
              <div className="relative flex items-center justify-between px-6 pt-5">
                <Link to="/" onClick={() => setOpen(false)} aria-label="اسوفراد — صفحه اصلی">
                  <img
                    src="/brand/asoufarad-logo.png"
                    alt="لوگوی اسوفراد"
                    className="h-9 w-auto rounded bg-white/95 p-1.5"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white"
                  aria-label="بستن منو"
                >
                  <X size={20} aria-hidden />
                </button>
              </div>

              <nav aria-label="ناوبری موبایل" className="relative mt-8 flex flex-col px-6">
                {NAV_LINKS.map((item, index) =>
                  item.children ? (
                    <div key={item.to} className="border-b border-white/10">
                      <div className="flex items-center justify-between">
                        <Link
                          to={item.to}
                          onClick={() => setOpen(false)}
                          className="flex-1 py-4 text-lg font-semibold text-white"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServices((value) => !value)}
                          aria-expanded={mobileServices}
                          aria-label="نمایش زیرمنوی خدمات"
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-white/60"
                        >
                          <ChevronDown
                            size={18}
                            className={cn('transition-transform', mobileServices && 'rotate-180')}
                          />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {mobileServices && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pb-3">
                              {services.map((service) => (
                                <Link
                                  key={service.slug}
                                  to={`/services/${service.slug}`}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-[0.92rem] text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white">
                                    <ServiceIcon slug={service.slug} size={14} />
                                  </span>
                                  {service.title}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + index * 0.05, duration: 0.4 }}
                      className="border-b border-white/10"
                    >
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'flex items-center justify-between py-4 text-lg font-semibold transition-colors',
                          isActive(item.to) ? 'text-red' : 'text-white',
                        )}
                      >
                        {item.label}
                        <ArrowUpLeft size={17} className="text-white/35" aria-hidden />
                      </Link>
                    </motion.div>
                  ),
                )}
              </nav>

              <div className="relative mt-auto space-y-3 px-6 py-8">
                <Link
                  to={CTA_TO}
                  onClick={() => setOpen(false)}
                  className="btn btn-primary w-full"
                >
                  درخواست مشاوره
                </Link>
                <Link
                  to="/start-project"
                  onClick={() => setOpen(false)}
                  className="btn w-full border-white/20 bg-transparent text-white hover:bg-white/10"
                >
                  شروع یک پروژه
                </Link>
                {settings.contact_phone && (
                  <a
                    href={telHref(settings.contact_phone)}
                    className="flex items-center justify-center gap-2 pt-2 text-sm text-white/60"
                    dir="ltr"
                  >
                    <Phone size={14} aria-hidden />
                    <span className="font-latin tabular">{faNum(settings.contact_phone)}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
