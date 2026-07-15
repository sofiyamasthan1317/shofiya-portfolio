'use client'

import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { SectionHeader } from './SectionHeader'
import { cn } from '@/lib/utils'
import type { LanguageItem } from '@/types'

interface LanguagesProps {
  data: {
    badge: string
    heading: string
    description: string
    items: LanguageItem[]
  }
}

export function Languages({ data }: LanguagesProps) {
  return (
    <section aria-label="Languages" className="py-12">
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
        {data.items.map((language, index) => (
          <motion.div
            key={language.id}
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
              <Globe size={20} className="text-primary" />
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-foreground">{language.name}</h4>
                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  {language.level}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {language.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
