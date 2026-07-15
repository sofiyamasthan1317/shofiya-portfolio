'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Lightbulb } from 'lucide-react'
import { fadeUp, slideLeft, slideRight } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface ChallengeSolutionProps {
  challenges: string[]
  solutions: string[]
  className?: string
}

export function ChallengeSolution({ challenges, solutions, className }: ChallengeSolutionProps) {
  return (
    <div className={cn('grid grid-cols-1 gap-6 lg:grid-cols-2', className)}>
      {/* Challenges */}
      <motion.div
        variants={slideRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-warning/10">
            <AlertTriangle size={16} className="text-warning" />
          </div>
          <h4 className="text-sm font-semibold text-foreground">Challenges</h4>
        </div>
        <ul className="space-y-3">
          {challenges.map((challenge, index) => (
            <motion.li
              key={index}
              variants={fadeUp}
              custom={index}
              className="flex items-start gap-2"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />
              <p className="text-sm leading-relaxed text-muted-foreground">{challenge}</p>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Solutions */}
      <motion.div
        variants={slideLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-success/10">
            <Lightbulb size={16} className="text-success" />
          </div>
          <h4 className="text-sm font-semibold text-foreground">Solutions</h4>
        </div>
        <ul className="space-y-3">
          {solutions.map((solution, index) => (
            <motion.li
              key={index}
              variants={fadeUp}
              custom={index}
              className="flex items-start gap-2"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
              <p className="text-sm leading-relaxed text-muted-foreground">{solution}</p>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  )
}
