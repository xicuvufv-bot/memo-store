import { useEffect } from 'react'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import Marquee from './components/sections/Marquee'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Projects from './components/sections/Projects'
import Videos from './components/sections/Videos'
import Footer from './components/sections/Footer'
import { initLenis, destroyLenis } from './lib/scroll'

export default function App() {
  useEffect(() => {
    initLenis()
    const existing = document.getElementById('tiktok-embed-js')
    if (!existing) {
      const script = document.createElement('script')
      script.id = 'tiktok-embed-js'
      script.src = 'https://www.tiktok.com/embed.js'
      script.async = true
      script.onerror = () => {
        window.dispatchEvent(new Event('tiktok-embed-failed'))
      }
      document.head.appendChild(script)
    }
    return () => destroyLenis()
  }, [])

  return (
    <main className="overflow-x-clip bg-ink text-white">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <Videos />
      <Footer />
    </main>
  )
}
