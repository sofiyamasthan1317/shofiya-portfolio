'use client'

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { staggerContainer, viewportOnce, fadeUp } from '@/lib/animations'
import { HERO_DATA } from '@/data/hero'
import { HeroBackground } from './HeroBackground'
import { HeroButtons } from './HeroButtons'
import { HeroSocials } from './HeroSocials'
import { HeroProfileCard } from './HeroProfileCard'
import { Sparkles } from 'lucide-react'

/* ─── Inline SVG brand icons ─────────────────────────────────────────── */
function ReactIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="12" cy="12" r="2.139" />
      <path d="M12 6.662c-3.686 0-6.939.638-9.138 1.656C.619 9.449-.25 10.899-.25 12s.87 2.551 2.862 3.682C4.811 16.75 8.064 17.338 12 17.338s7.189-.588 9.388-1.656C23.38 14.551 24.25 13.101 24.25 12s-.87-2.551-2.862-3.682C19.189 7.25 15.936 6.662 12 6.662zM12 16c-3.586 0-6.764-.604-8.876-1.618C1.225 13.476.75 12.655.75 12s.475-1.476 2.374-2.382C5.236 8.604 8.414 8 12 8s6.764.604 8.876 1.618C22.775 10.524 23.25 11.345 23.25 12s-.475 1.476-2.374 2.382C18.764 15.396 15.586 16 12 16z" />
      <path d="M6.944 18.108c1.843 3.19 4.241 5.384 6.243 6.112.793.287 1.533.28 2.088-.052 1.099-.648 1.473-2.22 1.016-4.411-.096-.464-.233-.95-.4-1.45a22.31 22.31 0 0 1-1.52.465 14.84 14.84 0 0 1 .324 1.165c.349 1.673.107 2.748-.352 3.017-.103.061-.271.1-.507.1-.453 0-1.096-.198-1.826-.614-1.52-.873-3.256-2.703-4.826-5.336A22.83 22.83 0 0 1 5.7 13.5a21.97 21.97 0 0 1-.65-1.5 21.97 21.97 0 0 1 .65-1.5 22.83 22.83 0 0 1 1.483-2.604C8.752 5.263 10.488 3.433 12.008 2.56c.73-.416 1.373-.614 1.826-.614.236 0 .404.039.507.1.459.269.701 1.344.352 3.017a14.84 14.84 0 0 1-.324 1.165c.51.14 1.022.296 1.52.465.167-.5.304-.986.4-1.45.457-2.191.083-3.763-1.016-4.411-.555-.332-1.295-.339-2.088-.052C11.185.507 8.787 2.701 6.944 5.891A24.26 24.26 0 0 0 5.3 8.814C4.467 10.297 4 11.19 4 12s.467 1.703 1.3 3.186a24.26 24.26 0 0 0 1.644 2.922z" />
      <path d="M17.056 18.108a24.26 24.26 0 0 0 1.644-2.922C19.533 13.703 20 12.81 20 12s-.467-1.703-1.3-3.186a24.26 24.26 0 0 0-1.644-2.922C15.212 2.703 12.814.509 10.812-.219c-.793-.287-1.533-.28-2.088.052-1.099.648-1.473 2.22-1.016 4.411.096.464.233.95.4 1.45a22.31 22.31 0 0 1 1.52-.465 14.84 14.84 0 0 1-.324-1.165C8.955 2.411 9.197 1.336 9.656 1.067c.103-.061.271-.1.507-.1.453 0 1.096.198 1.826.614 1.52.873 3.256 2.703 4.826 5.336A22.83 22.83 0 0 1 18.3 9.621c.183.462.342.97.476 1.379H18.3a21.97 21.97 0 0 1 .45 1c-.108.384-.267.892-.45 1.354a22.83 22.83 0 0 1-1.483 2.504c-1.57 2.633-3.306 4.463-4.826 5.336-.73.416-1.373.614-1.826.614-.236 0-.404-.039-.507-.1-.459-.269-.701-1.344-.352-3.017a14.84 14.84 0 0 1 .324-1.165 22.31 22.31 0 0 1-1.52-.465c-.167.5-.304.986-.4 1.45-.457 2.191-.083 3.763 1.016 4.411.555.332 1.295.339 2.088.052 2.002-.728 4.4-2.922 6.243-6.112z" />
    </svg>
  )
}

function NodeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M11.998 24a1.36 1.36 0 0 1-.676-.179L8.34 21.901c-.506-.283-.259-.384-.092-.442.663-.231.797-.283 1.503-.684.074-.042.171-.027.247.018l2.233 1.326c.082.045.198.045.272 0l8.699-5.021c.082-.045.133-.137.133-.232V7.135c0-.097-.051-.189-.135-.236l-8.694-5.018c-.082-.045-.19-.045-.272 0L3.536 6.899c-.086.047-.138.141-.138.237v10.043c0 .094.052.186.138.23l2.382 1.375c1.292.647 2.084-.115 2.084-.88V8.153c0-.141.113-.252.254-.252h1.107c.139 0 .251.111.251.252v9.751c0 1.722-.939 2.71-2.573 2.71-.502 0-.896 0-1.997-.543l-2.282-1.314a1.36 1.36 0 0 1-.676-1.178V7.135c0-.487.259-.939.676-1.178l8.699-5.025c.406-.231.949-.231 1.351 0l8.7 5.025c.417.239.676.691.676 1.178v10.043a1.36 1.36 0 0 1-.676 1.178l-8.7 5.025a1.373 1.373 0 0 1-.675.179z" />
    </svg>
  )
}

