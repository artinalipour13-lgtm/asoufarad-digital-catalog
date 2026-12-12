import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSite } from '../lib/site-context'

type SeoProps = {
  title: string
  description: string
  noIndex?: boolean
}

const SITE_NAME = 'ASOUFARAD'

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let tag = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', rel)
    document.head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

export default function Seo({ title, description, noIndex = false }: SeoProps) {
  const location = useLocation()
  const { settings } = useSite()

  useEffect(() => {
    const origin = window.location.origin
    const url = `${origin}${location.pathname}`
    const fullTitle = title === SITE_NAME ? SITE_NAME : `${title} | ${SITE_NAME}`

    document.title = fullTitle
    document.documentElement.lang = 'fa'
    document.documentElement.dir = 'rtl'

    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex,nofollow' : 'index,follow')
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'fa_IR')
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'ASOUFARAD')
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${origin}/brand/asoufarad-logo.png`)
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setLink('canonical', url)

    const sameAs = [settings.social_instagram, settings.social_telegram, settings.social_linkedin].filter(
      Boolean,
    )

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'ASOUFARAD',
      alternateName: 'اسوفراد',
      url: origin,
      logo: `${origin}/brand/asoufarad-logo.png`,
      description,
      sameAs,
      contactPoint: settings.contact_phone
        ? [
            {
              '@type': 'ContactPoint',
              telephone: settings.contact_phone,
              contactType: 'customer support',
              areaServed: 'IR',
              availableLanguage: ['fa'],
            },
          ]
        : undefined,
    }

    let script = document.getElementById('asf-jsonld') as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = 'asf-jsonld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)
  }, [title, description, noIndex, location.pathname, settings])

  return null
}
