'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface TechBadgeListProps {
  tech: string[]
  className?: string
}

export function TechBadgeList({ tech, className }: TechBadgeListProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('flex flex-wrap gap-2', className)}
    >
      {tech.map((item, index) => (
        <motion.span
          key={item}
          variants={fadeUp}
          custom={index}
          className="inline-flex items-center rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground"
        >
          {item}
        </motion.span>
      ))}
    </motion.div>
  )
}
