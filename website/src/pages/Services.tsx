import { Link } from 'react-router-dom'
import { ArrowUpLeft, Check } from 'lucide-react'
import Seo from '../components/Seo'
import ServiceIcon from '../components/ServiceIcon'
import { CtaBanner } from '../components/sections'
import { PageHero, Reveal } from '../components/ui'
import { useSite } from '../lib/site-context'

export default function Services() {
  const { services } = useSite()

  return (
    <>
      <Seo
        title="خدمات اسوفراد"
        description="خدمات اسوفراد: توسعه عامل‌های هوشمند، اتوماسیون فرایندها با n8n، طراحی و توسعه وب‌سایت و سامانه، آموزش هوش مصنوعی و مشاوره راهکارهای هوشمند."
      />

      <PageHero
        eyebrow="خدمات"
        title="خدمات اسوفراد"
        subtitle="راهکارهایی برای ورود هوشمندانه به دنیای فناوری؛ از توسعه دستیارهای هوشمند و اتوماسیون فرایندها تا طراحی وب و آموزش تخصصی."
        breadcrumbs={[{ label: 'خدمات' }]}
        actions={
          <>
            <Link to="/start-project" className="btn btn-primary">
              شروع یک پروژه
              <ArrowUpLeft size={16} aria-hidden />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              درخواست مشاوره
            </Link>
          </>
        }
        aside={
          <div className="grid grid-cols-2 gap-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="flex h-16 w-28 flex-col justify-between rounded-xl border border-line bg-white p-3 transition-colors hover:border-red/40"
              >
                <ServiceIcon slug={service.slug} size={16} className="text-red" />
                <span className="text-[0.62rem] leading-4 text-ink-soft">
                  {service.title.split(' ').slice(0, 3).join(' ')}
                </span>
              </Link>
            ))}
          </div>
        }
      />

      <section className="section">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.05}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-card border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-red/30 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red transition-colors group-hover:bg-red group-hover:text-white">
                      <ServiceIcon slug={service.slug} size={22} />
                    </span>
                    <span className="font-latin text-sm font-bold tabular text-ink/20">{service.no}</span>
                  </div>
                  <h2 className="mt-5 text-lg font-bold leading-8 text-ink">{service.title}</h2>
                  <p className="mt-2 flex-1 text-[0.88rem] leading-7 text-ink-soft">{service.short}</p>
                  <span className="link-arrow mt-5">
                    مشاهده جزئیات
                    <ArrowUpLeft size={15} aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-paper">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">جزئیات خدمات</p>
            <h2 className="display-2 mt-4 text-ink">هر خدمت، یک مسیر مشخص تا نتیجه</h2>
            <p className="lede mt-4">
              دامنه کار، خروجی‌ها و مراحل اجرا در هر خدمت روشن است. برای بررسی جزئیات و نمونه
              خروجی‌ها، صفحه هر خدمت را ببینید.
            </p>
          </div>

          <div className="border-t border-line">
            {services.map((service) => (
              <Reveal key={service.slug}>
                <article className="grid gap-6 border-b border-line py-8 md:py-10 lg:grid-cols-[90px_1fr_1fr_auto] lg:items-start lg:gap-8">
                  <div className="flex items-center gap-3">
                    <span className="font-latin text-sm font-bold text-red">{service.no}</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-ink">
                      <ServiceIcon slug={service.slug} size={20} />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold leading-8 text-ink">{service.title}</h3>
                    <p className="mt-2 text-[0.88rem] leading-7 text-ink-soft">{service.description}</p>
                  </div>
                  <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {service.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-[0.82rem] leading-6 text-ink-soft">
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-50 text-red">
                          <Check size={9} strokeWidth={3} aria-hidden />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/services/${service.slug}`}
                    className="btn btn-outline w-fit !px-4 !py-2 !text-[0.8rem]"
                  >
                    مشاهده جزئیات
                    <ArrowUpLeft size={14} aria-hidden />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="مطمئن نیستید کدام خدمت مناسب شماست؟"
        text="در یک گفت‌وگوی کوتاه، نیاز شما را بررسی می‌کنیم و مسیر مناسب را پیشنهاد می‌دهیم."
      />
    </>
  )
}
