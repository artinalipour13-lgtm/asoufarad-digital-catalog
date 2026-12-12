import { useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Bot, CheckCircle2, Workflow, Zap } from 'lucide-react'

/**
 * Custom 3D-ish hero composition: an ASOUFARAD AI console on a laptop,
 * surrounded by floating agent / automation panels. Built with CSS + SVG so
 * it stays crisp, lightweight and animated without heavy 3D libraries.
 */
export default function HeroVisual() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ x, y })
  }

  const depth = (factor: number) => ({
    transform: `translate3d(${tilt.x * factor}px, ${tilt.y * factor}px, 0)`,
    transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
  })

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative mx-auto w-full max-w-[600px] select-none"
      aria-hidden
    >
      {/* ambient light */}
      <div
        className="pointer-events-none absolute -inset-12 -z-10 rounded-full opacity-80 blur-2xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(227,6,19,0.12), rgba(10,37,64,0.06) 55%, transparent 75%)',
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines grid-lines-fade opacity-60" />

      <div className="scene relative px-2 pb-6 pt-10 sm:px-6">
        <div className="laptop relative">
          <div className="laptop-screen">
            {/* window bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
              </div>
              <span className="font-latin text-[8px] tracking-[0.28em] text-white/35">
                ASOUFARAD · AI CONSOLE
              </span>
              <span className="flex items-center gap-1 text-[8px] text-emerald-300/90">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                live
              </span>
            </div>

            <div className="flex">
              {/* sidebar */}
              <div className="hidden w-10 shrink-0 flex-col items-center gap-3 border-e border-white/10 py-3 sm:flex">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-red/20 text-red">
                  <Bot size={11} />
                </span>
                {[0, 1, 2, 3].map((index) => (
                  <span key={index} className="dash-sidebar-item w-4" style={{ opacity: 1 - index * 0.18 }} />
                ))}
              </div>

              <div className="min-w-0 flex-1 p-2.5 sm:p-3.5">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold text-white/85">داشبورد هوشمند</p>
                    <p className="text-[8px] text-white/35">پایش عامل‌ها و گردش‌کارها</p>
                  </div>
                  <span className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[7px] text-white/45">
                    امروز
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {[
                    { label: 'عامل فعال', value: '۳', tone: 'text-white' },
                    { label: 'گردش‌کار', value: '۷', tone: 'text-white' },
                    { label: 'تکمیل‌شده', value: '۲۴', tone: 'text-red' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 sm:p-2">
                      <p className="text-[7px] text-white/40">{item.label}</p>
                      <p className={`font-latin text-sm font-bold tabular ${item.tone}`}>{item.value}</p>
                      <div className="mt-1 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                        <span className="block h-full w-2/3 rounded-full bg-red/70" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-2.5 rounded-lg border border-white/10 bg-white/[0.02] p-2">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-[8px] text-white/45">جریان پردازش</span>
                    <span className="font-latin text-[7px] text-white/30">24h</span>
                  </div>
                  <svg viewBox="0 0 320 92" className="h-16 w-full sm:h-20" role="presentation">
                    <defs>
                      <linearGradient id="asf-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E30613" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#E30613" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[18, 38, 58, 78].map((y) => (
                      <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                    ))}
                    <path
                      d="M0,76 C24,70 34,54 60,58 C88,63 98,42 126,46 C152,50 164,30 192,34 C220,38 234,22 262,26 C286,29 302,18 320,15 L320,92 L0,92 Z"
                      fill="url(#asf-area)"
                    />
                    <path
                      d="M0,76 C24,70 34,54 60,58 C88,63 98,42 126,46 C152,50 164,30 192,34 C220,38 234,22 262,26 C286,29 302,18 320,15"
                      fill="none"
                      stroke="#E30613"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0,58 C28,52 42,64 70,58 C100,52 116,66 144,60 C174,54 190,64 218,58 C248,52 264,60 292,52 C306,48 314,50 320,48"
                      fill="none"
                      stroke="rgba(96,165,250,0.55)"
                      strokeWidth="1.4"
                      strokeDasharray="3 4"
                      strokeLinecap="round"
                    />
                    <circle cx="262" cy="26" r="2.5" fill="#E30613" />
                  </svg>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-white/10 bg-white/[0.02] p-2">
                    <div className="flex items-center gap-1 text-[8px] text-white/50">
                      <Workflow size={9} className="text-red" /> گردش‌کار فعال
                    </div>
                    <div className="mt-1.5 space-y-1">
                      {[80, 62, 92].map((width, index) => (
                        <div key={index} className="flex items-center gap-1">
                          <span className="h-1 w-1 rounded-full bg-red/70" />
                          <span className="h-1 rounded-full bg-white/15" style={{ width: `${width}%` }} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.02] p-2">
                    <div className="flex items-center gap-1 text-[8px] text-white/50">
                      <CheckCircle2 size={9} className="text-emerald-400" /> وظایف
                    </div>
                    <div className="mt-1.5 flex items-end gap-1">
                      {[35, 60, 45, 80, 55, 95, 70].map((height, index) => (
                        <span
                          key={index}
                          className="spark-bar w-1.5 rounded-sm bg-red/70"
                          style={{ height: `${height * 0.28}px`, animationDelay: `${index * 70}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="laptop-base" />
        </div>

        {/* floating: agent conversation */}
        <div
          className="glass-panel absolute -top-1 right-0 w-[172px] rounded-xl p-2.5 sm:-right-6 sm:w-[190px] anim-float"
          style={depth(-14)}
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[9px] font-semibold text-ink">
              <span className="flex h-4 w-4 items-center justify-center rounded-md bg-red/10 text-red">
                <Bot size={10} />
              </span>
              دستیار هوشمند
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="mt-2 space-y-1.5">
            <p className="rounded-lg rounded-tr-sm bg-paper px-2 py-1.5 text-[8px] leading-4 text-ink-soft">
              گزارش فروش این هفته را آماده کن.
            </p>
            <p className="rounded-lg rounded-tl-sm bg-red px-2 py-1.5 text-[8px] leading-4 text-white">
              تحلیل انجام شد؛ خلاصه و پیشنهادها آماده است.
            </p>
          </div>
          <div className="mt-1.5 flex items-center gap-1 text-[7px] text-ink-mute">
            <span className="flex gap-0.5">
              <span className="h-1 w-1 animate-bounce rounded-full bg-red/60" />
              <span className="h-1 w-1 animate-bounce rounded-full bg-red/60 [animation-delay:120ms]" />
              <span className="h-1 w-1 animate-bounce rounded-full bg-red/60 [animation-delay:240ms]" />
            </span>
            در حال پردازش
          </div>
        </div>

        {/* floating: automation flow */}
        <div
          className="glass-panel absolute -bottom-2 -left-1 hidden w-[196px] rounded-xl p-2.5 sm:block sm:-left-8 anim-float anim-float-delay-1"
          style={depth(18)}
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-[9px] font-semibold text-ink">
              <Workflow size={11} className="text-blue" />
              گردش‌کار خودکار
            </span>
            <span className="rounded bg-blue/10 px-1 py-0.5 font-latin text-[6px] text-blue">n8n</span>
          </div>
          <div className="relative mt-3 flex items-center justify-between">
            <span className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-ink/20" />
            <span className="anim-dash absolute inset-x-2 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-red/60" />
            {['فرم', 'تحلیل', 'ارسال'].map((label, index) => (
              <span key={label} className="relative flex flex-col items-center gap-1">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border text-[6px] ${
                    index === 1
                      ? 'border-red bg-red text-white'
                      : 'border-line bg-white text-ink-soft'
                  }`}
                >
                  {index + 1}
                </span>
                <span className="text-[7px] text-ink-soft">{label}</span>
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1 rounded-md bg-paper px-1.5 py-1 text-[7px] text-ink-mute">
            <Zap size={8} className="text-red" />
            بدون دخالت دستی · همیشه فعال
          </div>
        </div>

        {/* floating: small blue code card */}
        <div
          className="glass-panel absolute top-1/2 -left-3 hidden w-[132px] rounded-xl p-2 md:block md:-left-10 anim-float-soft anim-float-delay-2"
          style={depth(10)}
        >
          <div className="flex items-center gap-1 text-[7px] text-ink-mute">
            <span className="h-1 w-1 rounded-full bg-blue" /> ai.request()
          </div>
          <div className="mt-1.5 space-y-1 font-latin text-[6px] leading-none" dir="ltr">
            <div className="h-1 w-4/5 rounded bg-blue/20" />
            <div className="h-1 w-3/5 rounded bg-blue/15" />
            <div className="h-1 w-4/6 rounded bg-red/30" />
            <div className="h-1 w-2/6 rounded bg-blue/15" />
          </div>
        </div>

        {/* floating: tiny metric */}
        <div
          className="glass-panel absolute -bottom-4 right-4 hidden rounded-xl px-2.5 py-2 sm:block anim-float-soft"
          style={depth(-8)}
        >
          <p className="text-[7px] text-ink-mute">زمان پاسخ</p>
          <p className="font-latin text-[11px] font-bold text-ink" dir="ltr">
            <span className="text-red">−</span> 0.8s
          </p>
        </div>
      </div>
    </div>
  )
}
