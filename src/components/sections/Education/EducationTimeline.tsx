'use client'

import { motion } from 'framer-motion'
import { staggerContainer, viewportOnce } from '@/lib/animations'
import { EducationCard } from './EducationCard'
import type { EducationItem } from '@/types'

interface EducationTimelineProps {
  items: EducationItem[]
}

export function EducationTimeline({ items }: EducationTimelineProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative"
    >
      {/* Timeline line - desktop only */}
      <div className="absolute left-6 top-0 hidden h-full w-px bg-border md:block lg:left-8">
        <motion.div
          className="absolute left-0 top-0 h-full w-px bg-primary"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </div>

      {/* Timeline items */}
      <div className="space-y-6 md:space-y-0">
        {items.map((item, index) => (
          <div key={item.id} className="relative">
            {/* Timeline dot - desktop only */}
            <div className="absolute left-6 top-6 hidden size-4 rounded-full border-4 border-background bg-primary shadow-design-sm md:block lg:left-8" />

            {/* Card */}
            <div className="md:pl-16 lg:pl-20 md:pb-8">
              <EducationCard item={item} isLast={index === items.length - 1} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
