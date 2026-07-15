'use client'

import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/animations'

interface HeroBadgeProps {
  text: string
}

export function HeroBadge({ text }: HeroBadgeProps) {
  return (
    <motion.div variants={fadeUp} className="inline-flex">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs font-medium text-text-secondary backdrop-blur-sm">
        {/* Pulsing availability dot */}
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-success" />
        </span>
        {text}
      </span>
    </motion.div>
  )
}
