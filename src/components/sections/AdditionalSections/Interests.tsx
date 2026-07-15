'use client'

import { motion } from 'framer-motion'
import { Palette, Code, GitMerge, BookOpen, Puzzle, PenTool } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { SectionHeader } from './SectionHeader'
import { cn } from '@/lib/utils'
import type { InterestItem } from '@/types'

interface InterestsProps {
  data: {
    badge: string
    heading: string
    description: string
    items: InterestItem[]
  }
}

export function Interests({ data }: InterestsProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Palette':
        return Palette
      case 'Code':
        return Code
      case 'GitMerge':
        return GitMerge
      case 'BookOpen':
        return BookOpen
      case 'Puzzle':
        return Puzzle
      case 'PenTool':
        return PenTool
      default:
        return Code
    }
  }

  return (
    <section aria-label="Interests" className="py-12">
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
        {data.items.map((interest, index) => {
          const Icon = getIcon(interest.icon)
          return (
            <motion.div
              key={interest.id}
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
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg border border-border bg-background">
                <Icon size={20} className="text-primary" />
              </div>

              {/* Content */}
              <div>
                <h4 className="text-sm font-semibold text-foreground">{interest.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {interest.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
