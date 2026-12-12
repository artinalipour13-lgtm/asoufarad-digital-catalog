import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpLeft, Check, Lock, Phone, Workflow } from 'lucide-react'
import Seo from '../components/Seo'
import { StartProjectForm } from '../components/forms'
import { PageHero } from '../components/ui'
import { useSite } from '../lib/site-context'
import { faNum, telHref } from '../lib/utils'

export default function StartProject() {
  const [params] = useSearchParams()
  const type = params.get('type') || undefined
  const isConsultation = type === 'consultation'
  const { settings } = useSite()

  return (
    <>
      <Seo
        title={isConsultation ? 'درخواست مشاوره' : 'شروع یک پروژه'}
        description={
          isConsultation
            ? 'درخواست مشاوره هوش مصنوعی از اسوفراد؛ نیاز خود را ثبت کنید تا برای بررسی و هماهنگی جلسه با شما تماس بگیریم.'
            : 'پروژه خود را در چند مرحله کوتاه برای اسوفراد تعریف کنید؛ دسته، توضیحات و روش ارتباط را مشخص کنید و درخواست را ارسال کنید.'
        }
      />

      <PageHero
        eyebrow={isConsultation ? 'درخواست مشاوره' : 'شروع همکاری'}
        title={isConsultation ? 'برای مشاوره، از نیاز خود بگویید.' : 'پروژه خود را برای ما تعریف کنید.'}
        subtitle={
          isConsultation
            ? 'در چند مرحله کوتاه، نیاز و وضعیت فعلی خود را توضیح دهید تا مسیر مناسب را بررسی کنیم.'
            : 'فرم زیر در چند مرحله کوتاه اطلاعات لازم را جمع‌آوری می‌کند. پیش از ارسال، همه موارد را بازبینی می‌کنید.'
        }
        breadcrumbs={[
          { label: isConsultation ? 'درخواست مشاوره' : 'شروع یک پروژه' },
        ]}
      />

      <section className="section !pt-10 md:!pt-14">
        <div className="container-x grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
          <div>
            <StartProjectForm presetType={type} />
            <p className="mt-4 flex items-center gap-2 text-[0.75rem] text-ink-mute">
              <Lock size={13} aria-hidden />
              اطلاعات این فرم فقط برای بررسی درخواست شما استفاده می‌شود.
            </p>
          </div>

          <aside className="space-y-3">
            <div className="rounded-card border border-line bg-paper p-6">
              <h2 className="text-[0.95rem] font-bold text-ink">بعد از ارسال چه می‌شود؟</h2>
              <ol className="mt-4 space-y-4">
                {[
                  'درخواست شما در سامانه ثبت می‌شود.',
                  'نیاز و دامنه کار به‌صورت اولیه بررسی می‌شود.',
                  'برای هماهنگی جلسه اولیه با شما تماس می‌گیریم.',
                ].map((item, index) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line bg-white text-[0.68rem] font-bold text-red">
                      {faNum(index + 1)}
                    </span>
                    <span className="text-[0.84rem] leading-7 text-ink-soft">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-card border border-line bg-white p-6">
              <h2 className="flex items-center gap-2 text-[0.9rem] font-bold text-ink">
                <Workflow size={16} className="text-red" aria-hidden />
                ترجیح می‌دهید مستقیم صحبت کنیم؟
              </h2>
              {settings.contact_phone && (
                <a
                  href={telHref(settings.contact_phone)}
                  className="mt-4 flex items-center gap-2 rounded-xl border border-line bg-paper px-4 py-3 text-[0.85rem] font-medium text-ink transition-colors hover:border-red/30"
                >
                  <Phone size={15} className="text-red" aria-hidden />
                  <span className="font-latin tabular" dir="ltr">
                    {faNum(settings.contact_phone)}
                  </span>
                </a>
              )}
              <Link to="/contact" className="link-arrow mt-4 text-[0.82rem]">
                صفحه تماس
                <ArrowUpLeft size={14} aria-hidden />
              </Link>
            </div>

            <div className="rounded-card border border-line bg-paper p-6">
              <h2 className="text-[0.9rem] font-bold text-ink">چه اطلاعاتی آماده کنید؟</h2>
              <ul className="mt-3 space-y-2">
                {['هدف یا مسئله اصلی', 'بازه زمانی مورد نظر', 'نمونه‌ها یا ابزارهای فعلی'].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.82rem] leading-6 text-ink-soft">
                    <Check size={13} className="mt-1 shrink-0 text-red" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
