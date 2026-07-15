'use client'

import { motion } from 'framer-motion'
import { Monitor, Server, Database, Layers, Wrench, Rocket, Code2, type LucideIcon } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { cn } from '@/lib/utils'
import { SkillCard } from './SkillCard'
import type { SkillCategory as SkillCategoryType } from '@/types'

const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  Monitor,
  Server,
  Database,
  Layers,
  Wrench,
  Rocket,
}

interface SkillCategoryProps {
  category: SkillCategoryType
  className?: string
}

export function SkillCategory({ category, className }: SkillCategoryProps) {
  const Icon: LucideIcon = CATEGORY_ICON_MAP[category.icon] ?? Code2

  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        'rounded-2xl border border-border bg-card/50 p-6',
        'shadow-design-sm',
        className
      )}
    >
      {/* Category header */}
      <div className="mb-5 flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background shadow-design-sm">
          <Icon size={18} className="text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">{category.title}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{category.description}</p>
        </div>
      </div>

      {/* Skills grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-wrap justify-center gap-3"
      >
        {category.skills.map((skill) => (
          <div key={skill.name} className="w-full xs:w-[calc(50%-0.375rem)] flex">
            <SkillCard skill={skill} className="w-full" />
          </div>
        ))}
      </motion.div>
    </motion.div>
  )
}
