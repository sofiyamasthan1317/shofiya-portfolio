'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface TechStackProps {
  technologies: string[]
  className?: string
}

export function TechStack({ technologies, className }: TechStackProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('flex flex-wrap gap-2', className)}
    >
      {technologies.map((tech, index) => (
        <motion.span
          key={tech}
          variants={fadeUp}
          custom={index}
          className="inline-flex items-center rounded-full border border-border bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary"
        >
          {tech}
        </motion.span>
      ))}
    </motion.div>
  )
}
