import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { DEFAULT_SETTINGS, FALLBACK_FAQS, SERVICES } from '../data/site'
import type { Faq, Service, SiteData, SiteSettings } from './types'
import { api } from './api'

const fallback: SiteData = {
  settings: DEFAULT_SETTINGS,
  services: SERVICES,
  faqs: FALLBACK_FAQS,
}

type SiteContextValue = {
  site: SiteData
  settings: SiteSettings
  services: Service[]
  faqs: Faq[]
  ready: boolean
}

const SiteContext = createContext<SiteContextValue>({
  site: fallback,
  settings: DEFAULT_SETTINGS,
  services: SERVICES,
  faqs: FALLBACK_FAQS,
  ready: false,
})

export function SiteProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<SiteData>(fallback)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    api<Partial<SiteData>>('/site')
      .then((data) => {
        if (!alive) return
        const settings: SiteSettings = {
          ...DEFAULT_SETTINGS,
          ...(data.settings || {}),
          stats: Array.isArray(data.settings?.stats) ? data.settings!.stats : [],
          testimonials: Array.isArray(data.settings?.testimonials)
            ? data.settings!.testimonials
            : [],
        }
        const overrides = settings.service_overrides || {}
        const base = data.services && data.services.length ? data.services : SERVICES
        setSite({
          settings,
          services: base.map((service) => ({
            ...service,
            ...(overrides[service.slug] || {}),
          })),
          faqs: data.faqs && data.faqs.length ? data.faqs : FALLBACK_FAQS,
        })
      })
      .catch(() => {
        /* The static fallback keeps the site fully usable if the API is down. */
      })
      .finally(() => {
        if (alive) setReady(true)
      })
    return () => {
      alive = false
    }
  }, [])

  const value = useMemo<SiteContextValue>(
    () => ({
      site,
      settings: site.settings,
      services: site.services,
      faqs: site.faqs,
      ready,
    }),
    [site, ready],
  )

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  return useContext(SiteContext)
}
