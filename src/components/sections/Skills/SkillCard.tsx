'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, type LucideIcon } from 'lucide-react'
import { fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'
import type { SkillItem, SkillLevel } from '@/types'

const LEVEL_PERCENTAGE: Record<SkillLevel, number> = {
  Beginner: 50,
  Intermediate: 70,
  Advanced: 85,
  Expert: 95,
}

interface SkillCardProps {
  skill: SkillItem
  className?: string
}

export function SkillCard({ skill, className }: SkillCardProps) {
  const percentage = LEVEL_PERCENTAGE[skill.level] ?? 70
  const progressRef = useRef(null)
  const isProgressInView = useInView(progressRef, { once: true, amount: 0.1 })

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={cn(
        'group relative flex flex-col gap-3 rounded-2xl border border-border bg-card/50 p-4',
        'shadow-design-sm hover:shadow-design-md',
        'hover:border-primary/30 transition-all duration-300',
        'overflow-hidden',
        className
      )}
    >
      {/* Accent Gradient Border on Hover */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Name and Checkmark */}
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Check size={13} strokeWidth={3} />
        </div>

        <div className="flex flex-col">
          <h4 className="text-sm font-bold text-foreground transition-colors duration-200 group-hover:text-primary">
            {skill.name}
          </h4>

          <span className="mt-1 inline-flex w-fit rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
            {skill.level}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs leading-relaxed text-muted-foreground">{skill.description}</p>

      {/* Progress Bar */}
      <div ref={progressRef} className="mt-1 w-full bg-muted/60 h-1.5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isProgressInView ? `${percentage}%` : 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
        />
      </div>
    </motion.div>
  )
}
