'use client'

import { motion } from 'framer-motion'
import {
  Cloud,
  Database,
  Server,
  Atom,
  Monitor,
  Globe,
  Code2,
  FileCode,
  BarChart3,
  Sparkles,
  ExternalLink,
} from 'lucide-react'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/animations'
import { SectionHeader } from './SectionHeader'
import { cn } from '@/lib/utils'
import type { CertificationItem } from '@/types'

interface CertificationsProps {
  data: {
    badge: string
    heading: string
    description: string
    items: CertificationItem[]
  }
}

export function Certifications({ data }: CertificationsProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Monitor':
        return Monitor

      case 'Globe':
        return Globe

      case 'Code2':
        return Code2

      case 'FileCode':
        return FileCode

      case 'Database':
        return Database

      case 'BarChart3':
        return BarChart3

      case 'Sparkles':
        return Sparkles

      case 'Cloud':
        return Cloud

      case 'Server':
        return Server

      case 'Atom':
        return Atom

      default:
        return Monitor
    }
  }

  return (
    <section aria-label="Certifications" className="py-12">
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
        {data.items.map((cert, index) => {
          const Icon = getIcon(cert.icon)
          return (
            <motion.div
              key={cert.id}
              variants={fadeUp}
              custom={index}
              className={cn(
                'group relative rounded-xl border border-border bg-card/50 p-5',
                'shadow-design-sm hover:shadow-design-md transition-all duration-200',
                'hover:border-primary/25',
                'w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)] flex flex-col justify-between'
              )}
            >
              {/* Icon */}
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg border border-border bg-background">
                <Icon size={20} className="text-primary" />
              </div>

              {/* Content */}
              <div>
                <h4 className="text-sm font-semibold text-foreground">{cert.name}</h4>
                <p className="mt-1 text-xs text-muted-foreground">{cert.organization}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-primary">{cert.date}</span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2 py-1 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                      aria-label={`View ${cert.name} credential`}
                    >
                      <ExternalLink size={12} />
                      Verify
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
