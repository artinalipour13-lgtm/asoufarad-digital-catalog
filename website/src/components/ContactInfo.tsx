import { Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Smartphone } from 'lucide-react'
import { useSite } from '../lib/site-context'
import { faNum, telHref, whatsappHref } from '../lib/utils'

export default function ContactInfo() {
  const { settings } = useSite()

  const rows = [
    settings.contact_phone && {
      icon: Phone,
      label: 'تلفن',
      value: faNum(settings.contact_phone),
      href: telHref(settings.contact_phone),
      ltr: true,
    },
    settings.contact_mobile && {
      icon: Smartphone,
      label: 'موبایل',
      value: faNum(settings.contact_mobile),
      href: telHref(settings.contact_mobile),
      ltr: true,
    },
    settings.contact_whatsapp && {
      icon: MessageCircle,
      label: 'واتس‌اپ',
      value: faNum(settings.contact_mobile || settings.contact_whatsapp),
      href: whatsappHref(settings.contact_whatsapp),
      ltr: true,
      external: true,
    },
    settings.contact_email && {
      icon: Mail,
      label: 'ایمیل',
      value: settings.contact_email,
      href: `mailto:${settings.contact_email}`,
      ltr: true,
    },
    settings.contact_address && {
      icon: MapPin,
      label: 'موقعیت',
      value: settings.contact_address,
      href: null,
    },
  ].filter(Boolean) as {
    icon: typeof Phone
    label: string
    value: string
    href: string | null
    ltr?: boolean
    external?: boolean
  }[]

  const socials = [
    { href: settings.social_instagram, label: 'اینستاگرام', Icon: Instagram },
    { href: settings.social_telegram, label: 'تلگرام', Icon: Send },
    { href: settings.social_linkedin, label: 'لینکدین', Icon: Linkedin },
  ].filter((item) => item.href)

  return (
    <div>
      <ul className="space-y-1">
        {rows.map((row) => {
          const Icon = row.icon
          const content = (
            <>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-red transition-colors group-hover:border-red/30">
                <Icon size={17} strokeWidth={1.7} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.72rem] text-ink-mute">{row.label}</span>
                <span
                  className={`block text-[0.9rem] font-medium text-ink ${row.ltr ? 'font-latin tabular' : ''}`}
                  dir={row.ltr ? 'ltr' : undefined}
                >
                  {row.value}
                </span>
              </span>
            </>
          )
          return (
            <li key={row.label}>
              {row.href ? (
                <a
                  href={row.href}
                  {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-paper"
                >
                  {content}
                </a>
              ) : (
                <div className="flex items-center gap-3 px-2 py-2.5">{content}</div>
              )}
            </li>
          )
        })}
      </ul>

      {socials.length > 0 && (
        <div className="mt-5 border-t border-line pt-5">
          <p className="mb-3 text-[0.72rem] text-ink-mute">شبکه‌های اجتماعی</p>
          <div className="flex items-center gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink-soft transition-colors hover:border-red hover:text-red"
              >
                <Icon size={17} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
