import { Link } from 'react-router-dom'
import { ArrowUpLeft, Compass, Home } from 'lucide-react'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo
        title="صفحه پیدا نشد"
        description="صفحه‌ای که به دنبال آن هستید پیدا نشد. از خانه یا صفحه خدمات ادامه دهید."
        noIndex
      />

      <section className="relative flex min-h-[70vh] items-center overflow-hidden py-16">
        <div className="pointer-events-none absolute inset-0 grid-lines grid-lines-fade opacity-70" aria-hidden />
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(227,6,19,0.12), transparent 65%)' }}
          aria-hidden
        />
        <div className="container-x relative text-center">
          <p className="eyebrow justify-center">خطای ۴۰۴</p>
          <p className="font-latin mt-4 text-[clamp(5rem,18vw,11rem)] font-extrabold leading-none tracking-tight text-ink">
            4<span className="text-red">0</span>4
          </p>
          <h1 className="display-2 mt-2 text-ink">این صفحه پیدا نشد.</h1>
          <p className="lede mx-auto mt-4 max-w-md">
            ممکن است نشانی تغییر کرده باشد یا صفحه‌ای با این آدرس وجود نداشته باشد. از مسیرهای زیر
            ادامه دهید.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/" className="btn btn-primary">
              <Home size={16} aria-hidden />
              بازگشت به خانه
            </Link>
            <Link to="/services" className="btn btn-outline">
              <Compass size={16} aria-hidden />
              مشاهده خدمات
            </Link>
            <Link to="/contact" className="btn btn-outline">
              تماس با ما
              <ArrowUpLeft size={16} aria-hidden />
            </Link>
          </div>
          <div className="mx-auto mt-12 h-px w-24 redline" aria-hidden />
          <p className="mt-6 text-[0.75rem] text-ink-mute">ASOUFARAD — استودیو هوش مصنوعی و فناوری</p>
        </div>
      </section>
    </>
  )
}
