import { motion } from 'framer-motion'
import { ArrowUpLeft } from 'lucide-react'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  href: string
  className?: string
}

export default function SecondaryCTAButton({
  children,
  href,
  className = '',
}: Props) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`gpu inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold text-white uppercase transition-all duration-300 hover:border-white/50 hover:bg-white/5 ${className}`}
    >
      <span>{children}</span>
      <ArrowUpLeft className="h-3.5 w-3.5" strokeWidth={3} />
    </motion.a>
  )
}
