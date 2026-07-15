'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface AchievementListProps {
  achievements: string[]
  className?: string
}

export function AchievementList({ achievements, className }: AchievementListProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('space-y-3', className)}
    >
      {achievements.map((achievement, index) => (
        <motion.div
          key={index}
          variants={fadeUp}
          custom={index}
          className="flex items-start gap-3"
        >
          <CheckCircle size={16} className="mt-0.5 shrink-0 text-success" />
          <p className="text-sm leading-relaxed text-foreground">{achievement}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}
