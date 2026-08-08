import { Crown, Clapperboard, Rocket, Trophy, Zap, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import FadeIn from '../ui/FadeIn'
import Tilt3DCard from '../ui/Tilt3DCard'
import { SERVICES, BRAND } from '../../data/content'

const ICONS: Record<string, typeof Zap> = {
  zap: Zap,
  trophy: Trophy,
  rocket: Rocket,
  clapperboard: Clapperboard,
  crown: Crown,
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-20 rounded-t-[60px] bg-white px-6 pt-24 pb-28 text-ink md:px-10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <FadeIn className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] font-bold tracking-widest text-indigo-600 uppercase">
              <span className="h-px w-10 bg-indigo-600" />
              إيه اللي بعمله
            </p>
            <h2 className="font-display text-5xl font-black tracking-wide text-ink md:text-7xl">
              الخدمات
            </h2>
          </div>
          <p className="font-latin text-sm font-semibold tracking-[0.25em] text-neutral-400 uppercase">
            Top-Ups • Accounts • Shipping • Content
          </p>
        </FadeIn>

        <div className="perspective-1000 mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon]
            return (
              <FadeIn key={service.id} delay={i * 0.07} y={30} className="group">
                <Tilt3DCard maxTilt={8} className="h-full rounded-3xl">
                  <div className="relative h-full overflow-hidden rounded-3xl border border-white/80 bg-white/70 p-8 shadow-[0_20px_50px_rgba(99,102,241,0.12)] backdrop-blur-xl transition-all duration-300 group-hover:shadow-[0_35px_80px_rgba(99,102,241,0.25)]">
                    <div
                      aria-hidden
                      className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-bl from-sky-200/70 to-transparent blur-2xl"
                    />
                    <span className="font-display bg-gradient-to-bl from-sky-500 to-fuchsia-500 bg-clip-text text-5xl font-black text-transparent opacity-30 md:text-6xl">
                      {service.id}
                    </span>

                    <div
                      className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-bl from-sky-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-300/50"
                      style={{ transform: 'translateZ(40px)' }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </div>

                    <h3
                      className="font-display mt-5 text-2xl font-bold tracking-wide text-ink"
                      style={{ transform: 'translateZ(30px)' }}
                    >
                      {service.title}
                    </h3>
                    <p className="font-latin mt-1 text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">
                      {service.titleEn}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-500">
                      {service.description}
                    </p>
                  </div>
                </Tilt3DCard>
              </FadeIn>
            )
          })}

          <FadeIn delay={0.35} y={30} className="group">
            <Tilt3DCard maxTilt={8} className="h-full rounded-3xl">
              <div className="relative flex h-full flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-bl from-sky-500 via-indigo-500 to-fuchsia-500 p-8 text-center text-white shadow-[0_20px_50px_rgba(99,102,241,0.35)]">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.25),transparent_50%)]"
                />
                <span
                  className="font-display text-3xl font-black tracking-wide"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  عايز تبدأ دلوقتي؟
                </span>
                <p
                  className="max-w-xs text-sm leading-relaxed text-white/85"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  كلمنا على واتساب وهيصلك كل حاجة في دقائق — 24/7.
                </p>
                <div style={{ transform: 'translateZ(50px)' }}>
                  <motion.a
                    href={BRAND.whatsapp.main}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    className="gpu inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_45px_-12px_rgba(0,0,0,0.6)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    ابدأ على واتساب
                  </motion.a>
                </div>
              </div>
            </Tilt3DCard>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
