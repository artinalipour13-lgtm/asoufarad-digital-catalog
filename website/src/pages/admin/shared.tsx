import { useCallback, useEffect, useState } from 'react'
import { Loader2, RefreshCw } from 'lucide-react'
import { api } from '../../lib/api'
import { cn } from '../../lib/utils'

export type AdminMessage = {
  id: number
  name: string
  phone: string
  email: string | null
  request_type: string
  message: string
  status: string
  created_at: string
}

export type AdminInquiry = {
  id: number
  kind: string
  full_name: string
  phone: string
  email: string | null
  business_name: string | null
  category: string
  description: string
  budget: string | null
  contact_method: string | null
  status: string
  created_at: string
}

export type AdminSubscriber = {
  id: number
  email: string
  created_at: string
}

export function useList<T>(path: string) {
  const [items, setItems] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    setLoading(true)
    api<{ items: T[] }>(path)
      .then((data) => {
        setItems(data.items || [])
        setError('')
      })
      .catch((err) => setError(err.message || 'خطا در دریافت اطلاعات.'))
      .finally(() => setLoading(false))
  }, [path])

  useEffect(() => {
    load()
  }, [load])

  return { items, loading, error, reload: load }
}

export function AdminHeader({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold text-ink">{title}</h1>
        {description && <p className="mt-1 text-[0.8rem] text-ink-mute">{description}</p>}
      </div>
      {action}
    </div>
  )
}

const STATUS_MAP: Record<string, { label: string; className: string }> = {
  new: { label: 'جدید', className: 'border-red/25 bg-red-50 text-red' },
  read: { label: 'خوانده‌شده', className: 'border-blue/20 bg-blue/5 text-blue' },
  done: { label: 'انجام‌شده', className: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  archived: { label: 'بایگانی', className: 'border-line bg-paper text-ink-mute' },
}

export function StatusBadge({ status }: { status: string }) {
  const item = STATUS_MAP[status] || STATUS_MAP.new
  return (
    <span className={cn('rounded-full border px-2.5 py-0.5 text-[0.68rem] font-medium', item.className)}>
      {item.label}
    </span>
  )
}

export function LoadingRow() {
  return (
    <div className="flex items-center gap-2 rounded-card border border-line bg-white px-5 py-8 text-[0.85rem] text-ink-mute">
      <Loader2 size={16} className="animate-spin" aria-hidden />
      در حال دریافت اطلاعات…
    </div>
  )
}

export function ErrorNote({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-red/20 bg-red-50 px-5 py-4 text-[0.82rem] text-red-700">
      {message}
      {onRetry && (
        <button type="button" onClick={onRetry} className="flex items-center gap-1.5 font-semibold">
          <RefreshCw size={14} aria-hidden />
          تلاش دوباره
        </button>
      )}
    </div>
  )
}

export function EmptyNote({ text }: { text: string }) {
  return (
    <div className="rounded-card border border-dashed border-line bg-white px-5 py-10 text-center text-[0.85rem] text-ink-mute">
      {text}
    </div>
  )
}
