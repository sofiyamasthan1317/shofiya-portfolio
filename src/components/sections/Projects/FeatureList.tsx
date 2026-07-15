'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface FeatureListProps {
  features: string[]
  className?: string
}

export function FeatureList({ features, className }: FeatureListProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2', className)}
    >
      {features.map((feature, index) => (
        <motion.div
          key={feature}
          variants={fadeUp}
          custom={index}
          className="flex items-start gap-2 rounded-lg border border-border bg-card/50 p-3"
        >
          <Check size={16} className="mt-0.5 shrink-0 text-success" />
          <p className="text-sm leading-relaxed text-foreground">{feature}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}
