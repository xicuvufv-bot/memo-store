import { useRef, type ReactNode, type MouseEvent } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'

type Tilt3DCardProps = {
  children: ReactNode
  className?: string
  maxTilt?: number
  glow?: boolean
}

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 9,
  glow = true,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(my, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 160,
    damping: 20,
    mass: 0.4,
  })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 160,
    damping: 20,
    mass: 0.4,
  })

  const glowX = useTransform(mx, (v) => `${(v * 100).toFixed(0)}%`)
  const glowY = useTransform(my, (v) => `${(v * 100).toFixed(0)}%`)
  const glare = useMotionTemplate`radial-gradient(320px circle at ${glowX} ${glowY}, rgba(255,255,255,0.28), transparent 65%)`

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }

  function handleMouseLeave() {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 1000,
        willChange: 'transform',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {glow && (
        <motion.div
          aria-hidden
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
    </motion.div>
  )
}
