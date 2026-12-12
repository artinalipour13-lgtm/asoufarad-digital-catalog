import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft, Instagram, Linkedin, Mail, MapPin, Phone, Send, Smartphone } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../data/site'
import { useSite } from '../lib/site-context'
import { currentFaYear, faNum, telHref, whatsappHref } from '../lib/utils'
import { NewsletterForm } from './forms'

export default function Footer() {
  const { services, settings } = useSite()
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduce || coarse) return
    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 24
      const y = (event.clientY / window.innerHeight - 0.5) * 10
      setOffset({ x, y })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const socials = [
    { href: settings.social_instagram, label: 'اینستاگرام', Icon: Instagram },
    { href: settings.social_telegram, label: 'تلگرام', Icon: Send },
    { href: settings.social_linkedin, label: 'لینکدین', Icon: Linkedin },
  ].filter((item) => item.href)

  return (
    <footer className="relative overflow-hidden bg-[#0E0E10] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to left, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 50% 0%, #000, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, #000, transparent 75%)',
        }}
      />
      <div className="container-x relative pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center" aria-label="اسوفراد — صفحه اصلی">
              <span className="rounded-xl bg-white p-2">
                <img
                  src="/brand/asoufarad-logo.png"
                  alt="لوگوی اسوفراد"
                  className="h-9 w-auto object-contain"
                />
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              {BRAND.nameFa}؛ توسعه هوش مصنوعی، عامل‌های هوشمند، اتوماسیون فرایندها، طراحی وب و
              آموزش فناوری‌های نوین. ما ایده‌ها را به راهکارهای کاربردی تبدیل می‌کنیم.
            </p>
            <NewsletterForm />
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 text-white/70 transition-colors hover:border-red hover:text-white"
                >
                  <Icon size={17} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="دسترسی سریع">
            <h3 className="mb-4 text-[0.8rem] font-semibold tracking-wide text-white/40">
              دسترسی سریع
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/faq" className="text-sm text-white/65 transition-colors hover:text-white">
                  سوالات متداول
                </Link>
              </li>
              <li>
                <Link
                  to="/start-project"
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  شروع یک پروژه
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="خدمات">
            <h3 className="mb-4 text-[0.8rem] font-semibold tracking-wide text-white/40">خدمات</h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-[0.8rem] font-semibold tracking-wide text-white/40">
              اطلاعات تماس
            </h3>
            <ul className="space-y-3 text-sm text-white/65">
              {settings.contact_phone && (
                <li>
                  <a
                    href={telHref(settings.contact_phone)}
                    className="flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <Phone size={15} className="text-red" aria-hidden />
                    <span className="font-latin tabular" dir="ltr">
                      {faNum(settings.contact_phone)}
                    </span>
                  </a>
                </li>
              )}
              {settings.contact_mobile && (
                <li>
                  <a
                    href={whatsappHref(settings.contact_whatsapp || settings.contact_mobile)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <Smartphone size={15} className="text-red" aria-hidden />
                    <span className="font-latin tabular" dir="ltr">
                      {faNum(settings.contact_mobile)}
                    </span>
                  </a>
                </li>
              )}
              {settings.contact_email && (
                <li>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <Mail size={15} className="text-red" aria-hidden />
                    <span dir="ltr">{settings.contact_email}</span>
                  </a>
                </li>
              )}
              {settings.contact_address && (
                <li className="flex items-center gap-2.5">
                  <MapPin size={15} className="text-red" aria-hidden />
                  {settings.contact_address}
                </li>
              )}
            </ul>
            <Link
              to="/contact"
              className="link-arrow mt-5 text-white/80 hover:text-white"
            >
              تماس با ما
              <ArrowUpLeft size={15} aria-hidden />
            </Link>
          </div>
        </div>

        <div className="relative mt-14 h-16 overflow-hidden md:h-24" aria-hidden>
          <div
            className="watermark absolute inset-x-0 -bottom-3 whitespace-nowrap text-center text-[19vw] text-white/[0.045] md:text-[13rem]"
            style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
          >
            ASOUFARAD
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[0.78rem] text-white/40 md:flex-row">
          <p>
            © {currentFaYear()} {BRAND.nameFa} — تمامی حقوق محفوظ است.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-white">
              سیاست حفظ حریم خصوصی
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              قوانین و مقررات
            </Link>
            <Link to="/admin" className="transition-colors hover:text-white">
              ورود مدیریت
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
