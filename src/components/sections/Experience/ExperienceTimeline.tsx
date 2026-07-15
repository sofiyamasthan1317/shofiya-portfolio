'use client'

import { motion } from 'framer-motion'
import { staggerContainer, viewportOnce } from '@/lib/animations'
import { ExperienceCard } from './ExperienceCard'
import type { ExperienceItem } from '@/types'

interface ExperienceTimelineProps {
  items: ExperienceItem[]
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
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
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="absolute left-6 top-6 hidden size-4 rounded-full border-4 border-background bg-primary shadow-design-sm md:block lg:left-8 z-10"
            />

            {/* Card */}
            <div className="md:pl-16 lg:pl-20 md:pb-8">
              <ExperienceCard item={item} isLast={index === items.length - 1} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
