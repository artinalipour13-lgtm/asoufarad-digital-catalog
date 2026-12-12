import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ExternalLink,
  FolderKanban,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MessageSquare,
  Settings2,
  Sparkles,
  TriangleAlert,
  type LucideProps,
} from 'lucide-react'
import Seo from '../../components/Seo'
import { api } from '../../lib/api'
import { cn, faNum } from '../../lib/utils'
import Leads from './Leads'
import AdminProjects from './AdminProjects'
import AdminFaqs from './AdminFaqs'
import AdminSettings from './AdminSettings'
import { AdminHeader, ErrorNote } from './shared'

type User = { id: number; username: string; role: string }
type Tab = 'overview' | 'messages' | 'project' | 'consultation' | 'newsletter' | 'projects' | 'faqs' | 'settings'

const TABS: { key: Tab; label: string; icon: React.ComponentType<LucideProps> }[] = [
  { key: 'overview', label: 'نمای کلی', icon: LayoutDashboard },
  { key: 'messages', label: 'پیام‌ها', icon: Inbox },
  { key: 'project', label: 'درخواست پروژه', icon: FolderKanban },
  { key: 'consultation', label: 'مشاوره', icon: MessageSquare },
  { key: 'newsletter', label: 'خبرنامه', icon: Mail },
  { key: 'projects', label: 'پروژه‌ها', icon: Sparkles },
  { key: 'faqs', label: 'سوالات متداول', icon: HelpCircle },
  { key: 'settings', label: 'محتوای سایت', icon: Settings2 },
]

type Counts = {
  messages: number
  messages_total: number
  inquiries: number
  inquiries_total: number
  consultations: number
  subscribers: number
  projects: number
  faqs: number
}

function Overview({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  const [counts, setCounts] = useState<Counts | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api<{ counts: Counts }>('/admin/overview')
      .then((data) => setCounts(data.counts))
      .catch((err) => setError(err.message || 'خطا در دریافت آمار.'))
  }, [])

  if (error) return <ErrorNote message={error} />
  if (!counts) {
    return (
      <div className="flex items-center gap-2 rounded-card border border-line bg-white px-5 py-8 text-[0.85rem] text-ink-mute">
        <Loader2 size={16} className="animate-spin" aria-hidden />
        در حال دریافت آمار…
      </div>
    )
  }

  const cards = [
    { label: 'پیام جدید', value: counts.messages, total: counts.messages_total, tab: 'messages' as Tab },
    { label: 'درخواست پروژه', value: counts.inquiries, total: counts.inquiries_total, tab: 'project' as Tab },
    { label: 'درخواست مشاوره', value: counts.consultations, tab: 'consultation' as Tab },
    { label: 'مشترک خبرنامه', value: counts.subscribers, tab: 'newsletter' as Tab },
    { label: 'پروژه‌ها', value: counts.projects, tab: 'projects' as Tab },
    { label: 'سوالات متداول', value: counts.faqs, tab: 'faqs' as Tab },
  ]

  return (
    <div>
      <AdminHeader title="نمای کلی" description="وضعیت محتوای سایت و درخواست‌های تازه." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onNavigate(card.tab)}
            className="group rounded-card border border-line bg-white p-5 text-start transition-all hover:-translate-y-0.5 hover:border-red/25 hover:shadow-card"
          >
            <p className="text-[0.78rem] text-ink-mute">{card.label}</p>
            <p className="mt-2 font-latin text-3xl font-extrabold tabular text-ink">
              {faNum(card.value)}
            </p>
            {typeof card.total === 'number' && (
              <p className="mt-1 text-[0.7rem] text-ink-mute">از {faNum(card.total)} مورد</p>
            )}
            <span className="mt-3 inline-block text-[0.72rem] font-semibold text-red opacity-0 transition-opacity group-hover:opacity-100">
              مشاهده
            </span>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-card border border-line bg-white p-5">
        <h2 className="text-[0.9rem] font-bold text-ink">یادآوری</h2>
        <p className="mt-1 text-[0.8rem] leading-7 text-ink-soft">
          این پنل فقط برای مدیریت محتوای همین وب‌سایت است و به سامانه‌های دیگر اسوفراد متصل نیست.
          برای انتشار پروژه جدید یا تغییر متن خدمات، از بخش‌های «پروژه‌ها» و «محتوای سایت» استفاده
          کنید.
        </p>
      </div>
    </div>
  )
}

