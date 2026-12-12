import { Link } from 'react-router-dom'
import { ArrowUpLeft, CalendarClock, GraduationCap, Users } from 'lucide-react'
import Seo from '../components/Seo'
import { ContactForm } from '../components/forms'
import { CtaBanner } from '../components/sections'
import { PageHero, Reveal, SectionHeading } from '../components/ui'
import { ACADEMY_TRACKS } from '../data/site'

const FORMATS = [
  {
    icon: Users,
    title: 'دوره سازمانی',
    text: 'برای تیم‌ها و سازمان‌ها؛ سرفصل بر اساس نقش‌ها و نیاز واقعی تیم تنظیم می‌شود.',
  },
  {
    icon: GraduationCap,
    title: 'مسیر فردی',
    text: 'برای افرادی که می‌خواهند از مفاهیم پایه شروع کنند و نمونه‌کار عملی بسازند.',
  },
  {
    icon: CalendarClock,
    title: 'کارگاه تخصصی',
    text: 'برای تمرکز کوتاه و عمیق روی یک موضوع؛ از اتوماسیون تا ساخت دستیار.',
  },
]

export default function Academy() {
  return (
    <>
      <Seo
        title="آموزش و کارگاه‌ها"
        description="دوره‌ها و کارگاه‌های عملی اسوفراد در حوزه هوش مصنوعی، اتوماسیون، ساخت دستیار و توسعه وب؛ مبتنی بر تمرین و پروژه."
      />

      <PageHero
        eyebrow="آموزش"
        title="یادگیری عملی هوش مصنوعی، برای کار واقعی."
        subtitle="آموزش در اسوفراد بر پایه تمرین و پروژه طراحی می‌شود؛ با هدف این‌که پس از دوره بتوانید ابزارهای هوش مصنوعی را در کار خود به‌کار بگیرید."
        breadcrumbs={[{ label: 'آموزش' }]}
        actions={
          <>
            <a href="#academy-inquiry" className="btn btn-primary">
              درخواست دوره
              <ArrowUpLeft size={16} aria-hidden />
            </a>
            <Link to="/contact" className="btn btn-outline">
              پرسش درباره دوره‌ها
            </Link>
          </>
        }
        aside={
          <div className="rounded-card border border-line bg-white px-6 py-5 shadow-card">
            <p className="text-[0.72rem] text-ink-mute">رویکرد آموزشی</p>
            <p className="mt-2 text-[0.9rem] font-semibold leading-7 text-ink">
              تمرین‌محور، پروژه‌محور و متناسب با سطح شرکت‌کنندگان.
            </p>
            <div className="mt-4 h-px w-full redline" />
            <p className="mt-4 text-[0.75rem] leading-6 text-ink-soft">
              زمان‌بندی، ظرفیت و شرایط برگزاری بر اساس هماهنگی اعلام می‌شود.
            </p>
          </div>
        }
      />

      <section className="section !pb-0 md:!pb-0">
        <div className="container-x grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <Reveal>
            <div className="overflow-hidden rounded-card border border-line bg-[#0E0E10]">
              <img
                src="/media/academy-visual.jpg"
                alt="نمای انتزاعی از یادگیری ساختاریافته هوش مصنوعی"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <div>
            <p className="eyebrow">آموزش پروژه‌محور</p>
            <h2 className="display-2 mt-4 text-ink">یادگیری با تمرین، نه فقط تماشا.</h2>
            <p className="lede mt-4">
              در هر دوره، شرکت‌کنندگان یک مسیر عملی را طی می‌کنند: شناخت ابزار، تمرین روی مسئله
              واقعی و ساخت خروجی قابل استفاده. سرفصل نهایی با توجه به سطح و هدف گروه تنظیم می‌شود.
            </p>
            <ul className="mt-5 space-y-2.5">
              {[
                'تمرین‌های کوتاه و هدفمند در هر جلسه',
                'نمونه‌کار قابل ارائه در پایان مسیر',
                'بازخورد بر تمرین‌ها و رفع اشکال',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.88rem] leading-7 text-ink-soft">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-red" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="مسیرهای یادگیری"
            title="از کجا شروع کنیم؟"
            subtitle="هر مسیر با سرفصل مشخص و تمرین عملی طراحی شده است. سرفصل نهایی با توجه به سطح و هدف شرکت‌کنندگان تنظیم می‌شود."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {ACADEMY_TRACKS.map((track, index) => (
              <Reveal key={track.title} delay={index * 0.06}>
                <div className="group h-full rounded-card border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-red/25 hover:shadow-card md:p-7">
                  <div className="flex items-center justify-between">
                    <span className="chip border-red/20 bg-red-50 text-red">{track.level}</span>
                    <span className="font-latin text-xs font-bold tabular text-ink/15">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-8 text-ink">{track.title}</h3>
                  <p className="mt-2 text-[0.88rem] leading-7 text-ink-soft">{track.summary}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {track.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2 text-[0.8rem] leading-6 text-ink-soft">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red" aria-hidden />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {FORMATS.map((format, index) => {
              const Icon = format.icon
              return (
                <Reveal key={format.title} delay={index * 0.06}>
                  <div className="h-full rounded-card border border-line bg-paper p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-red">
                      <Icon size={18} strokeWidth={1.7} aria-hidden />
                    </span>
                    <h3 className="mt-4 text-[0.95rem] font-bold text-ink">{format.title}</h3>
                    <p className="mt-2 text-[0.84rem] leading-7 text-ink-soft">{format.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-8 rounded-xl border border-line bg-white px-5 py-4 text-[0.82rem] leading-7 text-ink-soft">
            <strong className="font-semibold text-ink">توجه:</strong> زمان‌بندی، ظرفیت و شرایط
            برگزاری دوره‌ها بر اساس هماهنگی با درخواست‌کننده مشخص می‌شود؛ برای دریافت اطلاعات
            به‌روز، فرم درخواست دوره را تکمیل کنید.
          </div>
        </div>
      </section>

      <section id="academy-inquiry" className="section border-y border-line bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="eyebrow">درخواست دوره</p>
            <h2 className="display-2 mt-4 text-ink">دوره متناسب با نیاز خود را درخواست کنید.</h2>
            <p className="lede mt-4">
              سطح، هدف و تعداد شرکت‌کنندگان را بنویسید تا سرفصل و شکل برگزاری مناسب پیشنهاد شود.
            </p>
            <ul className="mt-6 space-y-3 text-[0.86rem] leading-7 text-ink-soft">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-red" aria-hidden />
                امکان برگزاری برای تیم‌ها و سازمان‌ها
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-red" aria-hidden />
                سرفصل قابل تنظیم بر اساس سطح شرکت‌کنندگان
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-red" aria-hidden />
                تمرین‌ها و نمونه‌کار در طول دوره
              </li>
            </ul>
            <Link to="/faq" className="link-arrow mt-8">
              سوالات متداول آموزش
              <ArrowUpLeft size={15} aria-hidden />
            </Link>
          </div>

          <div className="rounded-card border border-line bg-white p-5 shadow-card md:p-8">
            <ContactForm defaultType="education" />
          </div>
        </div>
      </section>

      <CtaBanner
        title="دانش فناوری را به تیم خود منتقل کنید."
        text="اگر مطمئن نیستید دوره مناسب تیم شما کدام است، در یک گفت‌وگوی کوتاه نیاز آموزشی را بررسی می‌کنیم."
      />
    </>
  )
}
