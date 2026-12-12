import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft, Search, X } from 'lucide-react'
import Seo from '../components/Seo'
import { FaqItem } from '../components/sections'
import { CtaBanner } from '../components/sections'
import { EmptyState, PageHero } from '../components/ui'
import { useSite } from '../lib/site-context'
import { cn, faNum } from '../lib/utils'

export default function Faq() {
  const { faqs } = useSite()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('همه')

  const categories = useMemo(
    () => ['همه', ...Array.from(new Set(faqs.map((faq) => faq.category)))],
    [faqs],
  )

  const filtered = useMemo(() => {
    const term = query.trim()
    return faqs.filter((faq) => {
      const inCategory = category === 'همه' || faq.category === category
      const inQuery = !term || `${faq.question} ${faq.answer}`.includes(term)
      return inCategory && inQuery
    })
  }, [faqs, query, category])

  return (
    <>
      <Seo
        title="سوالات متداول"
        description="پاسخ پرسش‌های پرتکرار درباره خدمات، همکاری، آموزش، پشتیبانی و جنبه‌های فنی پروژه‌های اسوفراد."
      />

      <PageHero
        eyebrow="راهنما"
        title="سوالات متداول"
        subtitle="پاسخ پرسش‌های پرتکرار درباره خدمات، همکاری، آموزش و پشتیبانی. اگر پاسخ خود را پیدا نکردید، با ما در تماس باشید."
        breadcrumbs={[{ label: 'سوالات متداول' }]}
        actions={
          <Link to="/contact" className="btn btn-primary">
            پرسش خود را بپرسید
            <ArrowUpLeft size={16} aria-hidden />
          </Link>
        }
      />

      <section className="section !pt-10 md:!pt-14">
        <div className="container-x">
          <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-2 text-[0.8rem] font-medium transition-all',
                    category === item
                      ? 'border-red bg-red text-white'
                      : 'border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:max-w-sm">
              <Search
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-mute"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جست‌وجو در سوالات…"
                aria-label="جست‌وجو در سوالات متداول"
                className="field-input !ps-9"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="پاک کردن جست‌وجو"
                  className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-mute hover:text-ink"
                >
                  <X size={14} aria-hidden />
                </button>
              )}
            </div>
          </div>

          <p className="mt-5 text-[0.78rem] text-ink-mute">
            {faNum(filtered.length)} پرسش
            {category !== 'همه' ? ` در دسته «${category}»` : ''}
          </p>

          {filtered.length > 0 ? (
            <div className="mt-2">
              {filtered.map((faq, index) => (
                <FaqItem key={faq.question} faq={faq} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <EmptyState
                icon={<Search size={26} />}
                title="پاسخی با این عبارت پیدا نشد"
                text="عبارت دیگری را جست‌وجو کنید یا پرسش خود را مستقیماً برای ما بفرستید."
                action={
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('')
                        setCategory('همه')
                      }}
                      className="btn btn-outline"
                    >
                      نمایش همه سوالات
                    </button>
                    <Link to="/contact" className="btn btn-primary">
                      ارسال پرسش
                    </Link>
                  </div>
                }
              />
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        title="پاسخ سوال خود را پیدا نکردید؟"
        text="پرسش خود را برای ما بفرستید؛ در اولین فرصت پاسخ می‌دهیم."
      />
    </>
  )
}
