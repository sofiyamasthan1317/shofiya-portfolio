'use client'

import { motion } from 'framer-motion'
import { Bot, Container, Cloud, Network, GitMerge, Code2, Sparkles, type LucideIcon } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'

const SKILL_ICON_MAP: Record<string, LucideIcon> = {
  Bot,
  Container,
  Cloud,
  Network,
  GitMerge,
}
import type { LearningItem } from '@/types'

interface LearningSectionProps {
  items: LearningItem[]
}

export function LearningSection({ items }: LearningSectionProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="mt-16"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3">
        <div className="flex size-8 items-center justify-center rounded-lg bg-accent/10">
          <Sparkles size={15} className="text-accent-foreground" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Currently Learning</p>
          <p className="text-xs text-muted-foreground">Expanding my toolkit</p>
        </div>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = SKILL_ICON_MAP[item.icon] ?? Code2
          return (
            <motion.div
              key={item.name}
              variants={fadeUp}
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={cn(
                'group flex items-start gap-3 rounded-xl border border-dashed border-border bg-muted/30 p-4',
                'hover:border-primary/30 hover:bg-muted/50 transition-all duration-200'
              )}
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-background border border-border shadow-design-sm transition-colors group-hover:border-primary/20 group-hover:bg-primary/5">
                <Icon size={15} className="text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.name}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
