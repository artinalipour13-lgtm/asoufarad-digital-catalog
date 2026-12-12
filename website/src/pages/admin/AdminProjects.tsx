import { useState } from 'react'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import { api } from '../../lib/api'
import { PROJECT_CATEGORIES } from '../../data/site'
import type { Project } from '../../lib/types'
import { AdminHeader, EmptyNote, ErrorNote, LoadingRow, useList } from './shared'

type AdminProject = Project & { id: number }

const EMPTY_FORM = {
  title: '',
  slug: '',
  category: 'web',
  summary: '',
  description: '',
  challenge: '',
  solution: '',
  technologies: '',
  cover_image: '',
  live_url: '',
  featured: false,
  published: true,
}

type FormState = typeof EMPTY_FORM

function toForm(project: AdminProject): FormState {
  return {
    title: project.title,
    slug: project.slug,
    category: project.category,
    summary: project.summary,
    description: project.description || '',
    challenge: project.challenge || '',
    solution: project.solution || '',
    technologies: (project.technologies || []).join(', '),
    cover_image: project.cover_image || '',
    live_url: project.live_url || '',
    featured: Boolean(project.featured),
    published: project.published !== false,
  }
}

export default function AdminProjects() {
  const { items, loading, error, reload } = useList<AdminProject>('/admin/projects')
  const [editor, setEditor] = useState<{ mode: 'new' | 'edit'; id?: number } | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const openNew = () => {
    setForm(EMPTY_FORM)
    setFormError('')
    setEditor({ mode: 'new' })
  }

  const openEdit = (project: AdminProject) => {
    setForm(toForm(project))
    setFormError('')
    setEditor({ mode: 'edit', id: project.id })
  }

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    setFormError('')
    const body = {
      ...form,
      technologies: form.technologies
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean),
    }
    try {
      if (editor?.mode === 'edit' && editor.id) {
        await api(`/admin/projects/${editor.id}`, { method: 'PUT', body })
      } else {
        await api('/admin/projects', { method: 'POST', body })
      }
      setEditor(null)
      reload()
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'ذخیره انجام نشد.')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id: number) => {
    if (!window.confirm('این پروژه حذف شود؟')) return
    try {
      await api(`/admin/projects/${id}`, { method: 'DELETE' })
      reload()
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'حذف انجام نشد.')
    }
  }

  const toggle = async (project: AdminProject, key: 'published' | 'featured') => {
    try {
      const body = {
        title: project.title,
        slug: project.slug,
        category: project.category,
        summary: project.summary,
        description: project.description || '',
        challenge: project.challenge || '',
        solution: project.solution || '',
        technologies: project.technologies || [],
        cover_image: project.cover_image || '',
        gallery: project.gallery || [],
        live_url: project.live_url || '',
        featured: key === 'featured' ? !project.featured : Boolean(project.featured),
        published: key === 'published' ? !project.published : project.published !== false,
      }
      await api(`/admin/projects/${project.id}`, { method: 'PUT', body })
      reload()
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'به‌روزرسانی انجام نشد.')
    }
  }

  return (
    <div>
      <AdminHeader
        title="مدیریت پروژه‌ها"
        description="پروژه‌های منتشرشده در سایت از این بخش مدیریت می‌شوند."
        action={
          <button type="button" onClick={openNew} className="btn btn-primary !px-4 !py-2 !text-[0.8rem]">
            <Plus size={15} aria-hidden />
            پروژه جدید
          </button>
        }
      />

      {loading && <LoadingRow />}
      {error && <ErrorNote message={error} onRetry={reload} />}
      {!loading && !error && items.length === 0 && <EmptyNote text="هنوز پروژه‌ای ثبت نشده است." />}

      {items.length > 0 && (
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          <table className="w-full min-w-[680px] text-start text-[0.8rem]">
            <thead className="bg-paper text-ink-mute">
              <tr>
                <th className="px-4 py-3 text-start font-medium">عنوان</th>
                <th className="px-4 py-3 text-start font-medium">دسته</th>
                <th className="px-4 py-3 text-start font-medium">انتشار</th>
                <th className="px-4 py-3 text-start font-medium">منتخب</th>
                <th className="px-4 py-3 text-start font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((project) => (
                <tr key={project.id}>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink">{project.title}</p>
                    <p className="mt-0.5 font-latin text-[0.68rem] text-ink-mute" dir="ltr">
                      /{project.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-ink-soft">
                    {PROJECT_CATEGORIES.find((item) => item.key === project.category)?.label ||
                      project.category}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggle(project, 'published')}
                      className={`rounded-full border px-2 py-0.5 text-[0.68rem] ${
                        project.published
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-line bg-paper text-ink-mute'
                      }`}
                    >
                      {project.published ? 'منتشرشده' : 'پیش‌نویس'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggle(project, 'featured')}
                      className={`rounded-full border px-2 py-0.5 text-[0.68rem] ${
                        project.featured
                          ? 'border-red/25 bg-red-50 text-red'
                          : 'border-line bg-paper text-ink-mute'
                      }`}
                    >
                      {project.featured ? 'منتخب' : 'عادی'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(project)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-soft hover:border-ink/30 hover:text-ink"
                        aria-label="ویرایش"
                      >
                        <Pencil size={13} aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(project.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-mute hover:border-red/40 hover:text-red"
                        aria-label="حذف"
                      >
                        <Trash2 size={13} aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editor && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-ink/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={save}
            className="my-6 w-full max-w-3xl rounded-card border border-line bg-white p-5 shadow-lift md:p-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">
                {editor.mode === 'new' ? 'پروژه جدید' : 'ویرایش پروژه'}
              </h2>
              <button
                type="button"
                onClick={() => setEditor(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-mute hover:text-ink"
                aria-label="بستن"
              >
                <X size={16} aria-hidden />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="p-title">
                  عنوان پروژه <span className="text-red">*</span>
                </label>
                <input
                  id="p-title"
                  className="field-input"
                  value={form.title}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="p-slug">
                  نشانی (slug) <span className="text-red">*</span>
                </label>
                <input
                  id="p-slug"
                  className="field-input font-latin"
                  dir="ltr"
                  value={form.slug}
                  onChange={(event) => setForm({ ...form, slug: event.target.value })}
                  placeholder="my-project"
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="p-category">
                  دسته
                </label>
                <select
                  id="p-category"
                  className="field-input"
                  value={form.category}
                  onChange={(event) => setForm({ ...form, category: event.target.value })}
                >
                  {PROJECT_CATEGORIES.filter((item) => item.key !== 'all').map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="p-cover">
                  تصویر کاور (نشانی)
                </label>
                <input
                  id="p-cover"
                  className="field-input font-latin"
                  dir="ltr"
                  value={form.cover_image}
                  onChange={(event) => setForm({ ...form, cover_image: event.target.value })}
                  placeholder="/media/project.jpg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="p-summary">
                  خلاصه <span className="text-red">*</span>
                </label>
                <textarea
                  id="p-summary"
                  className="field-input min-h-[70px]"
                  value={form.summary}
                  onChange={(event) => setForm({ ...form, summary: event.target.value })}
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="p-description">
                  معرفی پروژه
                </label>
                <textarea
                  id="p-description"
                  className="field-input min-h-[90px]"
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="p-challenge">
                  چالش
                </label>
                <textarea
                  id="p-challenge"
                  className="field-input min-h-[80px]"
                  value={form.challenge}
                  onChange={(event) => setForm({ ...form, challenge: event.target.value })}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="p-solution">
                  راهکار
                </label>
                <textarea
                  id="p-solution"
                  className="field-input min-h-[80px]"
                  value={form.solution}
                  onChange={(event) => setForm({ ...form, solution: event.target.value })}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="p-tech">
                  فناوری‌ها (با کاما جدا کنید)
                </label>
                <input
                  id="p-tech"
                  className="field-input"
                  value={form.technologies}
                  onChange={(event) => setForm({ ...form, technologies: event.target.value })}
                  placeholder="React, Node.js"
                />
              </div>
              <div>
                <label className="field-label" htmlFor="p-live">
                  نشانی پروژه (اختیاری)
                </label>
                <input
                  id="p-live"
                  className="field-input font-latin"
                  dir="ltr"
                  value={form.live_url}
                  onChange={(event) => setForm({ ...form, live_url: event.target.value })}
                  placeholder="https://…"
                />
              </div>
              <div className="flex items-center gap-5 sm:col-span-2">
                <label className="flex items-center gap-2 text-[0.82rem] text-ink">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(event) => setForm({ ...form, published: event.target.checked })}
                    className="h-4 w-4 accent-[#E30613]"
                  />
                  منتشر شود
                </label>
                <label className="flex items-center gap-2 text-[0.82rem] text-ink">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) => setForm({ ...form, featured: event.target.checked })}
                    className="h-4 w-4 accent-[#E30613]"
                  />
                  نمایش در پروژه‌های منتخب
                </label>
              </div>
            </div>

            {formError && (
              <p className="mt-4 rounded-lg border border-red/20 bg-red-50 px-3 py-2 text-[0.8rem] text-red-700">
                {formError}
              </p>
            )}

            <div className="mt-6 flex items-center justify-end gap-2 border-t border-line pt-4">
              <button type="button" onClick={() => setEditor(null)} className="btn btn-outline">
                انصراف
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'در حال ذخیره…' : 'ذخیره پروژه'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
