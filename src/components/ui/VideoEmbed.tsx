import { useEffect, useRef, useState } from 'react'
import { Play, ExternalLink } from 'lucide-react'
import { IMAGES } from '../../data/content'
import { asset } from '../../lib/assets'

const POSTERS: Record<string, string> = {
  '7601877861229792530': asset('/assets/tiktok/t2.jpg'),
  '7602293353123761415': asset('/assets/tiktok/t14.jpg'),
  '7669898439672548628': asset('/assets/tiktok/t11.jpg'),
  '7670944841810939157': asset('/assets/tiktok/t7.jpg'),
  '7601577699827567890': asset('/assets/tiktok/t15.jpg'),
  '7602958724226911495': asset('/assets/tiktok/t12.jpg'),
  '7670569764850388245': asset('/assets/tiktok/t8.jpg'),
  '7670411330041416980': asset('/assets/tiktok/t9.jpg'),
  '7671355849075412244': asset('/assets/tiktok/t5.jpg'),
}

type VideoEmbedProps = {
  videoId: string
  title: string
  views?: string
  className?: string
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export default function VideoEmbed({
  videoId,
  title,
  views,
  className = '',
}: VideoEmbedProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<'embed' | 'iframe' | 'fallback'>('embed')

  const videoUrl = `https://www.tiktok.com/@memo_store111/video/${videoId}`
  const poster = POSTERS[videoId] ?? IMAGES.marquee[0]

  useEffect(() => {
    const onScriptFail = () => setStage('iframe')
    window.addEventListener('tiktok-embed-failed', onScriptFail)
    return () => window.removeEventListener('tiktok-embed-failed', onScriptFail)
  }, [])

  useEffect(() => {
    let tries = 0
    const interval = setInterval(() => {
      tries += 1
      const el = ref.current
      const converted = el ? !el.querySelector('.tiktok-embed') : false
      if (converted || tries >= 10) {
        clearInterval(interval)
        if (!converted) setStage('iframe')
      }
    }, 800)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (stage !== 'iframe') return
    const timeout = setTimeout(() => setStage('fallback'), 10000)
    return () => clearTimeout(timeout)
  }, [stage])

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-soft shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] ${className}`}
    >
      {stage === 'embed' && (
        <div
          className="h-full w-full"
          dangerouslySetInnerHTML={{
            __html: [
              `<blockquote class="tiktok-embed" cite="${videoUrl}" data-video-id="${videoId}" data-embed-from="memo-store" style="max-width:605px;min-width:325px;">`,
              `<section>`,
              `<a target="_blank" title="@memo_store111" href="${videoUrl}?refer=embed">@memo_store111</a>`,
              `<p>${escapeHtml(title)}</p>`,
              `</section>`,
              `</blockquote>`,
            ].join(''),
          }}
        />
      )}

      {stage === 'iframe' && (
        <iframe
          src={`https://www.tiktok.com/embed/v2/${videoId}?lang=ar`}
          title={title}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full border-0"
          style={{ minHeight: '100%' }}
        />
      )}

      {stage === 'fallback' && (
        <a
          href={videoUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ink"
        >
          <img
            src={poster}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-110"
          />
          <span className="glass-dark absolute inset-0" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 via-indigo-500 to-fuchsia-500 shadow-[0_18px_50px_-10px_rgba(217,70,239,0.7)] transition-transform duration-300 group-hover:scale-110">
            <Play className="h-7 w-7 fill-white text-white" />
          </span>
          <span className="relative rounded-full bg-black/60 px-4 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
            شاهد على تيك توك
          </span>
        </a>
      )}

      <a
        href={videoUrl}
        target="_blank"
        rel="noreferrer"
        className="glass-dark absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[11px] font-bold whitespace-nowrap text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-label={`مشاهدة ${title} على تيك توك`}
      >
        <ExternalLink className="h-3 w-3" />
        تيك توك
      </a>

      {views && (
        <div className="pointer-events-none absolute top-3 right-3 z-20 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md">
          <Play className="h-3 w-3 fill-white" />
          {views} مشاهدة
        </div>
      )}
    </div>
  )
}
