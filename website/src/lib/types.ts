export type Service = {
  slug: string
  no: string
  title: string
  short: string
  description: string
  features: string[]
  useCases: { title: string; text: string }[]
  deliverables: string[]
  keywords: string[]
}

export type Project = {
  id?: number
  slug: string
  title: string
  category: string
  summary: string
  description?: string
  challenge?: string
  solution?: string
  technologies?: string[]
  cover_image?: string | null
  gallery?: string[]
  featured?: boolean
  published?: boolean
  live_url?: string | null
  created_at?: string
}

export type Faq = {
  id?: number
  question: string
  answer: string
  category: string
  sort_order?: number
}

export type StatItem = { value: string; label: string }

export type Testimonial = {
  name: string
  role: string
  quote: string
  company?: string | null
  avatar?: string | null
}

export type SiteSettings = {
  hero_title: string
  hero_subtitle: string
  about_title: string
  about_text: string
  contact_email: string
  contact_phone: string
  contact_mobile: string
  contact_address: string
  contact_whatsapp: string
  social_instagram: string
  social_telegram: string
  social_linkedin: string
  stats: StatItem[]
  testimonials: Testimonial[]
  service_overrides?: Record<string, { title?: string; short?: string; description?: string }>
}

export type SiteData = {
  settings: SiteSettings
  services: Service[]
  faqs: Faq[]
}

export type InquiryPayload = {
  full_name: string
  phone: string
  email?: string
  business_name?: string
  category: string
  description: string
  budget?: string
  contact_method: string
  website?: string
  started_at?: number
}

export type ContactPayload = {
  name: string
  phone: string
  email?: string
  request_type: string
  message: string
  website?: string
  started_at?: number
}

export type ConsultationPayload = {
  name: string
  phone: string
  email?: string
  topic: string
  preferred_time?: string
  message: string
  website?: string
  started_at?: number
}
