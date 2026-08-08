import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../ui/FadeIn'
import SecondaryCTAButton from '../ui/SecondaryCTAButton'
import VideoEmbed from '../ui/VideoEmbed'
import { PROJECTS } from '../../data/content'

const OFFSETS = ['top-16 md:top-24', 'top-24 md:top-32', 'top-32 md:top-40']

function ProjectCard({
  project,
  index,
  total,
}: {
  project: (typeof PROJECTS)[number]
  index: number
  total: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const scale = useTransform(scrollYProgress, [0, 0.4, 1], [0.94, 1, 0.92])
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -3])
  const rotateY = useTransform(scrollYProgress, [0, 1], [4, -4])
  const last = index === total - 1

  return (
    <div ref={ref} className="perspective-1600 relative" style={{ height: 'max(100vh, 640px)' }}>
      <motion.div
        style={{
          scale,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          transformPerspective: 1600,
          willChange: 'transform',
        }}
        className={`gpu sticky ${OFFSETS[index]} mx-auto w-full max-w-6xl`}
      >
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-ink-soft shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.22),transparent)] blur-2xl"
          />

          <div className="relative grid gap-0 p-7 md:grid-cols-[1.2fr_1fr] md:gap-8 md:p-12">
            <div className="flex flex-col">
              <div className="flex items-center gap-4">
                <span className="font-display text-6xl font-black text-white/10 select-none md:text-8xl">
                  {project.id}
                </span>
                <span className="rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-4 py-1.5 text-[10px] font-bold tracking-widest text-fuchsia-300 uppercase">
                  {project.category}
                </span>
              </div>

              <h3
                className="font-display mt-6 text-3xl font-black tracking-wide text-white md:text-5xl"
                style={{ transform: 'translateZ(50px)' }}
              >
                {project.title}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 md:text-base md:leading-relaxed">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.stats.map((stat) => (
                  <span
                    key={stat}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-semibold text-white/70"
                  >
                    {stat}
                  </span>
                ))}
              </div>

              <div className="mt-8" style={{ transform: 'translateZ(60px)' }}>
                <SecondaryCTAButton href={project.link}>
                  {project.linkLabel}
                </SecondaryCTAButton>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 md:mt-0">
              <VideoEmbed
                videoId={project.videoId}
                title={`${project.title} فيديو`}
                views={project.videoViews}
                className="aspect-[9/13]"
              />
              <div className="grid grid-cols-2 gap-3">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)]">
                  <img
                    src={project.images[1]}
                    alt={`${project.title} تفاصيل`}
                    loading="lazy"
                    className="h-24 w-full object-cover transition-transform duration-700 hover:scale-105 md:h-28"
                  />
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)]">
                  <img
                    src={project.images[2]}
                    alt={`${project.title} تفاصيل`}
                    loading="lazy"
                    className="h-24 w-full object-cover transition-transform duration-700 hover:scale-105 md:h-28"
                  />
                </div>
              </div>
            </div>
          </div>

          {!last && (
            <div
              aria-hidden
              className="absolute inset-x-10 bottom-0 h-px bg-gradient-to-l from-transparent via-white/15 to-transparent"
            />
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-14 rounded-t-[60px] bg-ink pb-32 pt-16 md:pt-20"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <FadeIn className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[11px] font-bold tracking-widest text-sky-400 uppercase">
              <span className="h-px w-10 bg-sky-400" />
              أعمال مختارة
            </p>
            <h2 className="font-display text-5xl font-black tracking-wide text-white md:text-7xl">
              المشاريع
            </h2>
          </div>
          <p className="text-lg font-bold leading-relaxed text-white/50">
            قوة بدون منافس — خاتم اللعبة في كل شيء 🥇
          </p>
        </FadeIn>
      </div>

      <div className="mt-10 px-4 md:px-8">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            total={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  )
}
