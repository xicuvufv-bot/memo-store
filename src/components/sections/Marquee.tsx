import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { IMAGES } from '../../data/content'

const ROW_1 = [...IMAGES.marquee.slice(0, 8)]
const ROW_2 = [...IMAGES.marquee.slice(8, 15)]

function Track({
  images,
  x,
  flip = false,
}: {
  images: readonly string[]
  x: MotionValue<number>
  flip?: boolean
}) {
  const doubled = [...images, ...images, ...images]
  return (
    <motion.div
      style={{ x }}
      className="gpu flex w-max gap-6 will-change-transform"
    >
      {doubled.map((src, i) => (
        <motion.div
          key={`${src}-${i}`}
          whileHover={{ rotateY: 0, rotateX: 0, scale: 1.06, z: 40 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          style={{
            rotateY: flip ? 5 : -5,
            rotateX: -5,
            transformStyle: 'preserve-3d',
          }}
          className={`group relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-[0_22px_50px_-12px_rgba(0,0,0,0.65)] md:h-52 md:w-52`}
        >
          <img
            src={src}
            alt={`أعمال رقم ${i + 1}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.18),transparent_35%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </motion.div>
      ))}
    </motion.div>
  )
}

export default function Marquee() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const x1 = useTransform(scrollYProgress, [0, 1], [-1200, 400])
  const x2 = useTransform(scrollYProgress, [0, 1], [400, -1200])

  return (
    <section
      ref={sectionRef}
      aria-label="أعمال مختارة"
      className="relative -mt-8 space-y-8 overflow-hidden bg-ink py-14"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent md:w-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent md:w-40"
      />

      <div className="perspective-1600">
        <Track images={ROW_1} x={x1} />
      </div>
      <div className="perspective-1600">
        <Track images={ROW_2} x={x2} flip />
      </div>
    </section>
  )
}
