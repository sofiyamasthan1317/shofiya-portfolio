'use client'

import { motion } from 'framer-motion'
import {
  Monitor, Smartphone, Lightbulb,
  FileCode2, Users, BookOpen,
  type LucideIcon,
} from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'
import type { StrengthItem } from '@/types'

const ICON_MAP: Record<string, LucideIcon> = {
  Monitor,
  Smartphone,
  Lightbulb,
  FileCode2,
  Users,
  BookOpen,
}

interface AboutStrengthsProps {
  strengths: StrengthItem[]
}

export function AboutStrengths({ strengths }: AboutStrengthsProps) {
  return (
    <div className="space-y-4">
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        className="text-xs font-semibold tracking-widest text-muted-foreground uppercase"
      >
        Core Strengths
      </motion.p>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {strengths.map((item) => {
          const Icon = ICON_MAP[item.icon] ?? Monitor
          return (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className={cn(
                'group flex items-start gap-3 rounded-xl border border-border bg-card p-4',
                'shadow-design-sm hover:shadow-design-md hover:border-primary/20',
                'transition-all duration-200 hover:-translate-y-0.5'
              )}
            >
              <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
                <Icon size={15} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
