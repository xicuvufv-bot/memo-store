import { Fragment, useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

type AnimatedTextProps = {
  text: string
  className?: string
  delay?: number
  mode?: 'char' | 'word'
}

function FadeUnit({
  unit,
  progress,
  range,
}: {
  unit: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block will-change-[opacity]">
      {unit}
    </motion.span>
  )
}

export default function AnimatedText({
  text,
  className = '',
  delay = 0,
  mode = 'char',
}: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'end 0.45'],
  })

  const units = mode === 'word' ? text.split(' ') : text.split('')
  const base = delay / 100

  return (
    <p ref={ref} className={className}>
      {units.map((unit, i) => {
        const start = base + (i / units.length) * 0.95
        const end = Math.min(start + 0.05, 1)
        const key = `${i}-${unit}`
        return mode === 'char' && unit === ' ' ? (
          <span key={key} className="inline-block">&nbsp;</span>
        ) : (
          <Fragment key={key}>
            <FadeUnit unit={unit} progress={scrollYProgress} range={[start, end]} />
            {mode === 'word' && ' '}
          </Fragment>
        )
      })}
    </p>
  )
}
