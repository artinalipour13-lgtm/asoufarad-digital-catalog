import { Link, useParams } from 'react-router-dom'
import { ArrowUpLeft, Check, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import ServiceIcon from '../components/ServiceIcon'
import { CtaBanner, ProcessSteps } from '../components/sections'
import { PageHero, Reveal, SectionHeading } from '../components/ui'
import { useSite } from '../lib/site-context'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { services } = useSite()
  const service = services.find((item) => item.slug === slug)

  if (!service) return <NotFound />

  const others = services.filter((item) => item.slug !== service.slug).slice(0, 3)

  return (
    <>
      <Seo title={service.title} description={service.short} />

      <PageHero
        eyebrow={`خدمات · ${service.no}`}
        title={service.title}
        subtitle={service.short}
        breadcrumbs={[{ label: 'خدمات', to: '/services' }, { label: service.title }]}
        actions={
          <>
            <Link to="/start-project" className="btn btn-primary">
              شروع این پروژه
              <ArrowUpLeft size={16} aria-hidden />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              درخواست مشاوره
            </Link>
          </>
        }
        aside={
          <div className="flex h-40 w-40 flex-col items-center justify-center rounded-card border border-line bg-white shadow-card">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red">
              <ServiceIcon slug={service.slug} size={26} />
            </span>
            <span className="mt-4 font-latin text-3xl font-extrabold text-ink/15">{service.no}</span>
          </div>
        }
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <p className="eyebrow">معرفی خدمت</p>
            <h2 className="display-2 mt-4 text-ink">این خدمت چه چیزی به کسب‌وکار شما اضافه می‌کند؟</h2>
            <p className="lede mt-5">{service.description}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.features.map((feature, index) => (
                <Reveal key={feature} delay={index * 0.05} y={14}>
                  <div className="flex h-full items-start gap-3 rounded-xl border border-line bg-white p-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red">
                      <Check size={13} strokeWidth={3} aria-hidden />
                    </span>
                    <p className="text-[0.86rem] leading-7 text-ink-soft">{feature}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {service.keywords.map((keyword) => (
                <span key={keyword} className="chip font-latin">
                  <span className="h-1 w-1 rounded-full bg-red" aria-hidden />
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card border border-line bg-[#0E0E10] p-6 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red text-white">
                <Sparkles size={18} aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-bold">آماده شروع هستید؟</h3>
              <p className="mt-2 text-[0.85rem] leading-7 text-white/60">
                نیاز خود را توضیح دهید؛ برای بررسی دامنه کار و ارائه پیشنهاد با شما تماس می‌گیریم.
              </p>
              <Link to="/start-project" className="btn btn-primary mt-5 w-full">
                شروع یک پروژه
                <ArrowUpLeft size={16} aria-hidden />
              </Link>
              <Link
                to="/contact"
                className="btn mt-2 w-full border-white/15 bg-transparent text-white hover:bg-white/10"
              >
                تماس با ما
              </Link>
            </div>
            <div className="mt-3 rounded-card border border-line bg-white p-5">
              <p className="text-[0.78rem] font-semibold text-ink">در این خدمت تحویل می‌گیرید:</p>
              <ul className="mt-3 space-y-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.8rem] leading-6 text-ink-soft">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-y border-line bg-paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="کاربردها"
            title="در کجاها به کار می‌آید؟"
            subtitle="نمونه‌هایی از موقعیت‌هایی که این خدمت می‌تواند مسئله‌ای واقعی را حل کند."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.useCases.map((useCase, index) => (
              <Reveal key={useCase.title} delay={index * 0.06}>
                <div className="h-full rounded-card border border-line bg-white p-6 transition-colors hover:border-red/25">
                  <div className="flex items-center gap-3">
                    <span className="font-latin text-[0.72rem] font-bold text-red">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[0.95rem] font-bold text-ink">{useCase.title}</h3>
                  </div>
                  <p className="mt-2 text-[0.86rem] leading-7 text-ink-soft">{useCase.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="فرایند اجرا"
            title="چطور پیش می‌رویم؟"
            subtitle="هر پروژه با شناخت نیاز شروع می‌شود و با تحویل، آموزش و پشتیبانی ادامه پیدا می‌کند."
          />
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section border-y border-line bg-paper">
          <div className="container-x">
            <SectionHeading
              eyebrow="ادامه مسیر"
              title="خدمات مرتبط"
              action={
                <Link to="/services" className="btn btn-outline">
                  همه خدمات
                  <ArrowUpLeft size={16} aria-hidden />
                </Link>
              }
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {others.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.06}>
                  <Link
                    to={`/services/${item.slug}`}
                    className="group flex h-full flex-col rounded-card border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-red/25 hover:shadow-card"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-paper text-ink transition-colors group-hover:bg-red-50 group-hover:text-red">
                      <ServiceIcon slug={item.slug} size={18} />
                    </span>
                    <h3 className="mt-4 text-[0.95rem] font-bold leading-7 text-ink">{item.title}</h3>
                    <p className="mt-2 flex-1 text-[0.82rem] leading-7 text-ink-soft">{item.short}</p>
                    <span className="link-arrow mt-4 text-[0.8rem]">
                      مشاهده جزئیات
                      <ArrowUpLeft size={14} aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  )
}
