import { Link } from 'react-router-dom'
import { ArrowUpLeft, Clock, Mail, MessageSquareText } from 'lucide-react'
import Seo from '../components/Seo'
import ContactInfo from '../components/ContactInfo'
import { ContactForm } from '../components/forms'
import { PageHero } from '../components/ui'
import { useSite } from '../lib/site-context'

export default function Contact() {
  const { settings, faqs } = useSite()
  const topFaqs = faqs.slice(0, 3)

  return (
    <>
      <Seo
        title="تماس با ما"
        description="راه‌های ارتباط با اسوفراد: تلفن، واتس‌اپ، شبکه‌های اجتماعی و فرم درخواست؛ برای هماهنگی جلسه و بررسی پروژه."
      />

      <PageHero
        eyebrow="تماس با ما"
        title="بیایید درباره پروژه شما صحبت کنیم."
        subtitle="فرم را تکمیل کنید یا از راه‌های ارتباطی زیر با ما در تماس باشید. درخواست شما ثبت می‌شود و برای هماهنگی با شما تماس می‌گیریم."
        breadcrumbs={[{ label: 'تماس با ما' }]}
      />

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="space-y-4">
            <div className="rounded-card border border-line bg-white p-4 md:p-5">
              <h2 className="mb-1 px-2 text-[0.95rem] font-bold text-ink">راه‌های ارتباطی</h2>
              <ContactInfo />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-card border border-line bg-paper p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-red">
                  <Clock size={17} aria-hidden />
                </span>
                <h3 className="mt-3 text-[0.88rem] font-semibold text-ink">زمان پاسخ‌گویی</h3>
                <p className="mt-1 text-[0.8rem] leading-7 text-ink-soft">
                  درخواست‌های ثبت‌شده در اولین فرصت کاری بررسی می‌شوند.
                </p>
              </div>
              <div className="rounded-card border border-line bg-paper p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue">
                  <MessageSquareText size={17} aria-hidden />
                </span>
                <h3 className="mt-3 text-[0.88rem] font-semibold text-ink">پیش از تماس</h3>
                <p className="mt-1 text-[0.8rem] leading-7 text-ink-soft">
                  اگر نیاز شما مشخص است، فرم «شروع پروژه» اطلاعات کامل‌تری ثبت می‌کند.
                </p>
                <Link to="/start-project" className="link-arrow mt-3 text-[0.8rem]">
                  شروع پروژه
                  <ArrowUpLeft size={14} aria-hidden />
                </Link>
              </div>
            </div>

            {settings.contact_email && (
              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-3 rounded-card border border-line bg-white p-4 text-[0.85rem] text-ink transition-colors hover:border-red/30"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red">
                  <Mail size={16} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.72rem] text-ink-mute">ایمیل</span>
                  <span className="block truncate font-latin" dir="ltr">
                    {settings.contact_email}
                  </span>
                </span>
              </a>
            )}
          </div>

          <div className="rounded-card border border-line bg-white p-5 shadow-card md:p-8">
            <h2 className="display-3 text-ink">فرم درخواست</h2>
            <p className="mb-6 mt-1 text-[0.82rem] text-ink-mute">فیلدهای ستاره‌دار الزامی هستند.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-paper">
        <div className="container-x grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div>
            <p className="eyebrow">پیش از تماس</p>
            <h2 className="display-2 mt-4 text-ink">شاید پاسخ پرسش شما اینجا باشد.</h2>
            <p className="lede mt-4">
              چند پرسش پرتکرار درباره همکاری، خدمات و آموزش را جمع‌آوری کرده‌ایم.
            </p>
            <Link to="/faq" className="link-arrow mt-6">
              همه سوالات متداول
              <ArrowUpLeft size={15} aria-hidden />
            </Link>
          </div>
          <div className="divide-y divide-line rounded-card border border-line bg-white px-5">
            {topFaqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.9rem] font-semibold text-ink">
                  {faq.question}
                  <span className="text-red transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-[0.84rem] leading-7 text-ink-soft">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
