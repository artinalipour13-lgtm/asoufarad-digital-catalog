import { useEffect, useState } from 'react'
import { CheckCircle2, Save } from 'lucide-react'
import { api } from '../../lib/api'
import { SERVICES } from '../../data/site'
import type { SiteSettings, StatItem } from '../../lib/types'
import { AdminHeader, ErrorNote, LoadingRow } from './shared'

type ServiceOverride = { title: string; short: string; description: string }

const EMPTY_STAT: StatItem = { value: '', label: '' }

export default function AdminSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [stats, setStats] = useState<StatItem[]>([])
  const [overrides, setOverrides] = useState<Record<string, ServiceOverride>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let alive = true
    api<{ settings: SiteSettings }>('/admin/settings')
      .then((data) => {
        if (!alive) return
        setSettings(data.settings)
        const currentStats = Array.isArray(data.settings.stats) ? data.settings.stats : []
        setStats([...currentStats, ...Array.from({ length: Math.max(0, 4 - currentStats.length) }, () => ({ ...EMPTY_STAT }))])
        const base: Record<string, ServiceOverride> = {}
        for (const service of SERVICES) {
          const override = data.settings.service_overrides?.[service.slug] || {}
          base[service.slug] = {
            title: override.title || service.title,
            short: override.short || service.short,
            description: override.description || service.description,
          }
        }
        setOverrides(base)
      })
      .catch((err) => setError(err.message || 'خطا در دریافت تنظیمات.'))
      .finally(() => setLoading(false))
    return () => {
      alive = false
    }
  }, [])

  const update = (key: keyof SiteSettings, value: string) => {
    setSaved(false)
    setSettings((prev) => (prev ? { ...prev, [key]: value } : prev))
  }

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!settings) return
    setSaving(true)
    setError('')
    setSaved(false)

    const cleanStats = stats.filter((item) => item.value.trim() && item.label.trim())
    const cleanOverrides: Record<string, ServiceOverride> = {}
    for (const service of SERVICES) {
      const override = overrides[service.slug]
      if (!override) continue
      const entry: ServiceOverride = { title: '', short: '', description: '' }
      let changed = false
      if (override.title !== service.title) {
        entry.title = override.title
        changed = true
      }
      if (override.short !== service.short) {
        entry.short = override.short
        changed = true
      }
      if (override.description !== service.description) {
        entry.description = override.description
        changed = true
      }
      if (changed) cleanOverrides[service.slug] = entry
    }

    try {
      const { service_overrides, ...rest } = settings
      void service_overrides
      const payload = {
        ...rest,
        stats: cleanStats,
        service_overrides: cleanOverrides,
      }
      const data = await api<{ settings: SiteSettings }>('/admin/settings', {
        method: 'PUT',
        body: payload,
      })
      setSettings(data.settings)
      setSaved(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ذخیره تنظیمات انجام نشد.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingRow />
  if (error && !settings) return <ErrorNote message={error} />

  return (
    <div>
      <AdminHeader
        title="محتوای سایت"
        description="متن‌های اصلی، اطلاعات تماس و محتوای خدمات را از این بخش به‌روز کنید."
      />

      <form onSubmit={save} className="space-y-4">
        <section className="rounded-card border border-line bg-white p-5">
          <h2 className="text-[0.95rem] font-bold text-ink">متن‌های اصلی</h2>
          <div className="mt-4 grid gap-4">
            <div>
              <label className="field-label" htmlFor="s-hero-title">
                عنوان هیرو
              </label>
              <input
                id="s-hero-title"
                className="field-input"
                value={settings?.hero_title || ''}
                onChange={(event) => update('hero_title', event.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="s-hero-sub">
                توضیح هیرو
              </label>
              <textarea
                id="s-hero-sub"
                className="field-input min-h-[80px]"
                value={settings?.hero_subtitle || ''}
                onChange={(event) => update('hero_subtitle', event.target.value)}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="s-about-title">
                  عنوان بخش درباره ما
                </label>
                <input
                  id="s-about-title"
                  className="field-input"
                  value={settings?.about_title || ''}
                  onChange={(event) => update('about_title', event.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="s-about-text">
                  متن معرفی
                </label>
                <textarea
                  id="s-about-text"
                  className="field-input min-h-[80px]"
                  value={settings?.about_text || ''}
                  onChange={(event) => update('about_text', event.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-card border border-line bg-white p-5">
          <h2 className="text-[0.95rem] font-bold text-ink">اطلاعات تماس</h2>
          <p className="mt-1 text-[0.72rem] text-ink-mute">
            فقط مقادیر تأییدشده را وارد کنید؛ فیلد خالی در سایت نمایش داده نمی‌شود.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              { key: 'contact_phone' as const, label: 'تلفن', ltr: true },
              { key: 'contact_mobile' as const, label: 'موبایل', ltr: true },
              { key: 'contact_whatsapp' as const, label: 'واتس‌اپ (با کد کشور)', ltr: true },
              { key: 'contact_email' as const, label: 'ایمیل', ltr: true },
              { key: 'contact_address' as const, label: 'موقعیت', ltr: false },
              { key: 'social_instagram' as const, label: 'اینستاگرام', ltr: true },
              { key: 'social_telegram' as const, label: 'تلگرام', ltr: true },
              { key: 'social_linkedin' as const, label: 'لینکدین', ltr: true },
            ].map((field) => (
              <div key={field.key}>
                <label className="field-label" htmlFor={`s-${field.key}`}>
                  {field.label}
                </label>
                <input
                  id={`s-${field.key}`}
                  className={`field-input ${field.ltr ? 'font-latin' : ''}`}
                  dir={field.ltr ? 'ltr' : undefined}
                  value={(settings?.[field.key] as string) || ''}
                  onChange={(event) => update(field.key, event.target.value)}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-card border border-line bg-white p-5">
          <h2 className="text-[0.95rem] font-bold text-ink">آمار و اعداد</h2>
          <p className="mt-1 text-[0.72rem] leading-6 text-ink-mute">
            این بخش فقط با اعداد تأییدشده نمایش داده می‌شود. اگر همه فیلدها خالی باشند، بخش آمار در
            سایت پنهان می‌ماند.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {stats.map((stat, index) => (
              <div key={index} className="flex gap-2">
                <input
                  className="field-input w-24 font-latin"
                  dir="ltr"
                  placeholder="مقدار"
                  aria-label={`مقدار آمار ${index + 1}`}
                  value={stat.value}
                  onChange={(event) => {
                    const next = [...stats]
                    next[index] = { ...next[index], value: event.target.value }
                    setStats(next)
                    setSaved(false)
                  }}
                />
                <input
                  className="field-input"
                  placeholder="برچسب"
                  aria-label={`برچسب آمار ${index + 1}`}
                  value={stat.label}
                  onChange={(event) => {
                    const next = [...stats]
                    next[index] = { ...next[index], label: event.target.value }
                    setStats(next)
                    setSaved(false)
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-card border border-line bg-white p-5">
          <h2 className="text-[0.95rem] font-bold text-ink">محتوای خدمات</h2>
          <p className="mt-1 text-[0.72rem] text-ink-mute">
            عنوان، خلاصه و توضیح هر خدمت در صفحات سایت از این بخش به‌روز می‌شود.
          </p>
          <div className="mt-4 space-y-4">
            {SERVICES.map((service) => {
              const value = overrides[service.slug] || {
                title: service.title,
                short: service.short,
                description: service.description,
              }
              return (
                <details key={service.slug} className="rounded-xl border border-line bg-paper p-4">
                  <summary className="cursor-pointer text-[0.85rem] font-semibold text-ink">
                    {service.no} — {value.title}
                  </summary>
                  <div className="mt-3 grid gap-3">
                    <div>
                      <label className="field-label" htmlFor={`svc-title-${service.slug}`}>
                        عنوان
                      </label>
                      <input
                        id={`svc-title-${service.slug}`}
                        className="field-input"
                        value={value.title}
                        onChange={(event) => {
                          setOverrides({
                            ...overrides,
                            [service.slug]: { ...value, title: event.target.value },
                          })
                          setSaved(false)
                        }}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor={`svc-short-${service.slug}`}>
                        خلاصه
                      </label>
                      <textarea
                        id={`svc-short-${service.slug}`}
                        className="field-input min-h-[60px]"
                        value={value.short}
                        onChange={(event) => {
                          setOverrides({
                            ...overrides,
                            [service.slug]: { ...value, short: event.target.value },
                          })
                          setSaved(false)
                        }}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor={`svc-desc-${service.slug}`}>
                        توضیحات
                      </label>
                      <textarea
                        id={`svc-desc-${service.slug}`}
                        className="field-input min-h-[100px]"
                        value={value.description}
                        onChange={(event) => {
                          setOverrides({
                            ...overrides,
                            [service.slug]: { ...value, description: event.target.value },
                          })
                          setSaved(false)
                        }}
                      />
                    </div>
                  </div>
                </details>
              )
            })}
          </div>
        </section>

        {error && <ErrorNote message={error} />}

        <div className="flex items-center justify-end gap-3">
          {saved && (
            <span className="flex items-center gap-1.5 text-[0.8rem] text-emerald-600">
              <CheckCircle2 size={15} aria-hidden />
              تغییرات ذخیره شد.
            </span>
          )}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Save size={15} aria-hidden />
            {saving ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
          </button>
        </div>
      </form>
    </div>
  )
}
