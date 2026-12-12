import { Link } from 'react-router-dom'
import { ArrowUpLeft, CheckCircle2, Home, ListChecks, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import { useSearchParams } from 'react-router-dom'

export default function Success() {
  const [params] = useSearchParams()
  const isProject = params.get('type') === 'project'

  return (
    <>
      <Seo title="درخواست ثبت شد" description="درخواست شما با موفقیت در سامانه اسوفراد ثبت شد." noIndex />

      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 grid-lines grid-lines-fade opacity-60" aria-hidden />
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl rounded-card border border-line bg-white p-7 text-center shadow-card md:p-12">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white">
              <CheckCircle2 size={32} aria-hidden />
            </span>
            <h1 className="display-2 mt-6 text-ink">
              {isProject ? 'درخواست پروژه شما ثبت شد.' : 'درخواست شما ثبت شد.'}
            </h1>
            <p className="lede mx-auto mt-4 max-w-lg">
              از اعتماد شما سپاسگزاریم. اطلاعات درخواست در سامانه اسوفراد ثبت شد و در اولین فرصت
              کاری برای هماهنگی با شما تماس می‌گیریم.
            </p>

            <div className="mt-8 grid gap-3 rounded-xl border border-line bg-paper p-5 text-start sm:grid-cols-3">
              {[
                { icon: ListChecks, title: 'بررسی اولیه', text: 'نیاز و دامنه کار بررسی می‌شود.' },
                { icon: Sparkles, title: 'پیشنهاد مسیر', text: 'گزینه مناسب آماده می‌شود.' },
                { icon: Home, title: 'جلسه هماهنگی', text: 'برای گفت‌وگو با شما تماس می‌گیریم.' },
              ].map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={step.title}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-red">
                      <Icon size={15} aria-hidden />
                    </span>
                    <p className="mt-2 text-[0.82rem] font-semibold text-ink">
                      {index + 1}. {step.title}
                    </p>
                    <p className="mt-0.5 text-[0.75rem] leading-6 text-ink-soft">{step.text}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/" className="btn btn-primary">
                بازگشت به خانه
                <ArrowUpLeft size={16} aria-hidden />
              </Link>
              <Link to="/services" className="btn btn-outline">
                مشاهده خدمات
              </Link>
              <Link to="/projects" className="btn btn-outline">
                پروژه‌ها
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
