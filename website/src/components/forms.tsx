import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Send,
  TriangleAlert,
} from 'lucide-react'
import { ApiError, api } from '../lib/api'
import {
  BUDGET_RANGES,
  CONTACT_METHODS,
  REQUEST_TYPES,
} from '../data/site'
import { cn, isValidEmail, isValidPhone } from '../lib/utils'
import type { ContactPayload, InquiryPayload } from '../lib/types'
import { Spinner } from './ui'

function Field({
  label,
  htmlFor,
  error,
  required,
  hint,
  children,
  className,
}: {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  hint?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label className="field-label" htmlFor={htmlFor}>
        {label}
        {required && <span className="text-red"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-[0.72rem] leading-6 text-ink-mute">{hint}</p>}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div
      className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0"
      aria-hidden
    >
      <label htmlFor="website-field">وب‌سایت</label>
      <input
        id="website-field"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}

function FormError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-xl border border-red/20 bg-red-50 px-4 py-3 text-[0.85rem] leading-6 text-red-700"
    >
      <TriangleAlert size={16} className="mt-0.5 shrink-0" aria-hidden />
      {message}
    </div>
  )
}

function SuccessPanel({
  title,
  text,
  onReset,
}: {
  title: string
  text: string
  onReset: () => void
}) {
  return (
    <div className="flex flex-col items-center rounded-card border border-emerald-200 bg-emerald-50/60 px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white">
        <CheckCircle2 size={28} aria-hidden />
      </span>
      <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-[0.9rem] leading-7 text-ink-soft">{text}</p>
      <button type="button" onClick={onReset} className="btn btn-outline mt-6">
        ثبت درخواست دیگر
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Contact form                                                        */
/* ------------------------------------------------------------------ */

type ContactFormState = {
  name: string
  phone: string
  email: string
  request_type: string
  message: string
}

const EMPTY_CONTACT: ContactFormState = {
  name: '',
  phone: '',
  email: '',
  request_type: 'ai',
  message: '',
}

export function ContactForm({
  compact = false,
  defaultType,
}: {
  compact?: boolean
  defaultType?: string
}) {
  const [form, setForm] = useState<ContactFormState>(() => ({
    ...EMPTY_CONTACT,
    request_type: defaultType || EMPTY_CONTACT.request_type,
  }))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState('')
  const [website, setWebsite] = useState('')
  const [startedAt, setStartedAt] = useState(() => Date.now())

  const update = (key: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (form.name.trim().length < 3) next.name = 'نام و نام خانوادگی را کامل وارد کنید.'
    if (!isValidPhone(form.phone)) next.phone = 'شماره تماس معتبر وارد کنید. مثال: ۰۹۱۲۳۴۵۶۷۸۹'
    if (form.email.trim() && !isValidEmail(form.email)) next.email = 'ایمیل وارد شده معتبر نیست.'
    if (!form.request_type) next.request_type = 'نوع درخواست را انتخاب کنید.'
    if (form.message.trim().length < 10) next.message = 'توضیحات را کامل‌تر بنویسید (حداقل ۱۰ کاراکتر).'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (status === 'loading') return
    if (!validate()) return

    setStatus('loading')
    setServerError('')
    const payload: ContactPayload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      request_type: form.request_type,
      message: form.message.trim(),
      website,
      started_at: startedAt,
    }

    try {
      await api('/contact', { method: 'POST', body: payload })
      setStatus('success')
      setForm({ ...EMPTY_CONTACT, request_type: defaultType || EMPTY_CONTACT.request_type })
    } catch (error) {
      setStatus('error')
      setServerError(
        error instanceof ApiError ? error.message : 'ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.',
      )
    }
  }

  if (status === 'success') {
    return (
      <SuccessPanel
        title="درخواست شما ثبت شد"
        text="از تماس شما سپاسگزاریم. درخواست در سامانه اسوفراد ثبت شد و در اولین فرصت برای هماهنگی با شما تماس می‌گیریم."
        onReset={() => {
          setStatus('idle')
          setStartedAt(Date.now())
        }}
      />
    )
  }

  return (
    <form onSubmit={submit} noValidate className="relative">
      <Honeypot value={website} onChange={setWebsite} />
      <div className={cn('grid gap-4 sm:grid-cols-2', compact && 'sm:grid-cols-1')}>
        <Field label="نام و نام خانوادگی" htmlFor="contact-name" error={errors.name} required>
          <input
            id="contact-name"
            className="field-input"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            placeholder="مثلاً سارا احمدی"
          />
        </Field>
        <Field label="شماره تماس" htmlFor="contact-phone" error={errors.phone} required>
          <input
            id="contact-phone"
            className="field-input font-latin"
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            placeholder="0912 000 0000"
          />
        </Field>
        <Field label="ایمیل" htmlFor="contact-email" error={errors.email} hint="اختیاری">
          <input
            id="contact-email"
            className="field-input font-latin"
            dir="ltr"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="نوع درخواست" htmlFor="contact-type" error={errors.request_type} required>
          <select
            id="contact-type"
            className="field-input"
            value={form.request_type}
            onChange={(event) => update('request_type', event.target.value)}
            aria-invalid={Boolean(errors.request_type)}
          >
            {REQUEST_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="توضیحات پروژه"
          htmlFor="contact-message"
          error={errors.message}
          required
          className="sm:col-span-2"
        >
          <textarea
            id="contact-message"
            className="field-input min-h-[132px] resize-y"
            value={form.message}
            onChange={(event) => update('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            placeholder="کوتاه درباره نیاز، هدف و بازه زمانی مورد نظرتان بنویسید…"
          />
        </Field>
      </div>

      {serverError && <div className="mt-4"><FormError message={serverError} /></div>}

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'loading'}>
          {status === 'loading' ? (
            <>
              <Spinner />
              در حال ارسال…
            </>
          ) : (
            <>
              ارسال درخواست
              <Send size={16} aria-hidden />
            </>
          )}
        </button>
        <p className="text-[0.72rem] leading-6 text-ink-mute">
          اطلاعات شما فقط برای پاسخ به همین درخواست استفاده می‌شود.
        </p>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* Multi-step project inquiry                                          */
/* ------------------------------------------------------------------ */

type InquiryState = {
  full_name: string
  phone: string
  email: string
  business_name: string
  category: string
  description: string
  budget: string
  contact_method: string
}

const EMPTY_INQUIRY: InquiryState = {
  full_name: '',
  phone: '',
  email: '',
  business_name: '',
  category: 'ai',
  description: '',
  budget: '',
  contact_method: 'phone',
}

const STEPS = [
  { title: 'اطلاعات شخصی', short: 'شخصی' },
  { title: 'اطلاعات کسب‌وکار', short: 'کسب‌وکار' },
  { title: 'دسته‌بندی پروژه', short: 'دسته' },
  { title: 'جزئیات پروژه', short: 'جزئیات' },
  { title: 'بازبینی و ارسال', short: 'بازبینی' },
]

export function StartProjectForm({ presetType }: { presetType?: string }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [form, setForm] = useState<InquiryState>(() => ({
    ...EMPTY_INQUIRY,
    category: presetType && REQUEST_TYPES.some((t) => t.value === presetType) ? presetType : 'ai',
  }))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [serverError, setServerError] = useState('')
  const [website, setWebsite] = useState('')
  const [startedAt, setStartedAt] = useState(() => Date.now())

  useEffect(() => {
    if (presetType && REQUEST_TYPES.some((t) => t.value === presetType)) {
      setForm((prev) => ({ ...prev, category: presetType }))
    }
  }, [presetType])

  const update = (key: keyof InquiryState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const categoryLabel = useMemo(
    () => REQUEST_TYPES.find((type) => type.value === form.category)?.label || '',
    [form.category],
  )
  const methodLabel = useMemo(
    () => CONTACT_METHODS.find((method) => method.value === form.contact_method)?.label || '',
    [form.contact_method],
  )
  const budgetLabel = useMemo(
    () => BUDGET_RANGES.find((budget) => budget.value === form.budget)?.label || 'بدون تعیین بودجه',
    [form.budget],
  )

  const validateStep = (index: number) => {
    const next: Record<string, string> = {}
    if (index === 0) {
      if (form.full_name.trim().length < 3) next.full_name = 'نام و نام خانوادگی را کامل وارد کنید.'
      if (!isValidPhone(form.phone)) next.phone = 'شماره تماس معتبر وارد کنید. مثال: ۰۹۱۲۳۴۵۶۷۸۹'
      if (form.email.trim() && !isValidEmail(form.email)) next.email = 'ایمیل وارد شده معتبر نیست.'
    }
    if (index === 2 && !form.category) {
      next.category = 'یکی از دسته‌ها را انتخاب کنید.'
    }
    if (index === 3) {
      if (form.description.trim().length < 20)
        next.description = 'توضیحات پروژه را کامل‌تر بنویسید (حداقل ۲۰ کاراکتر).'
      if (!form.contact_method) next.contact_method = 'روش ارتباط ترجیحی را انتخاب کنید.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const next = () => {
    if (!validateStep(step)) return
    setDirection(1)
    setStep((value) => Math.min(value + 1, STEPS.length - 1))
  }

  const back = () => {
    setDirection(-1)
    setStep((value) => Math.max(value - 1, 0))
  }

  const submit = async () => {
    if (status === 'loading') return
    if (!validateStep(0) || !validateStep(2) || !validateStep(3)) {
      setStep(0)
      return
    }
    setStatus('loading')
    setServerError('')

    const payload: InquiryPayload = {
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      business_name: form.business_name.trim() || undefined,
      category: form.category,
      description: form.description.trim(),
      budget: form.budget || undefined,
      contact_method: form.contact_method,
      website,
      started_at: startedAt,
    }

    try {
      await api('/inquiries', { method: 'POST', body: payload })
      navigate('/success?type=project')
    } catch (error) {
      setStatus('error')
      setServerError(
        error instanceof ApiError ? error.message : 'ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.',
      )
    }
  }

  const progress = ((step + 1) / STEPS.length) * 100

  return (
    <div className="surface overflow-hidden">
      <div className="border-b border-line bg-paper/70 px-5 py-5 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.8rem] font-semibold text-ink">
            مرحله {step + 1} از {STEPS.length}
          </p>
          <p className="text-[0.78rem] text-ink-mute">{STEPS[step].title}</p>
        </div>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-red transition-all duration-500 ease-premium"
            style={{ width: `${progress}%` }}
          />
        </div>
        <ol className="mt-4 hidden items-center justify-between gap-1 sm:flex">
          {STEPS.map((item, index) => (
            <li key={item.short} className="flex items-center gap-2">
              <span
                className={cn(
                  'flex h-6 w-6 items-center justify-center rounded-full border text-[0.65rem] font-bold transition-colors',
                  index < step && 'border-red bg-red text-white',
                  index === step && 'border-red bg-white text-red',
                  index > step && 'border-line bg-white text-ink-mute',
                )}
              >
                {index < step ? <Check size={12} aria-hidden /> : index + 1}
              </span>
              <span
                className={cn(
                  'text-[0.72rem]',
                  index === step ? 'font-semibold text-ink' : 'text-ink-mute',
                )}
              >
                {item.short}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (step === STEPS.length - 1) submit()
          else next()
        }}
        noValidate
        className="relative px-5 py-7 md:px-8 md:py-9"
      >
        <Honeypot value={website} onChange={setWebsite} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: direction * -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="نام و نام خانوادگی" htmlFor="inq-name" error={errors.full_name} required>
                  <input
                    id="inq-name"
                    className="field-input"
                    autoComplete="name"
                    value={form.full_name}
                    onChange={(event) => update('full_name', event.target.value)}
                    aria-invalid={Boolean(errors.full_name)}
                    placeholder="مثلاً سارا احمدی"
                  />
                </Field>
                <Field label="شماره تماس" htmlFor="inq-phone" error={errors.phone} required>
                  <input
                    id="inq-phone"
                    className="field-input font-latin"
                    dir="ltr"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(event) => update('phone', event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="0912 000 0000"
                  />
                </Field>
                <Field
                  label="ایمیل"
                  htmlFor="inq-email"
                  error={errors.email}
                  hint="اختیاری — برای ارسال خلاصه درخواست"
                  className="sm:col-span-2"
                >
                  <input
                    id="inq-email"
                    className="field-input font-latin"
                    dir="ltr"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                  />
                </Field>
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-4">
                <Field
                  label="نام کسب‌وکار یا سازمان"
                  htmlFor="inq-business"
                  hint="اختیاری — اگر درخواست شخصی است، این مرحله را رد کنید."
                >
                  <input
                    id="inq-business"
                    className="field-input"
                    autoComplete="organization"
                    value={form.business_name}
                    onChange={(event) => update('business_name', event.target.value)}
                    placeholder="نام شرکت، تیم یا کسب‌وکار"
                  />
                </Field>
                <p className="rounded-xl bg-paper px-4 py-3 text-[0.8rem] leading-7 text-ink-soft">
                  اگر اطلاعات بیشتری مثل حوزه فعالیت یا اندازه تیم دارید، در مرحله «جزئیات پروژه»
                  بنویسید تا پیشنهاد دقیق‌تری آماده کنیم.
                </p>
              </div>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="field-label mb-3">
                  دسته‌بندی پروژه <span className="text-red">*</span>
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {REQUEST_TYPES.map((type) => {
                    const active = form.category === type.value
                    return (
                      <label
                        key={type.value}
                        className={cn(
                          'flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-[0.9rem] transition-all',
                          active
                            ? 'border-red bg-red-50 text-ink'
                            : 'border-line bg-white text-ink-soft hover:border-ink/30',
                        )}
                      >
                        <span className="font-medium">{type.label}</span>
                        <input
                          type="radio"
                          name="category"
                          value={type.value}
                          checked={active}
                          onChange={() => update('category', type.value)}
                          className="sr-only"
                        />
                        <span
                          className={cn(
                            'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                            active ? 'border-red bg-red text-white' : 'border-line text-transparent',
                          )}
                        >
                          <Check size={12} aria-hidden />
                        </span>
                      </label>
                    )
                  })}
                </div>
                {errors.category && (
                  <p className="field-error" role="alert">
                    {errors.category}
                  </p>
                )}
              </fieldset>
            )}

            {step === 3 && (
              <div className="grid gap-4">
                <Field
                  label="توضیحات پروژه"
                  htmlFor="inq-description"
                  error={errors.description}
                  required
                  hint="نیاز، هدف، مخاطب و بازه زمانی مورد نظرتان را بنویسید."
                >
                  <textarea
                    id="inq-description"
                    className="field-input min-h-[150px] resize-y"
                    value={form.description}
                    onChange={(event) => update('description', event.target.value)}
                    aria-invalid={Boolean(errors.description)}
                    placeholder="مثلاً می‌خواهیم درخواست‌های مشتریان به‌صورت خودکار دسته‌بندی و به تیم مربوط ارجاع شوند…"
                  />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="بازه بودجه" htmlFor="inq-budget" hint="اختیاری">
                    <select
                      id="inq-budget"
                      className="field-input"
                      value={form.budget}
                      onChange={(event) => update('budget', event.target.value)}
                    >
                      {BUDGET_RANGES.map((budget) => (
                        <option key={budget.value || 'none'} value={budget.value}>
                          {budget.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field
                    label="روش ارتباط ترجیحی"
                    htmlFor="inq-method"
                    error={errors.contact_method}
                    required
                  >
                    <select
                      id="inq-method"
                      className="field-input"
                      value={form.contact_method}
                      onChange={(event) => update('contact_method', event.target.value)}
                      aria-invalid={Boolean(errors.contact_method)}
                    >
                      {CONTACT_METHODS.map((method) => (
                        <option key={method.value} value={method.value}>
                          {method.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <p className="mb-4 text-[0.9rem] leading-7 text-ink-soft">
                  اطلاعات زیر را یک بار بازبینی کنید. در صورت نیاز می‌توانید هر بخش را ویرایش کنید.
                </p>
                <dl className="divide-y divide-line rounded-xl border border-line">
                  {[
                    { label: 'نام و نام خانوادگی', value: form.full_name, step: 0 },
                    { label: 'شماره تماس', value: form.phone, step: 0, ltr: true },
                    { label: 'ایمیل', value: form.email || '—', step: 0, ltr: true },
                    { label: 'کسب‌وکار', value: form.business_name || '—', step: 1 },
                    { label: 'دسته پروژه', value: categoryLabel, step: 2 },
                    { label: 'بازه بودجه', value: budgetLabel, step: 3 },
                    { label: 'روش ارتباط', value: methodLabel, step: 3 },
                  ].map((row) => (
                    <div key={row.label} className="flex items-start justify-between gap-4 px-4 py-3">
                      <dt className="text-[0.8rem] text-ink-mute">{row.label}</dt>
                      <dd className="flex items-center gap-3 text-[0.85rem] font-medium text-ink">
                        <span className={row.ltr ? 'font-latin' : ''} dir={row.ltr ? 'ltr' : undefined}>
                          {row.value}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setDirection(-1)
                            setStep(row.step)
                          }}
                          className="text-[0.72rem] font-semibold text-red hover:underline"
                        >
                          ویرایش
                        </button>
                      </dd>
                    </div>
                  ))}
                  <div className="px-4 py-3">
                    <dt className="text-[0.8rem] text-ink-mute">توضیحات</dt>
                    <dd className="mt-1 text-[0.85rem] leading-7 text-ink">{form.description}</dd>
                  </div>
                </dl>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {serverError && (
          <div className="mt-5">
            <FormError message={serverError} />
          </div>
        )}

        <div className="mt-8 flex flex-col-reverse items-stretch gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={back}
            disabled={step === 0 || status === 'loading'}
            className="btn btn-outline disabled:opacity-40"
          >
            <ArrowRight size={16} aria-hidden />
            مرحله قبل
          </button>

          {step === STEPS.length - 1 ? (
            <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
              {status === 'loading' ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden />
                  در حال ارسال…
                </>
              ) : (
                <>
                  ارسال درخواست
                  <Send size={16} aria-hidden />
                </>
              )}
            </button>
          ) : (
            <button type="submit" className="btn btn-primary">
              مرحله بعد
              <ArrowLeft size={16} aria-hidden />
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Newsletter                                                          */
/* ------------------------------------------------------------------ */

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (status === 'loading') return
    if (!isValidEmail(email)) {
      setStatus('error')
      setMessage('ایمیل معتبر وارد کنید.')
      return
    }
    setStatus('loading')
    setMessage('')
    try {
      await api('/newsletter', { method: 'POST', body: { email } })
      setStatus('success')
      setEmail('')
      setMessage('عضویت شما ثبت شد.')
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof ApiError ? error.message : 'ثبت عضویت انجام نشد.')
    }
  }

  return (
    <form onSubmit={submit} noValidate className="mt-6">
      <label htmlFor="newsletter-email" className="mb-2 block text-[0.8rem] text-white/50">
        خبرنامه اسوفراد — یادداشت‌های فناوری و هوش مصنوعی
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          dir="ltr"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setStatus('idle')
          }}
          placeholder="you@example.com"
          aria-invalid={status === 'error'}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 font-latin text-sm text-white placeholder:text-white/25 focus:border-red focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn btn-primary !rounded-xl !px-4 !py-2.5 !text-[0.82rem]"
        >
          {status === 'loading' ? <Spinner /> : 'عضویت'}
        </button>
      </div>
      {message && (
        <p
          className={cn(
            'mt-2 text-[0.75rem]',
            status === 'success' ? 'text-emerald-400' : 'text-red-300',
          )}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  )
}
