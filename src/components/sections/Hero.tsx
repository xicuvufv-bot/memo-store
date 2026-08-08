import { motion, useScroll, useTransform } from 'framer-motion'
import { Flame, Medal, MessageCircle } from 'lucide-react'
import Magnet from '../ui/Magnet'
import Scene3D from '../ui/Scene3D'
import PrimaryCTA3DButton from '../ui/PrimaryCTA3DButton'
import { BRAND, IMAGES } from '../../data/content'

const EASE = [0.21, 0.68, 0.35, 1] as const

export default function Hero() {
  const { scrollYProgress } = useScroll()
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col overflow-hidden bg-ink"
    >
      <motion.div
        style={{ y: bgY }}
        aria-hidden
        className="gpu pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.25),transparent)] blur-2xl" />
        <div className="absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(14,165,233,0.16),transparent)] blur-2xl" />
        <div className="absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(217,70,239,0.16),transparent)] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,#0c0c0c_100%)]" />
      </motion.div>

      <Scene3D className="z-[1]" />

      <div className="perspective-1600 relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 pt-32 pb-16 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="glass-dark mb-6 flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white/70"
        >
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-gradient-to-l from-sky-400 to-fuchsia-400" />
          {BRAND.tagline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="hero-heading gpu text-center font-display text-[clamp(4rem,14vw,11rem)] leading-none font-black tracking-wide select-none drop-shadow-[0_18px_45px_rgba(99,102,241,0.35)]"
          style={{ textShadow: '0 2px 0 rgba(255,255,255,0.06)' }}
        >
          {BRAND.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          className="mt-5 text-lg font-bold leading-relaxed text-white/80 md:text-2xl"
        >
          {BRAND.bioAr}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: EASE }}
          className="perspective-1000 relative mt-12"
        >
          <Magnet strength={0.3}>
            <motion.div
              style={{ rotateX: -6, rotateY: 10, transformStyle: 'preserve-3d' }}
              className="preserve-3d relative"
            >
              <div
                aria-hidden
                className="absolute -inset-6 rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#6366f1,#d946ef,#fbbf24,#38bdf8)] opacity-70 blur-2xl"
              />
              <div
                aria-hidden
                className="ring-3d animate-ring absolute -inset-10 rounded-full"
              />
              <div className="relative overflow-hidden rounded-full border-2 border-white/20 shadow-[0_30px_80px_-20px_rgba(99,102,241,0.6)]">
                <img
                  src={IMAGES.avatarStore}
                  alt="صورة ميمو ستور"
                  className="h-44 w-44 object-cover md:h-56 md:w-56"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.35)_0%,transparent_32%,transparent_68%,rgba(255,255,255,0.12)_100%)]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_28%_20%,rgba(255,255,255,0.3),transparent_48%)]"
                />
              </div>
              <div
                aria-hidden
                className="animate-floaty absolute -top-4 -left-4 z-10 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-amber-300 backdrop-blur-md"
                style={{ transform: 'translateZ(60px)' }}
              >
                {BRAND.emblem} البطل
              </div>
              <div
                aria-hidden
                className="animate-floaty absolute -bottom-4 -right-6 z-10 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-sky-300 backdrop-blur-md"
                style={{ transform: 'translateZ(40px)', animationDelay: '1.2s' }}
              >
                {BRAND.emblem} سيرفر مينا
              </div>
            </motion.div>
          </Magnet>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1, ease: EASE }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 border-t border-white/8 px-6 py-7 text-center md:flex-row md:text-right md:px-10"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {BRAND.stats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-2">
              <span className="font-display text-lg font-bold text-white md:text-xl">
                {s.value}
              </span>
              <span className="text-[10px] font-medium tracking-wider text-white/40">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="font-latin hidden text-xs font-semibold tracking-[0.15em] text-white/40 uppercase sm:block">
            {BRAND.taglineEn}
          </span>
          <PrimaryCTA3DButton href={BRAND.whatsapp.main}>
            تواصل معي
          </PrimaryCTA3DButton>
        </div>
      </motion.div>

      <div className="relative z-10 flex items-center justify-center gap-2 pb-6 text-white/30">
        <span className="h-1 w-1 rounded-full bg-white/30" />
        <MessageCircle className="h-3 w-3" />
        <span className="text-[10px] tracking-widest">كل التعاملات على واتساب</span>
        <span className="h-1 w-1 rounded-full bg-white/30" />
      </div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex items-center justify-between px-8 opacity-10"
      >
        <Flame className="h-24 w-24 text-amber-400" />
        <Medal className="h-20 w-20 text-sky-400" />
        <Flame className="h-24 w-24 text-fuchsia-400" />
      </motion.div>
    </section>
  )
}
