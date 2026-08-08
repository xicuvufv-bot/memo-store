import { motion } from 'framer-motion'
import { Gamepad2, Trophy, Crown, Swords } from 'lucide-react'
import AnimatedText from '../ui/AnimatedText'
import FadeIn from '../ui/FadeIn'
import { ABOUT_BIO, BRAND } from '../../data/content'

const EASE = [0.21, 0.68, 0.35, 1] as const

const CORNERS = [
  { icon: Gamepad2, className: 'top-10 left-8', delay: 0, z: 70 },
  { icon: Trophy, className: 'top-10 right-8', delay: 0.2, z: 50 },
  { icon: Swords, className: 'bottom-10 left-8', delay: 0.4, z: 60 },
  { icon: Crown, className: 'bottom-10 right-8', delay: 0.6, z: 80 },
]

export default function About() {
  return (
    <section
      id="about"
      className="perspective-1600 relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-6 py-32 md:px-10"
    >
      {CORNERS.map(({ icon: Icon, className, delay, z }) => (
        <motion.div
          key={className}
          initial={{ opacity: 0, scale: 0, rotateX: -50, rotateY: 30 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: EASE }}
          className={`gpu absolute ${className} hidden md:block`}
        >
          <div className="preserve-3d animate-floaty" style={{ transform: `translateZ(${z}px)` }}>
            <div className="glass-dark rounded-2xl p-4 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]">
              <Icon className="h-8 w-8 text-sky-400" strokeWidth={1.5} />
            </div>
            <div
              aria-hidden
              className="absolute inset-0 -z-10 rounded-2xl bg-[radial-gradient(closest-side,rgba(99,102,241,0.4),transparent)] blur-xl"
            />
          </div>
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <FadeIn>
          <p className="mb-4 text-[11px] font-semibold tracking-widest text-fuchsia-400 uppercase">
            اللي ورا المتجر
          </p>
          <h2 className="font-display text-5xl font-black tracking-wide text-white md:text-8xl">
            من <span className="hero-heading">أنا</span>
          </h2>
          <p className="font-latin mt-4 text-sm font-semibold tracking-[0.35em] text-white/40 uppercase">
            {BRAND.nameEn} {BRAND.emblem}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <AnimatedText
            text={ABOUT_BIO.ar}
            mode="word"
            className="mx-auto mt-14 max-w-3xl text-xl leading-loose text-white/80 md:text-2xl md:leading-loose"
          />
          <AnimatedText
            text={ABOUT_BIO.en}
            delay={20}
            className="font-latin mx-auto mt-8 max-w-2xl text-sm leading-relaxed tracking-wider text-white/45 md:text-base"
          />
        </FadeIn>
      </div>
    </section>
  )
}
