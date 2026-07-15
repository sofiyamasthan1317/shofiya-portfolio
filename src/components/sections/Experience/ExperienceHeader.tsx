'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'

interface ExperienceHeaderProps {
  badge: string
  heading: string
  description: string
}

export function ExperienceHeader({ badge, heading, description }: ExperienceHeaderProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="section-header-spacing flex flex-col items-center gap-4 text-center"
    >
      <motion.span
        variants={fadeUp}
        className="inline-flex items-center rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-medium tracking-widest text-muted-foreground uppercase"
      >
        {badge}
      </motion.span>

      <motion.h2 variants={fadeUp} className="text-section-title max-w-2xl text-foreground">
        {heading}
      </motion.h2>

      <motion.p variants={fadeUp} className="text-body max-w-xl">
        {description}
      </motion.p>
    </motion.div>
  )
}
