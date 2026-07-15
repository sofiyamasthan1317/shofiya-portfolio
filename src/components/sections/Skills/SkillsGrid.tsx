'use client'

import { motion } from 'framer-motion'
import { staggerContainer, viewportOnce } from '@/lib/animations'
import { SkillCategory } from './SkillCategory'
import type { SkillCategory as SkillCategoryType } from '@/types'

interface SkillsGridProps {
  categories: SkillCategoryType[]
}

export function SkillsGrid({ categories }: SkillsGridProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="flex flex-wrap justify-center gap-6"
    >
      {categories.map((category) => (
        <div key={category.id} className="w-full md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)] flex">
          <SkillCategory category={category} className="w-full" />
        </div>
      ))}
    </motion.div>
  )
}
