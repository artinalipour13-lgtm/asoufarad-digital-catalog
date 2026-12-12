import { clsx, type ClassValue } from 'clsx'

export const cn = (...inputs: ClassValue[]) => clsx(inputs)

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

export function faNum(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)])
}

export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
}

export function digitsOnly(value: string): string {
  return normalizeDigits(value).replace(/\D/g, '')
}

export function telHref(phone: string): string {
  const normalized = normalizeDigits(phone).replace(/[^\d+]/g, '')
  return `tel:${normalized}`
}

export function whatsappHref(phone: string): string {
  return `https://wa.me/${digitsOnly(phone)}`
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

/** Iranian mobile (09xxxxxxxxx) or landline (0 + area code, 11 digits). */
export function isValidPhone(value: string): boolean {
  const digits = digitsOnly(value)
  return /^09\d{9}$/.test(digits) || /^0\d{10}$/.test(digits)
}

export function formatFaDate(value?: string | null): string {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  } catch {
    return ''
  }
}

export function currentFaYear(): string {
  try {
    return new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date())
  } catch {
    return '۱۴۰۵'
  }
}
