'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'

interface SectionHeaderProps {
  badge: string
  heading: string
  description: string
  className?: string
}

export function SectionHeader({ badge, heading, description, className = '' }: SectionHeaderProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`mb-8 flex flex-col items-center gap-3 text-center ${className}`}
    >
      <motion.span
        variants={fadeUp}
        className="inline-flex items-center rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium tracking-widest text-muted-foreground uppercase"
      >
        {badge}
      </motion.span>

      <motion.h3 variants={fadeUp} className="text-xl font-bold text-foreground md:text-2xl">
        {heading}
      </motion.h3>

      <motion.p variants={fadeUp} className="text-sm text-muted-foreground max-w-md">
        {description}
      </motion.p>
    </motion.div>
  )
}
