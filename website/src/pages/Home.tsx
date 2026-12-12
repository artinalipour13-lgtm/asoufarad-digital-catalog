import { Link } from 'react-router-dom'
import {
  ArrowUpLeft,
  Brain,
  Check,
  Handshake,
  Rocket,
  Sparkles,
  Target,
} from 'lucide-react'
import Seo from '../components/Seo'
import HeroVisual from '../components/HeroVisual'
import ContactInfo from '../components/ContactInfo'
import { ContactForm } from '../components/forms'
import { ProjectCard, ServiceCard } from '../components/cards'
import {
  CtaBanner,
  MarqueeStrip,
  ProcessSteps,
  StatsSection,
  TestimonialCarousel,
  TrustBar,
  WhyGrid,
} from '../components/sections'
import { Reveal, SectionHeading } from '../components/ui'
import { ABOUT_FEATURES } from '../data/site'
import { useSite } from '../lib/site-context'
import { useProjects } from '../lib/use-projects'

const FEATURE_ICONS = {
  brain: Brain,
  target: Target,
  rocket: Rocket,
  handshake: Handshake,
} as const

export default function Home() {
  const { settings, services } = useSite()
  const { projects } = useProjects()
  const featured = (projects.filter((project) => project.featured).length
    ? projects.filter((project) => project.featured)
    : projects
  ).slice(0, 2)

  const marqueeItems = [
    ...services.map((service) => service.title),
    'AI Agents',
    'n8n Automation',
    'Web Development',
    'AI Education',
  ]

  return (
    <>
      <Seo
        title="اسوفراد | توسعه هوش مصنوعی، اتوماسیون و فناوری"
        description="اسوفراد؛ توسعه عامل‌های هوشمند، اتوماسیون فرایندها با n8n، طراحی وب‌سایت و سامانه، آموزش هوش مصنوعی و مشاوره راهکارهای هوشمند."
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute inset-0 grid-lines grid-lines-fade opacity-60" />
          <div
            className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(227,6,19,0.10), transparent 65%)' }}
          />
          <div
            className="absolute -bottom-40 right-1/4 h-[420px] w-[420px] rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(10,37,64,0.08), transparent 65%)' }}
          />
          <span className="absolute right-[12%] top-24 h-1.5 w-1.5 rounded-full bg-red/60 anim-float" />
          <span className="absolute left-[18%] top-40 h-1 w-1 rounded-full bg-blue/40 anim-float anim-float-delay-1" />
          <span className="absolute bottom-24 right-[38%] h-1 w-1 rounded-full bg-red/40 anim-float anim-float-delay-2" />
        </div>

        <div className="container-x relative grid items-center gap-8 pb-14 pt-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-4 lg:pb-24 lg:pt-10">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/85 px-3.5 py-1.5 text-[0.72rem] font-medium text-ink-soft backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-red/60" />
                <span className="relative h-2 w-2 rounded-full bg-red" />
              </span>
              ASOUFARAD · استودیو هوش مصنوعی و فناوری
            </span>

            <h1 className="display-1 mt-6 text-ink">
              آینده را با{' '}
              <span className="relative inline-block">
                هوش مصنوعی
                <span className="absolute inset-x-0 -bottom-1.5 h-[6px] rounded-full bg-red/85" aria-hidden />
              </span>{' '}
              هوشمندتر می‌سازیم.
            </h1>

            <p className="lede mt-6 max-w-xl">{settings.hero_subtitle}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/services" className="btn btn-primary">
                مشاهده خدمات
                <ArrowUpLeft size={17} aria-hidden />
              </Link>
              <Link to="/start-project" className="btn btn-outline">
                شروع یک پروژه
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8rem] text-ink-soft">
              {['اجرای پروژه‌محور', 'طراحی اختصاصی', 'همراهی پس از تحویل'].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-50 text-red">
                    <Check size={10} strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-0">
            <HeroVisual />
          </div>
        </div>
      </section>

      <MarqueeStrip items={marqueeItems} />
      <TrustBar />
      <StatsSection stats={settings.stats} />

      {/* About preview */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow">درباره اسوفراد</p>
            <h2 className="display-2 mt-4 max-w-xl text-ink">{settings.about_title}</h2>
            <p className="lede mt-5">{settings.about_text}</p>
            <p className="mt-4 text-[0.95rem] leading-8 text-ink-soft">
              ما به این باور داریم که فناوری زمانی ارزش می‌آفریند که مسئله‌ای واقعی را حل کند؛
              بنابراین هر همکاری با شناخت دقیق نیاز آغاز می‌شود و با راهکاری قابل استفاده، قابل
              نگهداری و متناسب با اهداف کسب‌وکار ادامه پیدا می‌کند.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['هوش مصنوعی', 'اتوماسیون', 'توسعه وب', 'آموزش', 'مشاوره'].map((keyword) => (
                <span key={keyword} className="chip">
                  <span className="h-1 w-1 rounded-full bg-red" aria-hidden />
                  {keyword}
                </span>
              ))}
            </div>
            <Link to="/about" className="link-arrow mt-8">
              بیشتر درباره اسوفراد
              <ArrowUpLeft size={16} aria-hidden />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {ABOUT_FEATURES.map((feature, index) => {
              const Icon = FEATURE_ICONS[feature.icon as keyof typeof FEATURE_ICONS] || Sparkles
              return (
                <Reveal key={feature.title} delay={index * 0.07}>
                  <div className="group h-full rounded-card border border-line bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-red/25 hover:shadow-card">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-ink transition-colors group-hover:bg-red-50 group-hover:text-red">
                      <Icon size={19} strokeWidth={1.7} aria-hidden />
                    </span>
                    <h3 className="mt-4 text-[0.98rem] font-bold text-ink">{feature.title}</h3>
                    <p className="mt-1.5 text-[0.85rem] leading-7 text-ink-soft">{feature.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section border-y border-line bg-paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="تخصص ما"
            title="خدمات اسوفراد"
            subtitle="راهکارهایی برای ورود هوشمندانه به دنیای فناوری؛ از ساخت دستیارهای هوشمند تا آموزش و همراهی در مسیر اجرا."
            action={
              <Link to="/services" className="btn btn-outline">
                همه خدمات
                <ArrowUpLeft size={16} aria-hidden />
              </Link>
            }
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.05}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="نمونه کارها"
            title="پروژه‌های منتخب"
            subtitle="نمونه‌ای از کارهایی که در اسوفراد طراحی و اجرا شده‌اند؛ با تمرکز بر ساختار روشن، تجربه کاربری و کیفیت اجرا."
            action={
              <Link to="/projects" className="btn btn-outline">
                همه پروژه‌ها
                <ArrowUpLeft size={16} aria-hidden />
              </Link>
            }
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section border-y border-line bg-paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="روش کار"
            title="از ایده تا اجرا در کنار شما هستیم"
            subtitle="یک مسیر روشن و مرحله‌بندی‌شده، از اولین گفت‌وگو تا تحویل و پشتیبانی."
          />
          <div className="mt-12 lg:mt-16">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="چرا اسوفراد"
            title="همکاری با تیمی که به نتیجه فکر می‌کند"
            subtitle="کیفیت اجرا، شفافیت در مسیر و توجه به نیاز واقعی کسب‌وکار، پایه هر همکاری است."
          />
          <div className="mt-10 lg:mt-14">
            <WhyGrid />
          </div>
        </div>
      </section>

      {settings.testimonials.length > 0 && (
        <section className="section border-y border-line bg-paper">
          <div className="container-x">
            <SectionHeading
              eyebrow="تجربه همکاری"
              title="مشتریان درباره ما چه می‌گویند؟"
              align="center"
            />
            <div className="mt-12">
              <TestimonialCarousel testimonials={settings.testimonials} />
            </div>
          </div>
        </section>
      )}

      <CtaBanner />

      {/* Contact preview */}
      <section id="contact" className="section border-t border-line bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="eyebrow">ارتباط با ما</p>
            <h2 className="display-2 mt-4 text-ink">بیایید درباره پروژه شما صحبت کنیم.</h2>
            <p className="lede mt-4">
              فرم را تکمیل کنید یا از راه‌های ارتباطی زیر با ما در تماس باشید؛ برای هماهنگی جلسه
              اولیه با شما تماس می‌گیریم.
            </p>
            <div className="mt-8 rounded-card border border-line bg-white p-3">
              <ContactInfo />
            </div>
          </div>
          <div className="rounded-card border border-line bg-white p-5 shadow-card md:p-8">
            <h3 className="display-3 mb-1 text-ink">فرم درخواست</h3>
            <p className="mb-6 text-[0.82rem] text-ink-mute">
              فیلدهای ستاره‌دار الزامی هستند.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
