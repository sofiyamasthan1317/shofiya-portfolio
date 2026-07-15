import { motion, MotionValue } from 'framer-motion'

interface HeroBackgroundProps {
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
}

export function HeroBackground({ mouseX, mouseY }: HeroBackgroundProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle grid */}
      <div className="hero-grid-bg absolute inset-0 opacity-30 dark:opacity-20" />

      {/* Radial fade — masks grid toward edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,transparent_50%,var(--background)_100%)]" />

      {/* Soft primary glow blob — left */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          x: [0, 15, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px] dark:bg-primary/15"
      />

      {/* Soft secondary glow blob — right */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          x: [0, -20, 0],
          y: [0, 15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-40 -right-20 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-[120px] dark:bg-secondary/15"
      />

      {/* Soft accent glow blob — center */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 10, 0],
          y: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/3 left-1/3 h-[300px] w-[300px] rounded-full bg-accent/5 blur-[100px] dark:bg-accent/8"
      />
    </div>
  )
}