/* ─── Skill chip ─────────────────────────────────────────────────────── */
function Chip({ label, color }: { label: string; color: 'blue' | 'green' }) {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  }
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${colors[color]}`}>
      {label}
    </span>
  )
}

/* ─── Individual floating card ───────────────────────────────────────── */
interface FloatCardProps {
  icon: React.ReactNode
  iconBg: string
  title: string
  chips: { label: string; color: 'blue' | 'green' }[]
  /** Tailwind position classes – no mixing left+right */
  positionClass: string
  floatY: number[]
  floatRotate: number[]
  duration: number
}

function FloatCard({
  icon, iconBg, title, chips,
  positionClass, floatY, floatRotate, duration,
}: FloatCardProps) {
  return (
    <motion.div
      animate={{ y: floatY, rotate: floatRotate }}
      transition={{ repeat: Infinity, duration, ease: 'easeInOut', repeatType: 'mirror' }}
      className={`absolute z-20 hidden md:block ${positionClass}`}
    >
      <div className="flex items-center gap-2 rounded-xl border border-border/80 bg-card/90 px-3 py-2.5 shadow-design-md backdrop-blur-md w-max">
        {/* Icon */}
        <div className={`flex size-7 shrink-0 items-center justify-center rounded-lg ${iconBg}`}>
          {icon}
        </div>
        {/* Text */}
        <div className="flex flex-col gap-1">
          <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground leading-none">
            {title}
          </span>
          <div className="flex flex-wrap gap-1">
            {chips.map(c => <Chip key={c.label} label={c.label} color={c.color} />)}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────── */
export function Hero() {
  const mouseX = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 })
  const mouseY = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      mouseX.set((clientX - innerWidth / 2) / 30)
      mouseY.set((clientY - innerHeight / 2) / 30)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <section
      id="home"
      aria-label="Hero — introduction"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden py-10 md:py-16 lg:py-24"
    >
      <HeroBackground mouseX={mouseX} mouseY={mouseY} />

      <div className="container-section relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">

          {/* ── Left column ──────────────────────────────────────────── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-5 text-left"
          >
            <div>
              <motion.div
                variants={fadeUp}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-0.5 text-xs font-semibold tracking-wide text-primary"
              >
                <Sparkles size={12} className="animate-pulse" />
                {HERO_DATA.availability}
              </motion.div>

              <motion.span
                variants={fadeUp}
                className="block font-heading text-base font-semibold tracking-wide text-text-secondary md:text-lg"
              >
                {HERO_DATA.greeting}
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mt-1 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl"
              >
                {HERO_DATA.name}
              </motion.h1>

              <motion.h2
                variants={fadeUp}
                className="mt-0.5 font-heading text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent sm:text-3xl md:text-4xl"
              >
                {HERO_DATA.role}
              </motion.h2>
            </div>

            <motion.p
              variants={fadeUp}
              className="text-body-lg max-w-xl text-text-secondary leading-relaxed font-normal text-sm md:text-base lg:text-lg"
            >
              Building scalable, responsive web applications using React, Next.js, TypeScript, and Node.js.
            </motion.p>

            <motion.div variants={fadeUp} className="pt-1">
              <HeroButtons
                projectsHref={HERO_DATA.projectsHref}
                resumeUrl={HERO_DATA.resumeUrl}
              />
            </motion.div>

            <motion.div variants={fadeUp} className="pt-2">
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                Connect With Me
              </span>
              <HeroSocials />
            </motion.div>
          </motion.div>

          {/* ── Right column: fixed stage ───────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ x: mouseX, y: mouseY }}
            className="
              relative
              mx-auto
              flex
              w-full
              max-w-[340px]
              justify-center
              pt-6
              md:pt-12
              lg:pt-0
              md:max-w-[420px]
              lg:max-w-[520px]
              lg:h-[550px]
              "
          >
            {/* Radial glow */}
            <div
              className="absolute inset-0 -z-10 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(ellipse at center, hsl(var(--primary)/0.18) 0%, hsl(var(--secondary)/0.10) 55%, transparent 75%)',
              }}
            />

            {/* ── Card 1: React / Next.js — centred top ─────────────── */}
            <FloatCard
              icon={<ReactIcon />}
              iconBg="bg-blue-500/15 text-blue-400"
              title="Frontend"
              chips={[
                { label: 'React', color: 'blue' },
                { label: 'Next.js', color: 'blue' },
                { label: 'TypeScript', color: 'blue' },
              ]}
              positionClass="-top-13 left-1/2 -translate-x-1/2"
              floatY={[0, -10, 0]}
              floatRotate={[0, 1.5, 0]}
              duration={6}
            />

            {/* ── Card 2: Node.js — bottom-left ─────────────────────── */}
            <FloatCard
              icon={<NodeIcon />}
              iconBg="bg-emerald-500/15 text-emerald-400"
              title="Backend"
              chips={[
                { label: 'Node.js', color: 'green' },
                { label: 'Express', color: 'green' },
                { label: 'REST APIs', color: 'green' },
              ]}
              positionClass="top-[480px] left-1/2 -translate-x-1/2"
              floatY={[0, 10, 0]}
              floatRotate={[0, -1.5, 0]}
              duration={7}
            />

            {/* ── Profile card (above glow, below floating cards) ───── */}
            <div className="relative z-10">
              <HeroProfileCard
                name={HERO_DATA.name}
                role={HERO_DATA.role}
                experience={HERO_DATA.experience}
                location={HERO_DATA.location}
                availability={HERO_DATA.availability}
                imageSrc={HERO_DATA.imageSrc}
                imageAlt={HERO_DATA.imageAlt}
              />
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────────────────── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none">
        <span className="text-[9px] uppercase tracking-widest text-muted-foreground font-semibold">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border-2 border-border/80 flex justify-center p-[4px]"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-primary" />
        </motion.div>
      </div>
    </section>
  )
}
