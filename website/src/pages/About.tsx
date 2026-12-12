import { Link } from 'react-router-dom'
import {
  ArrowUpLeft,
  Brain,
  Gem,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import Seo from '../components/Seo'
import { CtaBanner, ProcessSteps } from '../components/sections'
import { PageHero, Reveal, SectionHeading } from '../components/ui'
import { useSite } from '../lib/site-context'

const VALUES = [
  {
    icon: Target,
    title: 'دقت و کیفیت',
    text: 'هر جزئیات، بخشی از تجربه نهایی است؛ از انتخاب فناوری تا آخرین مرحله تحویل.',
  },
  {
    icon: Scale,
    title: 'شفافیت',
    text: 'مسیر، زمان و انتظارات پروژه از ابتدا روشن است و در جریان کار به‌روز می‌شود.',
  },
  {
    icon: Lightbulb,
    title: 'یادگیری مستمر',
    text: 'فناوری ثابت نمی‌ماند؛ ما دانش خود را به‌روز نگه می‌داریم و آن را منتقل می‌کنیم.',
  },
  {
    icon: ShieldCheck,
    title: 'مسئولیت‌پذیری',
    text: 'نتیجه کار برای ما مهم‌تر از تحویل صرف است؛ همراه بهبود می‌مانیم.',
  },
]

const TECH = [
  'React',
  'TypeScript',
  'Node.js',
  'n8n',
  'REST API',
  'مدل‌های زبانی (LLM)',
  'SQL',
  'ابزارهای تحلیل داده',
]

export default function About() {
  const { settings } = useSite()

  return (
    <>
      <Seo
        title="درباره اسوفراد"
        description="اسوفراد؛ تیمی متمرکز بر توسعه، آموزش و پیاده‌سازی هوش مصنوعی که فناوری را به راهکارهای واقعی برای کسب‌وکارها تبدیل می‌کند."
      />

      <PageHero
        eyebrow="درباره اسوفراد"
        title={settings.about_title}
        subtitle={settings.about_text}
        breadcrumbs={[{ label: 'درباره اسوفراد' }]}
        actions={
          <>
            <Link to="/start-project" className="btn btn-primary">
              شروع همکاری
              <ArrowUpLeft size={16} aria-hidden />
            </Link>
            <Link to="/services" className="btn btn-outline">
              مشاهده خدمات
            </Link>
          </>
        }
        aside={
          <div className="rounded-card border border-line bg-white px-6 py-5 text-center shadow-card">
            <p className="font-latin text-2xl font-extrabold tracking-tight text-ink">ASOUFARAD</p>
            <p className="mt-1 text-[0.78rem] text-ink-mute">استودیو هوش مصنوعی و فناوری</p>
            <div className="mx-auto mt-4 h-px w-16 redline" />
            <p className="mt-4 text-[0.8rem] leading-7 text-ink-soft">
              توسعه · آموزش · پیاده‌سازی
            </p>
          </div>
        }
      />

      {/* Story */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">داستان ما</p>
            <h2 className="display-2 mt-4 text-ink">
              در نقطه تلاقی مسئله کسب‌وکار و فناوری.
            </h2>
            <div className="mt-6 space-y-4 text-[0.97rem] leading-8 text-ink-soft">
              <p>
                اسوفراد با تمرکز بر هوش مصنوعی، اتوماسیون و توسعه وب شکل گرفته است؛ با این هدف که
                فناوری‌های نوین برای کسب‌وکارها قابل استفاده و قابل اعتماد باشند. ما در نقطه تلاقی
                سه مهارت کار می‌کنیم: شناخت مسئله کسب‌وکار، طراحی راهکار فنی و انتقال دانش به
                تیم‌ها.
              </p>
              <p>
                این ترکیب باعث می‌شود پروژه‌ها فقط تحویل داده نشوند؛ بلکه در عمل استفاده شوند و
                مسیر بهبودشان ادامه پیدا کند. از یک دستیار هوشمند برای پاسخ‌گویی به مشتریان تا
                گردش‌کاری که کارهای تکراری را حذف می‌کند، هر راهکار با یک هدف مشخص طراحی می‌شود.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {['هوش مصنوعی', 'اتوماسیون', 'توسعه وب', 'آموزش', 'مشاوره'].map((item) => (
                <span key={item} className="chip">
                  <span className="h-1 w-1 rounded-full bg-red" aria-hidden />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="relative overflow-hidden rounded-card border border-line bg-[#0E0E10]">
              <img
                src="/media/about-core.jpg"
                alt="نمای انتزاعی از هسته فناوری اسوفراد"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                <p className="text-[0.82rem] leading-6 text-white/85">
                  فناوری زمانی ارزش می‌آفریند که مسئله‌ای واقعی را حل کند.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section border-y border-line bg-paper">
        <div className="container-x grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-card border border-line bg-white p-7 md:p-9">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red">
                <Target size={20} strokeWidth={1.7} aria-hidden />
              </span>
              <h2 className="display-3 mt-5 text-ink">مأموریت ما</h2>
              <p className="mt-3 text-[0.95rem] leading-8 text-ink-soft">
                رساندن هوش مصنوعی از مرحله ایده به کار روزمره کسب‌وکارها؛ با راهکارهایی ساده،
                قابل اتکا و متناسب با نیاز واقعی. ما می‌خواهیم استفاده از فناوری، به تجربه‌ای روشن
                و قابل مدیریت تبدیل شود.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-card border border-line bg-white p-7 md:p-9">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue/10 text-blue">
                <Sparkles size={20} strokeWidth={1.7} aria-hidden />
              </span>
              <h2 className="display-3 mt-5 text-ink">چشم‌انداز ما</h2>
              <p className="mt-3 text-[0.95rem] leading-8 text-ink-soft">
                این‌که هر کسب‌وکاری، فارغ از اندازه، بتواند از ظرفیت فناوری‌های هوشمند برای رشد و
                تصمیم‌گیری بهتر استفاده کند؛ و دانش فناوری، محدود به تیم‌های فنی نماند.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="ارزش‌های ما"
            title="آنچه در هر همکاری رعایت می‌کنیم"
            subtitle="این اصول، چارچوب تصمیم‌گیری ما در پروژه‌ها هستند."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={index * 0.07}>
                  <div className="group h-full rounded-card border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-red/25 hover:shadow-card">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-paper text-ink transition-colors group-hover:bg-red-50 group-hover:text-red">
                      <Icon size={18} strokeWidth={1.7} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-[0.98rem] font-bold text-ink">{value.title}</h3>
                    <p className="mt-2 text-[0.85rem] leading-7 text-ink-soft">{value.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technology approach */}
      <section className="section border-y border-line bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">رویکرد فناوری</p>
            <h2 className="display-2 mt-4 text-ink">فناوری، تابع نیاز است؛ نه مد روز.</h2>
            <p className="lede mt-4">
              انتخاب ابزار و فناوری در هر پروژه بر اساس مسئله، داده‌های موجود و مسیر رشد کسب‌وکار
              انجام می‌شود. راهکار باید ساده، قابل نگهداری و قابل توسعه باشد.
            </p>
            <p className="mt-4 text-[0.92rem] leading-8 text-ink-soft">
              ما راهکارهایی طراحی می‌کنیم که تیم شما بتواند از آن استفاده کند؛ نه جعبه‌سیاهی که
              فقط سازنده‌اش از آن سر در می‌آورد.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {TECH.map((item) => (
                <span key={item} className="rounded-lg border border-line bg-white px-3 py-1.5 font-latin text-[0.75rem] text-ink-soft">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <Reveal>
            <div className="rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex items-center gap-3 border-b border-line pb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red text-white">
                  <Brain size={17} aria-hidden />
                </span>
                <div>
                  <p className="text-[0.9rem] font-bold text-ink">اصول طراحی راهکار</p>
                  <p className="text-[0.72rem] text-ink-mute">پیش از نوشتن اولین خط کد</p>
                </div>
              </div>
              <ul className="mt-4 space-y-3">
                {[
                  'مسئله را دقیق تعریف می‌کنیم، نه راه‌حل را.',
                  'داده و دسترسی‌ها را پیش از شروع بررسی می‌کنیم.',
                  'کوچک شروع می‌کنیم و بر اساس نتیجه توسعه می‌دهیم.',
                  'مستندسازی و آموزش، بخشی از تحویل است.',
                ].map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-[0.86rem] leading-7 text-ink-soft">
                    <span className="mt-0.5 font-latin text-[0.7rem] font-bold text-red">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="روش کار"
            title="از ایده تا اجرا در کنار شما هستیم"
            subtitle="مسیر همکاری روشن است؛ هر مرحله خروجی مشخصی دارد."
          />
          <div className="mt-12">
            <ProcessSteps />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/start-project" className="btn btn-primary">
              شروع یک پروژه
              <ArrowUpLeft size={16} aria-hidden />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              تماس با ما
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
