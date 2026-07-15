'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'

interface AboutContentProps {
  badge: string
  heading: string
  subheading: string
  paragraphs: string[]
}

export function AboutContent({ badge, heading, subheading, paragraphs }: AboutContentProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="flex flex-col gap-6"
    >
      {/* Badge */}
      <motion.div variants={fadeUp}>
        <span className="inline-flex items-center rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-medium tracking-widest text-muted-foreground uppercase">
          {badge}
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h2 variants={fadeUp} className="text-section-title max-w-xl text-foreground">
        {heading}
      </motion.h2>

      {/* Subheading */}
      <motion.p variants={fadeUp} className="text-lg font-medium text-primary">
        {subheading}
      </motion.p>

      {/* Paragraphs */}
      <div className="flex flex-col gap-4">
        {paragraphs.map((para, i) => (
          <motion.p key={i} variants={fadeUp} className="text-body leading-relaxed">
            {para}
          </motion.p>
        ))}
      </div>
    </motion.div>
  )
}
