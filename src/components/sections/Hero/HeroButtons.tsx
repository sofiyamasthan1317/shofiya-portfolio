'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { fadeUp } from '@/lib/animations'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface HeroButtonsProps {
  projectsHref: string
  resumeUrl: string
}

export function HeroButtons({ projectsHref, resumeUrl }: HeroButtonsProps) {
  return (
    <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
      <a
        href={projectsHref}
        className={cn(
          buttonVariants({ size: 'lg' }),
          'group gap-2 px-6'
        )}
      >
        View Projects
        <ArrowRight
          size={16}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </a>

      <a
        href={resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({ variant: 'outline', size: 'lg' }),
          'gap-2 px-6'
        )}
      >
        <Download size={16} />
        Download Resume
      </a>
    </motion.div>
  )
}
