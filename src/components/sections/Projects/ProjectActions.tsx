'use client'

import { motion } from 'framer-motion'
import { ExternalLink, FileText, Code2 } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface ProjectActionsProps {
  github?: string
  liveDemo?: string
  caseStudy?: string
  className?: string
}

export function ProjectActions({ github, liveDemo, caseStudy, className }: ProjectActionsProps) {
  const actions = [
    {
      label: 'Live Demo',
      icon: ExternalLink,
      href: liveDemo,
      variant: 'primary' as const,
    },
    {
      label: 'GitHub',
      icon: Code2,
      href: github,
      variant: 'secondary' as const,
    },
    {
      label: 'Case Study',
      icon: FileText,
      href: caseStudy,
      variant: 'outline' as const,
    },
  ].filter(action => action.href)

  if (actions.length === 0) return null

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('flex flex-wrap gap-3', className)}
    >
      {actions.map((action, index) => {
        const Icon = action.icon
        const variantClasses = {
          primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
          secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
          outline: 'border border-border bg-background text-foreground hover:bg-muted',
        }

        return (
          <motion.a
            key={action.label}
            variants={fadeUp}
            custom={index}
            href={action.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors',
              variantClasses[action.variant]
            )}
          >
            <Icon size={16} />
            {action.label}
          </motion.a>
        )
      })}
    </motion.div>
  )
}
