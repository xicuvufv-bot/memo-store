import { useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'

type Shape = {
  depth: number
  size: number
  className: string
  type: 'sphere' | 'sphere-amber' | 'sphere-pink' | 'ring' | 'diamond'
}

const SHAPES: Shape[] = [
  { type: 'sphere', size: 90, depth: 40, className: 'top-[14%] right-[8%]' },
  { type: 'ring', size: 130, depth: 70, className: 'top-[22%] left-[6%]' },
  { type: 'sphere-pink', size: 56, depth: 100, className: 'top-[38%] left-[18%]' },
  { type: 'diamond', size: 40, depth: 60, className: 'bottom-[24%] right-[16%]' },
  { type: 'sphere-amber', size: 64, depth: 85, className: 'bottom-[12%] left-[10%]' },
  { type: 'ring', size: 90, depth: 50, className: 'bottom-[30%] right-[30%]' },
  { type: 'sphere', size: 44, depth: 120, className: 'top-[8%] left-[30%]' },
  { type: 'diamond', size: 28, depth: 95, className: 'top-[58%] right-[6%]' },
]

function Shape3D({
  shape,
  px,
  py,
}: {
  shape: Shape
  px: ReturnType<typeof useSpring>
  py: ReturnType<typeof useSpring>
}) {
  const x = useTransform(px, (v) => v * shape.depth)
  const y = useTransform(py, (v) => v * shape.depth)
  const z = useTransform(px, (v) => v * shape.depth * 0.4)

  const style =
    shape.type === 'sphere'
      ? 'sphere'
      : shape.type === 'sphere-amber'
        ? 'sphere-amber'
        : shape.type === 'sphere-pink'
          ? 'sphere-pink'
          : shape.type === 'ring'
            ? 'ring-3d animate-ring'
            : 'diamond-3d'

  return (
    <motion.div
      aria-hidden
      style={{ x, y, z, width: shape.size, height: shape.size, willChange: 'transform' }}
      className={`absolute ${shape.className} gpu`}
    >
      <div className="animate-sphere h-full w-full">
        <div
          className={`${style} h-full w-full`}
          style={
            shape.type === 'ring'
              ? { width: shape.size, height: shape.size / 2.6 }
              : undefined
          }
        />
      </div>
    </motion.div>
  )
}

export default function Scene3D({ className = '' }: { className?: string }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const px = useSpring(mx, { stiffness: 50, damping: 20, mass: 0.6 })
  const py = useSpring(my, { stiffness: 50, damping: 20, mass: 0.6 })

  useEffect(() => {
    const onMouse = (e: globalThis.MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('mousemove', onMouse, { passive: true })
    return () => window.removeEventListener('mousemove', onMouse)
  }, [mx, my])

  return (
    <div
      aria-hidden
      className={`perspective-1600 pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="preserve-3d absolute inset-0">
        {SHAPES.map((shape, i) => (
          <Shape3D key={i} shape={shape} px={px} py={py} />
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(12,12,12,0.65)_100%)]" />
    </div>
  )
}
