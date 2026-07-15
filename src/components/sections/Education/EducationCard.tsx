'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Code, School, Calendar, MapPin, Award, ChevronDown, ChevronUp } from 'lucide-react'
import { fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'
import type { EducationItem } from '@/types'

interface EducationCardProps {
  item: EducationItem
  isLast?: boolean
}

export function EducationCard({ item, isLast = false }: EducationCardProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return GraduationCap
      case 'Code':
        return Code
      case 'School':
        return School
      default:
        return GraduationCap
    }
  }

  const Icon = getIcon(item.icon)

  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        'relative rounded-2xl border border-border bg-card/50 p-6',
        'shadow-design-sm hover:shadow-design-md transition-shadow duration-200'
      )}
    >
      {/* Header */}
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-background shadow-design-sm">
          <Icon size={20} className="text-primary" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold text-foreground">{item.degree}</h3>
            <p className="text-sm font-medium text-muted-foreground">{item.institution}</p>
          </div>

          {/* Meta info */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <Calendar size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{item.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{item.location}</span>
            </div>
            {item.gpa && (
              <div className="flex items-center gap-1.5">
                <Award size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">GPA: {item.gpa}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-foreground">{item.description}</p>

          {/* Highlights */}
          {item.highlights.length > 0 && (
            <div className="mt-4">
              <h4 className="mb-2 text-sm font-semibold text-foreground">Highlights</h4>
              <ul className="space-y-2">
                {item.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <p className="text-sm leading-relaxed text-muted-foreground">{highlight}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
