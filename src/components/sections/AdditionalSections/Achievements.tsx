'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Calendar, Award, GitBranch, Lightbulb, ThumbsUp } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { SectionHeader } from './SectionHeader'
import { cn } from '@/lib/utils'
import type { AchievementItem } from '@/types'

interface AchievementsProps {
  data: {
    badge: string
    heading: string
    description: string
    items: AchievementItem[]
  }
}

export function Achievements({ data }: AchievementsProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'CheckCircle':
        return CheckCircle
      case 'Calendar':
        return Calendar
      case 'Award':
        return Award
      case 'GitBranch':
        return GitBranch
      case 'Lightbulb':
        return Lightbulb
      case 'ThumbsUp':
        return ThumbsUp
      default:
        return CheckCircle
    }
  }

  return (
    <section aria-label="Achievements" className="py-12">
      <SectionHeader
        badge={data.badge}
        heading={data.heading}
        description={data.description}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-wrap justify-center gap-4"
      >
        {data.items.map((achievement, index) => {
          const Icon = getIcon(achievement.icon)
          return (
            <motion.div
              key={achievement.id}
              variants={fadeUp}
              custom={index}
              className={cn(
                'group relative rounded-xl border border-border bg-card/50 p-5',
                'shadow-design-sm hover:shadow-design-md transition-all duration-200',
                'hover:border-primary/25',
                'w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)] flex flex-col justify-between'
              )}
            >
              {/* Icon */}
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg border border-border bg-primary/5">
                <Icon size={20} className="text-primary" />
              </div>

              {/* Content */}
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground">{achievement.value}</span>
                  <h4 className="text-sm font-semibold text-foreground">{achievement.title}</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
