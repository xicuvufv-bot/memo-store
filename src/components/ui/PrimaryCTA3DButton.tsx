import { motion } from 'framer-motion'
import { ArrowUpLeft } from 'lucide-react'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  href?: string
  onClick?: () => void
  className?: string
}

export default function PrimaryCTA3DButton({
  children,
  href,
  onClick,
  className = '',
}: Props) {
  const inner = (
    <motion.span
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`gradient-pill gpu group/pill relative inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-shadow duration-300 hover:shadow-[0_24px_60px_-12px_rgba(217,70,239,0.75)] ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.4),transparent_45%)] opacity-80 transition-opacity duration-300 group-hover/pill:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,255,255,0.35),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover/pill:opacity-100"
      />
      <span className="font-display relative">{children}</span>
      <ArrowUpLeft className="relative h-4 w-4" strokeWidth={3} />
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" onClick={onClick}>
        {inner}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className="cursor-pointer">
      {inner}
    </button>
  )
}