function Newsletter() {
  const [items, setItems] = useState<{ id: number; email: string; created_at: string }[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    api<{ items: { id: number; email: string; created_at: string }[] }>('/admin/newsletter')
      .then((data) => setItems(data.items))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const remove = async (id: number) => {
    if (!window.confirm('این ایمیل حذف شود؟')) return
    try {
      await api(`/admin/newsletter/${id}`, { method: 'DELETE' })
      load()
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'حذف انجام نشد.')
    }
  }

  return (
    <div>
      <AdminHeader title="خبرنامه" description="ایمیل‌های ثبت‌شده در فرم خبرنامه." />
      {error && <ErrorNote message={error} onRetry={load} />}
      {loading && <p className="text-[0.85rem] text-ink-mute">در حال دریافت…</p>}
      {!loading && items.length === 0 && (
        <div className="rounded-card border border-dashed border-line bg-white px-5 py-10 text-center text-[0.85rem] text-ink-mute">
          هنوز ایمیلی ثبت نشده است.
        </div>
      )}
      {items.length > 0 && (
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          <table className="w-full min-w-[420px] text-[0.82rem]">
            <thead className="bg-paper text-ink-mute">
              <tr>
                <th className="px-4 py-3 text-start font-medium">ایمیل</th>
                <th className="px-4 py-3 text-start font-medium">تاریخ</th>
                <th className="px-4 py-3 text-start font-medium">حذف</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-latin" dir="ltr">
                    {item.email}
                  </td>
                  <td className="px-4 py-3 text-ink-soft">
                    {new Date(item.created_at).toLocaleDateString('fa-IR')}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="text-[0.72rem] font-semibold text-ink-mute hover:text-red"
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function Login({ onLogin }: { onLogin: (user: User) => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await api<{ user: User }>('/admin/login', {
        method: 'POST',
        body: { username, password },
      })
      onLogin(data.user)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ورود انجام نشد.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-paper px-4">
      <Seo title="ورود مدیریت" description="ورود به پنل مدیریت وب‌سایت اسوفراد." noIndex />
      <div className="pointer-events-none absolute inset-0 grid-lines grid-lines-fade opacity-60" aria-hidden />
      <div className="relative w-full max-w-sm rounded-card border border-line bg-white p-7 shadow-card">
        <img
          src="/brand/asoufarad-logo.png"
          alt="لوگوی اسوفراد"
          className="mx-auto h-10 w-auto object-contain"
        />
        <h1 className="mt-5 text-center text-lg font-bold text-ink">ورود به پنل مدیریت</h1>
        <p className="mt-1 text-center text-[0.75rem] text-ink-mute">
          این بخش فقط برای مدیریت محتوای وب‌سایت است.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div>
            <label className="field-label" htmlFor="admin-username">
              نام کاربری
            </label>
            <input
              id="admin-username"
              className="field-input font-latin"
              dir="ltr"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="admin-password">
              رمز عبور
            </label>
            <input
              id="admin-password"
              type="password"
              className="field-input font-latin"
              dir="ltr"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red/20 bg-red-50 px-3 py-2 text-[0.8rem] text-red-700"
            >
              <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden />
              {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'در حال ورود…' : 'ورود'}
          </button>
        </form>

        <Link to="/" className="mt-5 block text-center text-[0.75rem] text-ink-mute hover:text-red">
          بازگشت به وب‌سایت
        </Link>
      </div>
    </div>
  )
}

export default function Admin() {
  const [user, setUser] = useState<User | null>(null)
  const [checking, setChecking] = useState(true)
  const [tab, setTab] = useState<Tab>('overview')

  useEffect(() => {
    api<{ user: User }>('/admin/me')
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setChecking(false))
  }, [])

  const logout = async () => {
    try {
      await api('/admin/logout', { method: 'POST' })
    } finally {
      setUser(null)
    }
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <Seo title="پنل مدیریت" description="پنل مدیریت وب‌سایت اسوفراد." noIndex />
        <Loader2 size={24} className="animate-spin text-red" aria-hidden />
      </div>
    )
  }

  if (!user) return <Login onLogin={setUser} />

  return (
    <div className="min-h-screen bg-paper">
      <Seo title="پنل مدیریت" description="پنل مدیریت وب‌سایت اسوفراد." noIndex />

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-3">
            <img
              src="/brand/asoufarad-logo.png"
              alt="لوگوی اسوفراد"
              className="h-8 w-auto object-contain"
            />
            <span className="hidden text-[0.8rem] font-semibold text-ink sm:block">پنل مدیریت</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-[0.72rem] text-ink-mute md:block">{user.username}</span>
            <Link
              to="/"
              className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[0.75rem] text-ink-soft hover:border-ink/30 hover:text-ink"
            >
              <ExternalLink size={13} aria-hidden />
              مشاهده سایت
            </Link>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[0.75rem] text-ink-soft hover:border-red/40 hover:text-red"
            >
              <LogOut size={13} aria-hidden />
              خروج
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-4 py-6 lg:flex-row">
        <aside className="lg:w-56 lg:shrink-0">
          <nav
            aria-label="بخش‌های مدیریت"
            className="no-scrollbar flex gap-1.5 overflow-x-auto lg:flex-col"
          >
            {TABS.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  aria-current={tab === item.key}
                  className={cn(
                    'flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-[0.8rem] font-medium transition-colors',
                    tab === item.key
                      ? 'bg-ink text-white'
                      : 'text-ink-soft hover:bg-white hover:text-ink',
                  )}
                >
                  <Icon size={15} />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          {tab === 'overview' && <Overview onNavigate={setTab} />}
          {tab === 'messages' && <Leads kind="messages" />}
          {tab === 'project' && <Leads kind="project" />}
          {tab === 'consultation' && <Leads kind="consultation" />}
          {tab === 'newsletter' && <Newsletter />}
          {tab === 'projects' && <AdminProjects />}
          {tab === 'faqs' && <AdminFaqs />}
          {tab === 'settings' && <AdminSettings />}
        </div>
      </div>
    </div>
  )
}
