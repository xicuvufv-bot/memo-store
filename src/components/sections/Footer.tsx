import { motion } from 'framer-motion'
import { MessageCircle, Globe, Phone } from 'lucide-react'
import { InstagramIcon, TikTokIcon } from '../ui/BrandIcons'
import FadeIn from '../ui/FadeIn'
import PrimaryCTA3DButton from '../ui/PrimaryCTA3DButton'
import { BRAND } from '../../data/content'

const SOCIALS = [
  {
    label: 'متجر إنستغرام',
    handle: '@memo__store11',
    icon: InstagramIcon,
    href: BRAND.links.instagramStore,
  },
  {
    label: 'إنستغرام المحتوى',
    handle: '@memo_gamer11',
    icon: InstagramIcon,
    href: BRAND.links.instagramGamer,
  },
  {
    label: 'تيك توك المتجر',
    handle: '@memo_store111',
    icon: TikTokIcon,
    href: BRAND.links.tiktokStore,
  },
  {
    label: 'تيك توك المحتوى',
    handle: '@memo_gamer11',
    icon: TikTokIcon,
    href: BRAND.links.tiktokGamer,
  },
  {
    label: 'الموقع الرئيسي',
    handle: 'memo-store.vercel.app',
    icon: Globe,
    href: BRAND.links.website,
  },
]

const PHONES = [
  { label: 'رقم المتجر الرئيسي', phone: '201091349700', icon: Phone },
  { label: 'مساعد المتجر', phone: '201035171616', icon: Phone },
  { label: 'مخصص للشحن فقط 💎', phone: '201035231313', icon: Phone },
]

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/5 bg-ink px-6 pt-24 pb-10 md:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(217,70,239,0.14),transparent)] blur-2xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <FadeIn className="flex flex-col items-start justify-between gap-10 border-b border-white/5 pb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[11px] font-bold tracking-widest text-fuchsia-400 uppercase">
              يلا نلعب سوا
            </p>
            <h2 className="font-display text-5xl font-black tracking-tight text-white md:text-7xl">
              تواصل <span className="hero-heading">معي</span>
            </h2>
            <p className="mt-4 text-lg font-bold text-white/60">
              كل تعاملاتي واتس فقط ✅ — كلنا على الواتساب
            </p>
          </div>
          <PrimaryCTA3DButton href={BRAND.whatsapp.main}>
            ابدأ على واتساب
          </PrimaryCTA3DButton>
        </FadeIn>

        <div className="grid gap-12 py-16 md:grid-cols-3">
          <FadeIn>
            <h3 className="mb-6 text-[11px] font-bold tracking-widest text-white/40 uppercase">
              منصات التواصل
            </h3>
            <ul className="space-y-4">
              {SOCIALS.map(({ label, handle, icon: Icon, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-sky-500 group-hover:to-fuchsia-500">
                      <Icon className="h-4 w-4 text-white/70 transition-colors group-hover:text-white" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-white/50 group-hover:text-white/80">
                        {label}
                      </span>
                      <span
                        dir="ltr"
                        className="font-latin text-sm font-bold text-white"
                      >
                        {handle}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h3 className="mb-6 text-[11px] font-bold tracking-widest text-white/40 uppercase">
              أرقام الواتساب
            </h3>
            <ul className="space-y-4">
              {PHONES.map(({ label, phone, icon: Icon }) => (
                <li key={phone}>
                  <a
                    href={`https://api.whatsapp.com/send/?phone=${phone}&text&type=phone_number&app_absent=0`}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-emerald-400/40 group-hover:bg-emerald-500/10">
                      <Icon className="h-4 w-4 text-white/70 transition-colors group-hover:text-emerald-400" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-white/50 group-hover:text-white/80">
                        {label}
                      </span>
                      <span
                        dir="ltr"
                        className="font-latin text-sm font-bold text-white"
                      >
                        +{phone}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h3 className="mb-6 text-[11px] font-bold tracking-widest text-white/40 uppercase">
              حالة المتجر
            </h3>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="flex items-center gap-2 text-sm font-bold text-emerald-400">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                أونلاين — 24/7
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                استقبال الطلبات والشحن على مدار الساعة. رد سريع فوري على واتساب.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-white/40">
                <MessageCircle className="h-3.5 w-3.5" />
                متوسط الرد: دقائق
              </div>
            </div>
          </FadeIn>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-white/35 md:flex-row"
        >
          <p>
            © 2026 <span className="font-bold text-white/60">{BRAND.name}</span>{' '}
            {BRAND.emblem} — جميع الحقوق محفوظة
          </p>
          <p className="font-latin text-[11px] tracking-[0.2em] uppercase">
            {BRAND.nameEn} — Official Store
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
