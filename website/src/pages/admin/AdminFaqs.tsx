import { useState } from 'react'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import { api } from '../../lib/api'
import type { Faq } from '../../lib/types'
import { AdminHeader, EmptyNote, ErrorNote, LoadingRow, useList } from './shared'

type AdminFaq = Faq & { id: number; published: boolean; sort_order: number }

const EMPTY = { question: '', answer: '', category: 'خدمات', sort_order: 0, published: true }

export default function AdminFaqs() {
  const { items, loading, error, reload } = useList<AdminFaq>('/admin/faqs')
  const [editor, setEditor] = useState<{ mode: 'new' | 'edit'; id?: number } | null>(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const openNew = () => {
    setForm({ ...EMPTY, sort_order: items.length + 1 })
    setFormError('')
    setEditor({ mode: 'new' })
  }

  const openEdit = (faq: AdminFaq) => {
    setForm({
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      sort_order: faq.sort_order,
      published: faq.published,
    })
    setFormError('')
    setEditor({ mode: 'edit', id: faq.id })
  }

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    setFormError('')
    try {
      if (editor?.mode === 'edit' && editor.id) {
        await api(`/admin/faqs/${editor.id}`, { method: 'PUT', body: form })
      } else {
        await api('/admin/faqs', { method: 'POST', body: form })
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
    if (!window.confirm('این پرسش حذف شود؟')) return
    try {
      await api(`/admin/faqs/${id}`, { method: 'DELETE' })
      reload()
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'حذف انجام نشد.')
    }
  }

  return (
    <div>
      <AdminHeader
        title="مدیریت سوالات متداول"
        description="سوالات منتشرشده در صفحه «سوالات متداول» و سایت از این بخش مدیریت می‌شوند."
        action={
          <button type="button" onClick={openNew} className="btn btn-primary !px-4 !py-2 !text-[0.8rem]">
            <Plus size={15} aria-hidden />
            پرسش جدید
          </button>
        }
      />

      {loading && <LoadingRow />}
      {error && <ErrorNote message={error} onRetry={reload} />}
      {!loading && !error && items.length === 0 && <EmptyNote text="هنوز پرسشی ثبت نشده است." />}

      <div className="space-y-2">
        {items.map((faq) => (
          <article
            key={faq.id}
            className="flex flex-wrap items-start justify-between gap-3 rounded-card border border-line bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[0.88rem] font-semibold text-ink">{faq.question}</h2>
                <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[0.65rem] text-ink-mute">
                  {faq.category}
                </span>
                {!faq.published && (
                  <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[0.65rem] text-ink-mute">
                    منتشرنشده
                  </span>
                )}
              </div>
              <p className="mt-1 line-clamp-2 text-[0.78rem] leading-6 text-ink-soft">{faq.answer}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => openEdit(faq)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-soft hover:border-ink/30 hover:text-ink"
                aria-label="ویرایش"
              >
                <Pencil size={13} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => remove(faq.id)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-mute hover:border-red/40 hover:text-red"
                aria-label="حذف"
              >
                <Trash2 size={13} aria-hidden />
              </button>
            </div>
          </article>
        ))}
      </div>

      {editor && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-ink/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={save}
            className="my-6 w-full max-w-2xl rounded-card border border-line bg-white p-5 shadow-lift md:p-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">
                {editor.mode === 'new' ? 'پرسش جدید' : 'ویرایش پرسش'}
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

            <div className="grid gap-4">
              <div>
                <label className="field-label" htmlFor="f-question">
                  پرسش <span className="text-red">*</span>
                </label>
                <input
                  id="f-question"
                  className="field-input"
                  value={form.question}
                  onChange={(event) => setForm({ ...form, question: event.target.value })}
                  required
                />
              </div>
              <div>
                <label className="field-label" htmlFor="f-answer">
                  پاسخ <span className="text-red">*</span>
                </label>
                <textarea
                  id="f-answer"
                  className="field-input min-h-[130px]"
                  value={form.answer}
                  onChange={(event) => setForm({ ...form, answer: event.target.value })}
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="f-category">
                    دسته
                  </label>
                  <input
                    id="f-category"
                    className="field-input"
                    value={form.category}
                    onChange={(event) => setForm({ ...form, category: event.target.value })}
                    list="faq-categories"
                  />
                  <datalist id="faq-categories">
                    {Array.from(new Set(items.map((item) => item.category))).map((category) => (
                      <option key={category} value={category} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="field-label" htmlFor="f-order">
                    ترتیب نمایش
                  </label>
                  <input
                    id="f-order"
                    type="number"
                    min={0}
                    className="field-input font-latin"
                    dir="ltr"
                    value={form.sort_order}
                    onChange={(event) =>
                      setForm({ ...form, sort_order: Number(event.target.value) || 0 })
                    }
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-[0.82rem] text-ink">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(event) => setForm({ ...form, published: event.target.checked })}
                  className="h-4 w-4 accent-[#E30613]"
                />
                در سایت منتشر شود
              </label>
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
                {saving ? 'در حال ذخیره…' : 'ذخیره پرسش'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
