'use client'

import { motion } from 'framer-motion'
import { GitBranch, GitCommit, Star } from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { SectionHeader } from './SectionHeader'
import { cn } from '@/lib/utils'

interface GitHubStatsProps {
  data: {
    badge: string
    heading: string
    description: string
    stats: {
      repositories: number
      contributions: number
      stars: number
    }
  }
}

export function GitHubStats({ data }: GitHubStatsProps) {
  const stats = [
    {
      label: 'Repositories',
      value: data.stats.repositories,
      icon: GitBranch,
      description: 'Public and private repositories'
    },
    {
      label: 'Contributions',
      value: data.stats.contributions.toLocaleString(),
      icon: GitCommit,
      description: 'Total code contributions'
    },
    {
      label: 'Stars',
      value: data.stats.stars,
      icon: Star,
      description: 'Repository stars received'
    }
  ]

  return (
    <section aria-label="GitHub Statistics" className="py-12">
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
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              custom={index}
              className={cn(
                'group relative rounded-xl border border-border bg-card/50 p-5',
                'shadow-design-sm hover:shadow-design-md transition-all duration-200',
                'hover:border-primary/25'
              )}
            >
              {/* Icon */}
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg border border-border bg-background">
                <Icon size={20} className="text-primary" />
              </div>

              {/* Content */}
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                  <h4 className="text-sm font-semibold text-foreground">{stat.label}</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="mt-8 text-center">
        <p className="text-xs text-muted-foreground">
          Note: These are placeholder statistics. Real GitHub API integration can be added later.
        </p>
      </div>
    </section>
  )
}
