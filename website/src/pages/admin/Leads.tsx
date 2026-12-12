import { useState } from 'react'
import { Mail, MessageCircle, Phone, Trash2 } from 'lucide-react'
import { api } from '../../lib/api'
import { REQUEST_TYPES } from '../../data/site'
import { faNum, formatFaDate, telHref, whatsappHref } from '../../lib/utils'
import {
  AdminHeader,
  EmptyNote,
  ErrorNote,
  LoadingRow,
  StatusBadge,
  useList,
  type AdminInquiry,
  type AdminMessage,
} from './shared'

type Props = { kind: 'messages' | 'project' | 'consultation' }

const TITLES: Record<Props['kind'], { title: string; description: string }> = {
  messages: { title: 'پیام‌های تماس', description: 'پیام‌های ارسال‌شده از فرم تماس سایت.' },
  project: { title: 'درخواست پروژه', description: 'درخواست‌های ثبت‌شده از فرم شروع پروژه.' },
  consultation: {
    title: 'درخواست مشاوره',
    description: 'درخواست‌هایی که دسته آن‌ها «مشاوره» انتخاب شده است.',
  },
}

function categoryLabel(value: string) {
  return REQUEST_TYPES.find((item) => item.value === value)?.label || value
}

export default function Leads({ kind }: Props) {
  const isMessages = kind === 'messages'
  const path = isMessages
    ? '/admin/messages'
    : `/admin/inquiries?kind=${kind === 'consultation' ? 'consultation' : 'project'}`
  const { items, loading, error, reload } = useList<AdminMessage | AdminInquiry>(path)
  const [busyId, setBusyId] = useState<number | null>(null)

  const updateStatus = async (id: number, status: string) => {
    setBusyId(id)
    try {
      await api(`${isMessages ? '/admin/messages' : '/admin/inquiries'}/${id}`, {
        method: 'PATCH',
        body: { status },
      })
      reload()
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'به‌روزرسانی انجام نشد.')
    } finally {
      setBusyId(null)
    }
  }

  const remove = async (id: number) => {
    if (!window.confirm('این مورد حذف شود؟ این کار قابل بازگشت نیست.')) return
    setBusyId(id)
    try {
      await api(`${isMessages ? '/admin/messages' : '/admin/inquiries'}/${id}`, { method: 'DELETE' })
      reload()
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'حذف انجام نشد.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div>
      <AdminHeader {...TITLES[kind]} />
      {loading && <LoadingRow />}
      {error && <ErrorNote message={error} onRetry={reload} />}
      {!loading && !error && items.length === 0 && (
        <EmptyNote text="هنوز موردی ثبت نشده است." />
      )}

      <div className="space-y-3">
        {items.map((item) => {
          const isMsg = isMessages
          const name = isMsg ? (item as AdminMessage).name : (item as AdminInquiry).full_name
          const category = isMsg
            ? categoryLabel((item as AdminMessage).request_type)
            : categoryLabel((item as AdminInquiry).category)
          const body = isMsg ? (item as AdminMessage).message : (item as AdminInquiry).description
          const inquiry = isMsg ? null : (item as AdminInquiry)
          const busy = busyId === item.id

          return (
            <article
              key={item.id}
              className="rounded-card border border-line bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[0.95rem] font-bold text-ink">{name}</h2>
                    <StatusBadge status={item.status} />
                    <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[0.66rem] text-ink-mute">
                      {category}
                    </span>
                  </div>
                  <p className="mt-1 text-[0.72rem] text-ink-mute">{formatFaDate(item.created_at)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <a
                    href={telHref(item.phone)}
                    className="flex h-8 items-center gap-1.5 rounded-lg border border-line px-2.5 text-[0.72rem] text-ink-soft hover:border-red/40 hover:text-red"
                    dir="ltr"
                  >
                    <Phone size={12} aria-hidden />
                    <span className="font-latin tabular">{faNum(item.phone)}</span>
                  </a>
                  <a
                    href={whatsappHref(item.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-soft hover:border-emerald-300 hover:text-emerald-600"
                    aria-label="واتس‌اپ"
                  >
                    <MessageCircle size={13} aria-hidden />
                  </a>
                  {item.email && (
                    <a
                      href={`mailto:${item.email}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-soft hover:border-blue/40 hover:text-blue"
                      aria-label="ایمیل"
                    >
                      <Mail size={13} aria-hidden />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    disabled={busy}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-mute hover:border-red/40 hover:text-red disabled:opacity-40"
                    aria-label="حذف"
                  >
                    <Trash2 size={13} aria-hidden />
                  </button>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-line rounded-lg bg-paper px-4 py-3 text-[0.82rem] leading-7 text-ink-soft">
                {body}
              </p>

              {inquiry && (
                <dl className="mt-3 grid gap-2 text-[0.74rem] text-ink-soft sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <dt className="text-ink-mute">کسب‌وکار</dt>
                    <dd>{inquiry.business_name || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-mute">بودجه</dt>
                    <dd>{inquiry.budget || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-mute">روش ارتباط</dt>
                    <dd>{inquiry.contact_method || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-mute">ایمیل</dt>
                    <dd className="font-latin" dir="ltr">
                      {inquiry.email || '—'}
                    </dd>
                  </div>
                </dl>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
                {[
                  { value: 'read', label: 'خوانده شد' },
                  { value: 'done', label: 'انجام شد' },
                  { value: 'archived', label: 'بایگانی' },
                  { value: 'new', label: 'بازگردانی به جدید' },
                ].map((action) => (
                  <button
                    key={action.value}
                    type="button"
                    disabled={busy || item.status === action.value}
                    onClick={() => updateStatus(item.id, action.value)}
                    className="rounded-lg border border-line px-2.5 py-1 text-[0.7rem] text-ink-soft transition-colors hover:border-ink/30 hover:text-ink disabled:opacity-35"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
