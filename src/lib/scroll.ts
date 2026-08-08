import Lenis from 'lenis'

let lenis: Lenis | null = null

export function initLenis(): Lenis {
  if (lenis) return lenis
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    autoRaf: true,
  })
  return lenis
}

export function getLenis(): Lenis | null {
  return lenis
}

export function destroyLenis() {
  lenis?.destroy()
  lenis = null
}

export function scrollToTarget(hash: string) {
  const target = document.querySelector(hash)
  if (!target) return
  if (lenis) {
    lenis.scrollTo(target as HTMLElement, { offset: -80, duration: 1.4 })
  } else {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}
