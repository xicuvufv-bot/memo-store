import FadeIn from '../ui/FadeIn'
import VideoEmbed from '../ui/VideoEmbed'
import { VIDEOS, FEATURED_VIDEO } from '../../data/content'

export default function Videos() {
  return (
    <section id="videos" className="relative bg-ink px-6 py-24 md:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <FadeIn className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] font-bold tracking-widest text-fuchsia-400 uppercase">
              <span className="h-px w-10 bg-fuchsia-400" />
              اتفرج دلوقتي
            </p>
            <h2 className="font-display text-5xl font-black tracking-wide text-white md:text-7xl">
              أحدث <span className="hero-heading">الفيديوهات</span>
            </h2>
          </div>
          <p className="text-lg font-bold leading-relaxed text-white/50">
            شوف بنفسك — نفس الفيديوهات على الموقع من غير تحميل 🎬
          </p>
        </FadeIn>

        <FadeIn y={40} className="mt-16">
          <div className="glass-dark relative overflow-hidden rounded-3xl border border-fuchsia-400/30 p-6 md:p-10">
            <div className="pointer-events-none absolute -top-32 -left-32 size-64 rounded-full bg-fuchsia-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 -bottom-32 size-64 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative grid items-center gap-10 md:grid-cols-2">
              <div className="gpu relative mx-auto w-full max-w-xs">
                <div className="preserve-3d">
                  <div
                    className="absolute -inset-3 rounded-[2rem] border border-cyan-400/40"
                    style={{ transform: 'translateZ(-30px)' }}
                  />
                  <div
                    className="absolute -inset-3 rounded-[2rem] border border-fuchsia-400/40"
                    style={{ transform: 'translateZ(30px)' }}
                  />
                  <VideoEmbed
                    videoId={FEATURED_VIDEO.videoId}
                    title={FEATURED_VIDEO.title}
                    views={FEATURED_VIDEO.views}
                    className="aspect-[9/16]"
                  />
                </div>
              </div>

              <div className="text-center md:text-right">
                <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/40 bg-fuchsia-400/10 px-4 py-1.5 text-sm font-bold text-fuchsia-300">
                  {FEATURED_VIDEO.badge}
                </span>
                <h3 className="mt-6 font-display text-4xl font-black leading-tight text-white md:text-5xl">
                  {FEATURED_VIDEO.title}
                </h3>
                <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/60 md:mx-0">
                  {FEATURED_VIDEO.description}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                  <span className="font-latin rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-bold text-white/85">
                    👀 {FEATURED_VIDEO.views} مشاهدة
                  </span>
                  <a
                    href={`https://www.tiktok.com/@memo_store111/video/${FEATURED_VIDEO.videoId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-gradient-to-l from-fuchsia-500 to-cyan-400 px-6 py-2.5 text-sm font-black text-black transition-transform duration-300 hover:scale-105"
                  >
                    شاهد على تيك توك ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="perspective-1000 mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((video, i) => (
            <FadeIn key={video.videoId} delay={i * 0.06} y={30}>
              <div className="group h-full">
                <div
                  className="preserve-3d h-full transition-transform duration-300 group-hover:-translate-y-2"
                  style={{ transform: 'rotateY(0deg)' }}
                >
                  <VideoEmbed
                    videoId={video.videoId}
                    title={video.title}
                    views={video.views}
                    className="aspect-[9/16] md:aspect-[9/15]"
                  />
                  <p className="mt-3 flex items-center justify-between px-1">
                    <span className="text-sm font-bold leading-relaxed text-white/85">
                      {video.title}
                    </span>
                    <span className="font-latin shrink-0 text-xs font-semibold text-fuchsia-300">
                      {video.views} مشاهدة
                    </span>
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
