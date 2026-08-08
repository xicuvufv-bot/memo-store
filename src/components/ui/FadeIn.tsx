import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type FadeInProps = {
  children: ReactNode
  delay?: number
  y?: number
  duration?: number
  className?: string
}

export default function FadeIn({
  children,
  delay = 0,
  y = 40,
  duration = 0.8,
  className = '',
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration, delay, ease: [0.21, 0.68, 0.35, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
