import { useRef, type ReactNode, type MouseEvent } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'

type MagnetProps = {
  children: ReactNode
  strength?: number
  className?: string
}

export default function Magnet({
  children,
  strength = 0.35,
  className = '',
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const sx = useSpring(x, { stiffness: 160, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 160, damping: 18, mass: 0.4 })

  const glowX = useTransform(sx, (v) => (v / 24).toFixed(1))
  const glowY = useTransform(sy, (v) => (v / 24).toFixed(1))
  const glow = useMotionTemplate`radial-gradient(320px circle at ${glowX}px ${glowY}px, rgba(217,70,239,0.18), transparent 65%)`

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * strength)
    y.set((e.clientY - cy) * strength)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: sx, y: sy }}
      className={`relative inline-block will-change-transform ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 rounded-full"
      />
      {children}
    </motion.div>
  )
}
